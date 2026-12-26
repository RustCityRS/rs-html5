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

// 783 obf: bootstrap.boy.a
// 783 obf: bootstrap.boy
export const ClientComponentScene = function method_4842(arg0: {
    // 783 obf: bootstrap._dwm
    method_274: (
        arg0: {
            method_3498: () => unknown;
            method_3499: () => unknown;
            method_3500: (arg0: unknown) => void;
            method_3501: () => { x: number; y: number; w: number; field_428: number };
            method_295: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number, arg5: number, arg6: number) => void;
        },
        arg1: {
            // 783 obf: bootstrap._cmu
            field_1691: typeof MainLogicManager;
            // 783 obf: bootstrap._bwm
            field_1693: typeof GameStateManager;
            // 783 obf: bootstrap._bh
            field_159: {
                method_1147: () => void;
                field_215: {
                    method_1120: () => void;
                    method_35: (arg0: number, arg1: number, arg2: unknown, arg3: unknown, arg4: number, arg5: boolean) => void;
                };
                field_1577: number;
                field_1578: number;
                field_1579: number;
                field_1580: number;
                method_712: () => void;
                method_711: () => void;
                method_1148: () => void;
            };
            // 783 obf: bootstrap._cjz
            sceneManager: { method_1745: () => { method_2441: () => boolean } };
            // 783 obf: bootstrap._cnr
            field_3075: {
                mainDraw: (
                    arg0: unknown,
                    arg1: { method_2441: () => boolean },
                    arg2: { x: number; y: number; w: number; field_428: number },
                    arg3: number,
                    arg4: number
                ) => void;
            };
            // 783 obf: bootstrap._cka
            field_3703: {
                mainDraw: (
                    arg0: { method_386: () => unknown; method_387: () => unknown },
                    arg1: { method_386: () => unknown; method_387: () => unknown },
                    arg2: { x: number; y: number; w: number; field_428: number }
                ) => void;
            };
            // 783 obf: bootstrap._clx
            field_2702: { method_386: () => unknown; method_387: () => unknown };
            // 783 obf: bootstrap._od
            field_2701: { method_386: () => unknown; method_387: () => unknown };
        },
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: unknown
    ) => undefined;

    // 783 obf: bootstrap._bu
    method_275: () => boolean;

    // 783 obf: bootstrap._hij
    method_276: (
        arg0: {
            method_3502: (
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
            // 783 obf: bootstrap._ckf
            field_2703: typeof MiniMenu;
            // 783 obf: bootstrap._cmu
            field_1691: typeof MainLogicManager;
            // 783 obf: bootstrap._cjz
            sceneManager: { method_1745: () => { method_2441: () => boolean } };
            // 783 obf: bootstrap._cnr
            field_3075: {
                method_3505: (
                    arg0: number,
                    arg1: number,
                    arg2: number
                ) => { level: unknown; x: unknown; field_1784: unknown; pack: () => number };
            };

            // 783 obf: bootstrap._cjd
            method_1744: () => { method_2249: () => number };
            // 783 obf: bootstrap._cmw
            field_3050: { method_2262: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
            // 783 obf: bootstrap._clb
            field_2649: {
                method_2620: () => ServerConnection;
            };
            // 783 obf: bootstrap._clx
            field_2702: { method_386: () => unknown; method_387: () => unknown };
            // 783 obf: bootstrap._of
            field_2840: {
                method_3072: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: { method_2373: () => unknown; method_2432: () => unknown; method_2433: () => unknown } | NPCEntity,
                    arg4: unknown
                ) => void;
            };
            // 783 obf: bootstrap._od
            field_2701: { method_386: () => unknown; method_387: () => unknown };
        },
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5: {
            // 783 obf: bootstrap.x
            x: number;
            // 783 obf: bootstrap.y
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
    arg0.method_274 = function method_4843(arg0, arg1, arg2: number, arg3: number, arg4: unknown, arg5: unknown) {
        if (!arg0.method_3498()) {
            arg1.field_1691.load(arg0.method_3499(), arg1.field_1693.method_1746());
            return;
        }
        arg0.method_3500(this);
        const var1 = arg0.method_3501();
        arg1.field_159.method_1147();
        arg1.field_159.field_215.method_1120();
        const var2 = arg1.field_1691.method_1679().method_3503();
        let var3 =
            (
                this as {
                    // 783 obf: bootstrap._dwm
                    method_274: (
                        arg0: {
                            method_3498: () => unknown;
                            method_3499: () => unknown;
                            method_3500: (arg0: unknown) => void;
                            method_3501: () => { x: number; y: number; w: number; field_428: number };
                            method_295: (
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
                            // 783 obf: bootstrap._cmu
                            field_1691: typeof MainLogicManager;
                            // 783 obf: bootstrap._bwm
                            field_1693: typeof GameStateManager;
                            // 783 obf: bootstrap._bh
                            field_159: {
                                method_1147: () => void;
                                field_215: {
                                    method_1120: () => void;
                                    method_35: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1577: number;
                                field_1578: number;
                                field_1579: number;
                                field_1580: number;
                                method_712: () => void;
                                method_711: () => void;
                                method_1148: () => void;
                            };
                            // 783 obf: bootstrap._cjz
                            sceneManager: { method_1745: () => { method_2441: () => boolean } };
                            // 783 obf: bootstrap._cnr
                            field_3075: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_2441: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_428: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 783 obf: bootstrap._cka
                            field_3703: {
                                mainDraw: (
                                    arg0: { method_386: () => unknown; method_387: () => unknown },
                                    arg1: { method_386: () => unknown; method_387: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_428: number }
                                ) => void;
                            };
                            // 783 obf: bootstrap._clx
                            field_2702: { method_386: () => unknown; method_387: () => unknown };
                            // 783 obf: bootstrap._od
                            field_2701: { method_386: () => unknown; method_387: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 783 obf: bootstrap._bu
                    method_275: () => boolean;

                    // 783 obf: bootstrap._hij
                    method_276: (
                        arg0: {
                            method_3502: (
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
                            // 783 obf: bootstrap._ckf
                            field_2703: typeof MiniMenu;
                            // 783 obf: bootstrap._cmu
                            field_1691: typeof MainLogicManager;
                            // 783 obf: bootstrap._cjz
                            sceneManager: { method_1745: () => { method_2441: () => boolean } };
                            // 783 obf: bootstrap._cnr
                            field_3075: {
                                method_3505: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_1784: unknown; pack: () => number };
                            };

                            // 783 obf: bootstrap._cjd
                            method_1744: () => { method_2249: () => number };
                            // 783 obf: bootstrap._cmw
                            field_3050: { method_2262: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 783 obf: bootstrap._clb
                            field_2649: {
                                method_2620: () => ServerConnection;
                            };
                            // 783 obf: bootstrap._clx
                            field_2702: { method_386: () => unknown; method_387: () => unknown };
                            // 783 obf: bootstrap._of
                            field_2840: {
                                method_3072: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_2373: () => unknown; method_2432: () => unknown; method_2433: () => unknown }
                                        | {
                                              method_3497: () => unknown;
                                              method_2373: () => unknown;
                                              method_2432: () => unknown;
                                              method_2433: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 783 obf: bootstrap._od
                            field_2701: { method_386: () => unknown; method_387: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 783 obf: bootstrap.x
                            x: number;
                            // 783 obf: bootstrap.y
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
                    // 783 obf: bootstrap._dwm
                    method_274: (
                        arg0: {
                            method_3498: () => unknown;
                            method_3499: () => unknown;
                            method_3500: (arg0: unknown) => void;
                            method_3501: () => { x: number; y: number; w: number; field_428: number };
                            method_295: (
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
                            // 783 obf: bootstrap._cmu
                            field_1691: typeof MainLogicManager;
                            // 783 obf: bootstrap._bwm
                            field_1693: typeof GameStateManager;
                            // 783 obf: bootstrap._bh
                            field_159: {
                                method_1147: () => void;
                                field_215: {
                                    method_1120: () => void;
                                    method_35: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1577: number;
                                field_1578: number;
                                field_1579: number;
                                field_1580: number;
                                method_712: () => void;
                                method_711: () => void;
                                method_1148: () => void;
                            };
                            // 783 obf: bootstrap._cjz
                            sceneManager: { method_1745: () => { method_2441: () => boolean } };
                            // 783 obf: bootstrap._cnr
                            field_3075: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_2441: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_428: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 783 obf: bootstrap._cka
                            field_3703: {
                                mainDraw: (
                                    arg0: { method_386: () => unknown; method_387: () => unknown },
                                    arg1: { method_386: () => unknown; method_387: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_428: number }
                                ) => void;
                            };
                            // 783 obf: bootstrap._clx
                            field_2702: { method_386: () => unknown; method_387: () => unknown };
                            // 783 obf: bootstrap._od
                            field_2701: { method_386: () => unknown; method_387: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 783 obf: bootstrap._bu
                    method_275: () => boolean;

                    // 783 obf: bootstrap._hij
                    method_276: (
                        arg0: {
                            method_3502: (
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
                            // 783 obf: bootstrap._ckf
                            field_2703: typeof MiniMenu;
                            // 783 obf: bootstrap._cmu
                            field_1691: typeof MainLogicManager;
                            // 783 obf: bootstrap._cjz
                            sceneManager: { method_1745: () => { method_2441: () => boolean } };
                            // 783 obf: bootstrap._cnr
                            field_3075: {
                                method_3505: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_1784: unknown; pack: () => number };
                            };

                            // 783 obf: bootstrap._cjd
                            method_1744: () => { method_2249: () => number };
                            // 783 obf: bootstrap._cmw
                            field_3050: { method_2262: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 783 obf: bootstrap._clb
                            field_2649: {
                                method_2620: () => ServerConnection;
                            };
                            // 783 obf: bootstrap._clx
                            field_2702: { method_386: () => unknown; method_387: () => unknown };
                            // 783 obf: bootstrap._of
                            field_2840: {
                                method_3072: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_2373: () => unknown; method_2432: () => unknown; method_2433: () => unknown }
                                        | {
                                              method_3497: () => unknown;
                                              method_2373: () => unknown;
                                              method_2432: () => unknown;
                                              method_2433: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 783 obf: bootstrap._od
                            field_2701: { method_386: () => unknown; method_387: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 783 obf: bootstrap.x
                            x: number;
                            // 783 obf: bootstrap.y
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
        const var5 = arg1.sceneManager.method_1745();
        if (var5 !== null && var5.method_2441()) {
            var3 = 0;
            var4 = 0;
        }
        var1.x = arg2 + var3 / 2;
        var1.y = arg3 + var4 / 2;
        var1.w =
            (
                this as {
                    // 783 obf: bootstrap._dwm
                    method_274: (
                        arg0: {
                            method_3498: () => unknown;
                            method_3499: () => unknown;
                            method_3500: (arg0: unknown) => void;
                            method_3501: () => { x: number; y: number; w: number; field_428: number };
                            method_295: (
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
                            // 783 obf: bootstrap._cmu
                            field_1691: typeof MainLogicManager;
                            // 783 obf: bootstrap._bwm
                            field_1693: typeof GameStateManager;
                            // 783 obf: bootstrap._bh
                            field_159: {
                                method_1147: () => void;
                                field_215: {
                                    method_1120: () => void;
                                    method_35: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1577: number;
                                field_1578: number;
                                field_1579: number;
                                field_1580: number;
                                method_712: () => void;
                                method_711: () => void;
                                method_1148: () => void;
                            };
                            // 783 obf: bootstrap._cjz
                            sceneManager: { method_1745: () => { method_2441: () => boolean } };
                            // 783 obf: bootstrap._cnr
                            field_3075: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_2441: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_428: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 783 obf: bootstrap._cka
                            field_3703: {
                                mainDraw: (
                                    arg0: { method_386: () => unknown; method_387: () => unknown },
                                    arg1: { method_386: () => unknown; method_387: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_428: number }
                                ) => void;
                            };
                            // 783 obf: bootstrap._clx
                            field_2702: { method_386: () => unknown; method_387: () => unknown };
                            // 783 obf: bootstrap._od
                            field_2701: { method_386: () => unknown; method_387: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 783 obf: bootstrap._bu
                    method_275: () => boolean;

                    // 783 obf: bootstrap._hij
                    method_276: (
                        arg0: {
                            method_3502: (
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
                            // 783 obf: bootstrap._ckf
                            field_2703: typeof MiniMenu;
                            // 783 obf: bootstrap._cmu
                            field_1691: typeof MainLogicManager;
                            // 783 obf: bootstrap._cjz
                            sceneManager: { method_1745: () => { method_2441: () => boolean } };
                            // 783 obf: bootstrap._cnr
                            field_3075: {
                                method_3505: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_1784: unknown; pack: () => number };
                            };

                            // 783 obf: bootstrap._cjd
                            method_1744: () => { method_2249: () => number };
                            // 783 obf: bootstrap._cmw
                            field_3050: { method_2262: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 783 obf: bootstrap._clb
                            field_2649: {
                                method_2620: () => ServerConnection;
                            };
                            // 783 obf: bootstrap._clx
                            field_2702: { method_386: () => unknown; method_387: () => unknown };
                            // 783 obf: bootstrap._of
                            field_2840: {
                                method_3072: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_2373: () => unknown; method_2432: () => unknown; method_2433: () => unknown }
                                        | {
                                              method_3497: () => unknown;
                                              method_2373: () => unknown;
                                              method_2432: () => unknown;
                                              method_2433: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 783 obf: bootstrap._od
                            field_2701: { method_386: () => unknown; method_387: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 783 obf: bootstrap.x
                            x: number;
                            // 783 obf: bootstrap.y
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
        var1.field_428 =
            (
                this as {
                    // 783 obf: bootstrap._dwm
                    method_274: (
                        arg0: {
                            method_3498: () => unknown;
                            method_3499: () => unknown;
                            method_3500: (arg0: unknown) => void;
                            method_3501: () => { x: number; y: number; w: number; field_428: number };
                            method_295: (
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
                            // 783 obf: bootstrap._cmu
                            field_1691: typeof MainLogicManager;
                            // 783 obf: bootstrap._bwm
                            field_1693: typeof GameStateManager;
                            // 783 obf: bootstrap._bh
                            field_159: {
                                method_1147: () => void;
                                field_215: {
                                    method_1120: () => void;
                                    method_35: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1577: number;
                                field_1578: number;
                                field_1579: number;
                                field_1580: number;
                                method_712: () => void;
                                method_711: () => void;
                                method_1148: () => void;
                            };
                            // 783 obf: bootstrap._cjz
                            sceneManager: { method_1745: () => { method_2441: () => boolean } };
                            // 783 obf: bootstrap._cnr
                            field_3075: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_2441: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_428: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 783 obf: bootstrap._cka
                            field_3703: {
                                mainDraw: (
                                    arg0: { method_386: () => unknown; method_387: () => unknown },
                                    arg1: { method_386: () => unknown; method_387: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_428: number }
                                ) => void;
                            };
                            // 783 obf: bootstrap._clx
                            field_2702: { method_386: () => unknown; method_387: () => unknown };
                            // 783 obf: bootstrap._od
                            field_2701: { method_386: () => unknown; method_387: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 783 obf: bootstrap._bu
                    method_275: () => boolean;

                    // 783 obf: bootstrap._hij
                    method_276: (
                        arg0: {
                            method_3502: (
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
                            // 783 obf: bootstrap._ckf
                            field_2703: typeof MiniMenu;
                            // 783 obf: bootstrap._cmu
                            field_1691: typeof MainLogicManager;
                            // 783 obf: bootstrap._cjz
                            sceneManager: { method_1745: () => { method_2441: () => boolean } };
                            // 783 obf: bootstrap._cnr
                            field_3075: {
                                method_3505: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_1784: unknown; pack: () => number };
                            };

                            // 783 obf: bootstrap._cjd
                            method_1744: () => { method_2249: () => number };
                            // 783 obf: bootstrap._cmw
                            field_3050: { method_2262: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 783 obf: bootstrap._clb
                            field_2649: {
                                method_2620: () => ServerConnection;
                            };
                            // 783 obf: bootstrap._clx
                            field_2702: { method_386: () => unknown; method_387: () => unknown };
                            // 783 obf: bootstrap._of
                            field_2840: {
                                method_3072: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_2373: () => unknown; method_2432: () => unknown; method_2433: () => unknown }
                                        | {
                                              method_3497: () => unknown;
                                              method_2373: () => unknown;
                                              method_2432: () => unknown;
                                              method_2433: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 783 obf: bootstrap._od
                            field_2701: { method_386: () => unknown; method_387: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 783 obf: bootstrap.x
                            x: number;
                            // 783 obf: bootstrap.y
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
            left: Math.max(0, arg1.field_159.field_1577 - var1.x),
            top: Math.max(0, arg1.field_159.field_1578 - var1.y),
            field_56: Math.max(0, var1.x + var1.w - arg1.field_159.field_1579),
            field_57: Math.max(0, var1.y + var1.field_428 - arg1.field_159.field_1580)
        };
        arg1.field_159.method_712();
        arg1.field_1691.mainDraw(arg0.method_3499(), arg1.field_1693.method_1746(), var1, var6);
        arg1.field_159.method_711();
        arg1.field_159.field_215.method_1120();
        arg1.field_159.method_1148();
        (
            EffectManager.method_1056 as ((arg0: null) => void) & typeof EffectManager.method_1056 as ((arg0: unknown) => void) &
                (((arg0: null) => void) & typeof EffectManager.method_1056)
        )(EffectManager.method_1054());
        if (var5 !== null && var5.method_2441()) {
            arg1.field_3075.mainDraw(arg0.method_3499(), var5, var1, Mouse.method_332().x, Mouse.method_332().y);
        } else {
            arg1.field_3703.mainDraw(arg1.field_2702, arg1.field_2701, var1);
        }
        for (let var7 = arg1.field_2702.method_386(); var7 !== undefined; var7 = arg1.field_2702.method_387()) {
            if ((var7 as typeof var7 & { method_2432: () => unknown }).method_2432()) {
                const var8: {
                    // 783 obf: bootstrap._kuz
                    getTopLevelComponents: () => unknown;
                } = (
                    var7 as typeof var7 & {
                        method_2433: () => InterfaceDefinition;
                    }
                ).method_2433();
                arg0.method_295(var8.getTopLevelComponents(), arg4, arg5, var1.x, var1.y, var1.w, var1.field_428);
            }
        }
        for (let var9 = arg1.field_2701.method_386(); var9 !== undefined; var9 = arg1.field_2701.method_387()) {
            if ((var9 as typeof var9 & { method_2432: () => unknown }).method_2432()) {
                const var10: {
                    // 783 obf: bootstrap._kuz
                    getTopLevelComponents: () => unknown;
                } = (
                    var9 as typeof var9 & {
                        method_2433: () => InterfaceDefinition;
                    }
                ).method_2433();
                arg0.method_295(var10.getTopLevelComponents(), arg4, arg5, var1.x, var1.y, var1.w, var1.field_428);
            }
        }
        if (var3 > 0) {
            arg1.field_159.field_215.method_35(
                arg2,
                arg3,
                var3 / 2,
                (
                    this as {
                        // 783 obf: bootstrap._dwm
                        method_274: (
                            arg0: {
                                method_3498: () => unknown;
                                method_3499: () => unknown;
                                method_3500: (arg0: unknown) => void;
                                method_3501: () => { x: number; y: number; w: number; field_428: number };
                                method_295: (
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
                                // 783 obf: bootstrap._cmu
                                field_1691: typeof MainLogicManager;
                                // 783 obf: bootstrap._bwm
                                field_1693: typeof GameStateManager;
                                // 783 obf: bootstrap._bh
                                field_159: {
                                    method_1147: () => void;
                                    field_215: {
                                        method_1120: () => void;
                                        method_35: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1577: number;
                                    field_1578: number;
                                    field_1579: number;
                                    field_1580: number;
                                    method_712: () => void;
                                    method_711: () => void;
                                    method_1148: () => void;
                                };
                                // 783 obf: bootstrap._cjz
                                sceneManager: { method_1745: () => { method_2441: () => boolean } };
                                // 783 obf: bootstrap._cnr
                                field_3075: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_2441: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_428: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 783 obf: bootstrap._cka
                                field_3703: {
                                    mainDraw: (
                                        arg0: { method_386: () => unknown; method_387: () => unknown },
                                        arg1: { method_386: () => unknown; method_387: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_428: number }
                                    ) => void;
                                };
                                // 783 obf: bootstrap._clx
                                field_2702: { method_386: () => unknown; method_387: () => unknown };
                                // 783 obf: bootstrap._od
                                field_2701: { method_386: () => unknown; method_387: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 783 obf: bootstrap._bu
                        method_275: () => boolean;

                        // 783 obf: bootstrap._hij
                        method_276: (
                            arg0: {
                                method_3502: (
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
                                // 783 obf: bootstrap._ckf
                                field_2703: typeof MiniMenu;
                                // 783 obf: bootstrap._cmu
                                field_1691: typeof MainLogicManager;
                                // 783 obf: bootstrap._cjz
                                sceneManager: { method_1745: () => { method_2441: () => boolean } };
                                // 783 obf: bootstrap._cnr
                                field_3075: {
                                    method_3505: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1784: unknown; pack: () => number };
                                };

                                // 783 obf: bootstrap._cjd
                                method_1744: () => { method_2249: () => number };
                                // 783 obf: bootstrap._cmw
                                field_3050: { method_2262: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 783 obf: bootstrap._clb
                                field_2649: {
                                    method_2620: () => ServerConnection;
                                };
                                // 783 obf: bootstrap._clx
                                field_2702: { method_386: () => unknown; method_387: () => unknown };
                                // 783 obf: bootstrap._of
                                field_2840: {
                                    method_3072: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_2373: () => unknown; method_2432: () => unknown; method_2433: () => unknown }
                                            | {
                                                  method_3497: () => unknown;
                                                  method_2373: () => unknown;
                                                  method_2432: () => unknown;
                                                  method_2433: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 783 obf: bootstrap._od
                                field_2701: { method_386: () => unknown; method_387: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 783 obf: bootstrap.x
                                x: number;
                                // 783 obf: bootstrap.y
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
            arg1.field_159.field_215.method_35(
                arg2 +
                    (
                        this as {
                            // 783 obf: bootstrap._dwm
                            method_274: (
                                arg0: {
                                    method_3498: () => unknown;
                                    method_3499: () => unknown;
                                    method_3500: (arg0: unknown) => void;
                                    method_3501: () => { x: number; y: number; w: number; field_428: number };
                                    method_295: (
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
                                    // 783 obf: bootstrap._cmu
                                    field_1691: typeof MainLogicManager;
                                    // 783 obf: bootstrap._bwm
                                    field_1693: typeof GameStateManager;
                                    // 783 obf: bootstrap._bh
                                    field_159: {
                                        method_1147: () => void;
                                        field_215: {
                                            method_1120: () => void;
                                            method_35: (
                                                arg0: number,
                                                arg1: number,
                                                arg2: unknown,
                                                arg3: unknown,
                                                arg4: number,
                                                arg5: boolean
                                            ) => void;
                                        };
                                        field_1577: number;
                                        field_1578: number;
                                        field_1579: number;
                                        field_1580: number;
                                        method_712: () => void;
                                        method_711: () => void;
                                        method_1148: () => void;
                                    };
                                    // 783 obf: bootstrap._cjz
                                    sceneManager: { method_1745: () => { method_2441: () => boolean } };
                                    // 783 obf: bootstrap._cnr
                                    field_3075: {
                                        mainDraw: (
                                            arg0: unknown,
                                            arg1: { method_2441: () => boolean },
                                            arg2: { x: number; y: number; w: number; field_428: number },
                                            arg3: number,
                                            arg4: number
                                        ) => void;
                                    };
                                    // 783 obf: bootstrap._cka
                                    field_3703: {
                                        mainDraw: (
                                            arg0: { method_386: () => unknown; method_387: () => unknown },
                                            arg1: { method_386: () => unknown; method_387: () => unknown },
                                            arg2: { x: number; y: number; w: number; field_428: number }
                                        ) => void;
                                    };
                                    // 783 obf: bootstrap._clx
                                    field_2702: { method_386: () => unknown; method_387: () => unknown };
                                    // 783 obf: bootstrap._od
                                    field_2701: { method_386: () => unknown; method_387: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: unknown,
                                arg5: unknown
                            ) => undefined;

                            // 783 obf: bootstrap._bu
                            method_275: () => boolean;

                            // 783 obf: bootstrap._hij
                            method_276: (
                                arg0: {
                                    method_3502: (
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
                                    // 783 obf: bootstrap._ckf
                                    field_2703: typeof MiniMenu;
                                    // 783 obf: bootstrap._cmu
                                    field_1691: typeof MainLogicManager;
                                    // 783 obf: bootstrap._cjz
                                    sceneManager: { method_1745: () => { method_2441: () => boolean } };
                                    // 783 obf: bootstrap._cnr
                                    field_3075: {
                                        method_3505: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: number
                                        ) => { level: unknown; x: unknown; field_1784: unknown; pack: () => number };
                                    };

                                    // 783 obf: bootstrap._cjd
                                    method_1744: () => { method_2249: () => number };
                                    // 783 obf: bootstrap._cmw
                                    field_3050: { method_2262: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                    // 783 obf: bootstrap._clb
                                    field_2649: {
                                        method_2620: () => ServerConnection;
                                    };
                                    // 783 obf: bootstrap._clx
                                    field_2702: { method_386: () => unknown; method_387: () => unknown };
                                    // 783 obf: bootstrap._of
                                    field_2840: {
                                        method_3072: (
                                            arg0: unknown,
                                            arg1: unknown,
                                            arg2: number,
                                            arg3:
                                                | { method_2373: () => unknown; method_2432: () => unknown; method_2433: () => unknown }
                                                | {
                                                      method_3497: () => unknown;
                                                      method_2373: () => unknown;
                                                      method_2432: () => unknown;
                                                      method_2433: () => unknown;
                                                  },
                                            arg4: unknown
                                        ) => void;
                                    };
                                    // 783 obf: bootstrap._od
                                    field_2701: { method_386: () => unknown; method_387: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: boolean,
                                arg5: {
                                    // 783 obf: bootstrap.x
                                    x: number;
                                    // 783 obf: bootstrap.y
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
                        // 783 obf: bootstrap._dwm
                        method_274: (
                            arg0: {
                                method_3498: () => unknown;
                                method_3499: () => unknown;
                                method_3500: (arg0: unknown) => void;
                                method_3501: () => { x: number; y: number; w: number; field_428: number };
                                method_295: (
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
                                // 783 obf: bootstrap._cmu
                                field_1691: typeof MainLogicManager;
                                // 783 obf: bootstrap._bwm
                                field_1693: typeof GameStateManager;
                                // 783 obf: bootstrap._bh
                                field_159: {
                                    method_1147: () => void;
                                    field_215: {
                                        method_1120: () => void;
                                        method_35: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1577: number;
                                    field_1578: number;
                                    field_1579: number;
                                    field_1580: number;
                                    method_712: () => void;
                                    method_711: () => void;
                                    method_1148: () => void;
                                };
                                // 783 obf: bootstrap._cjz
                                sceneManager: { method_1745: () => { method_2441: () => boolean } };
                                // 783 obf: bootstrap._cnr
                                field_3075: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_2441: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_428: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 783 obf: bootstrap._cka
                                field_3703: {
                                    mainDraw: (
                                        arg0: { method_386: () => unknown; method_387: () => unknown },
                                        arg1: { method_386: () => unknown; method_387: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_428: number }
                                    ) => void;
                                };
                                // 783 obf: bootstrap._clx
                                field_2702: { method_386: () => unknown; method_387: () => unknown };
                                // 783 obf: bootstrap._od
                                field_2701: { method_386: () => unknown; method_387: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 783 obf: bootstrap._bu
                        method_275: () => boolean;

                        // 783 obf: bootstrap._hij
                        method_276: (
                            arg0: {
                                method_3502: (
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
                                // 783 obf: bootstrap._ckf
                                field_2703: typeof MiniMenu;
                                // 783 obf: bootstrap._cmu
                                field_1691: typeof MainLogicManager;
                                // 783 obf: bootstrap._cjz
                                sceneManager: { method_1745: () => { method_2441: () => boolean } };
                                // 783 obf: bootstrap._cnr
                                field_3075: {
                                    method_3505: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1784: unknown; pack: () => number };
                                };

                                // 783 obf: bootstrap._cjd
                                method_1744: () => { method_2249: () => number };
                                // 783 obf: bootstrap._cmw
                                field_3050: { method_2262: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 783 obf: bootstrap._clb
                                field_2649: {
                                    method_2620: () => ServerConnection;
                                };
                                // 783 obf: bootstrap._clx
                                field_2702: { method_386: () => unknown; method_387: () => unknown };
                                // 783 obf: bootstrap._of
                                field_2840: {
                                    method_3072: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_2373: () => unknown; method_2432: () => unknown; method_2433: () => unknown }
                                            | {
                                                  method_3497: () => unknown;
                                                  method_2373: () => unknown;
                                                  method_2432: () => unknown;
                                                  method_2433: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 783 obf: bootstrap._od
                                field_2701: { method_386: () => unknown; method_387: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 783 obf: bootstrap.x
                                x: number;
                                // 783 obf: bootstrap.y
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
            arg1.field_159.field_215.method_35(
                arg2,
                arg3,
                (
                    this as {
                        // 783 obf: bootstrap._dwm
                        method_274: (
                            arg0: {
                                method_3498: () => unknown;
                                method_3499: () => unknown;
                                method_3500: (arg0: unknown) => void;
                                method_3501: () => { x: number; y: number; w: number; field_428: number };
                                method_295: (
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
                                // 783 obf: bootstrap._cmu
                                field_1691: typeof MainLogicManager;
                                // 783 obf: bootstrap._bwm
                                field_1693: typeof GameStateManager;
                                // 783 obf: bootstrap._bh
                                field_159: {
                                    method_1147: () => void;
                                    field_215: {
                                        method_1120: () => void;
                                        method_35: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1577: number;
                                    field_1578: number;
                                    field_1579: number;
                                    field_1580: number;
                                    method_712: () => void;
                                    method_711: () => void;
                                    method_1148: () => void;
                                };
                                // 783 obf: bootstrap._cjz
                                sceneManager: { method_1745: () => { method_2441: () => boolean } };
                                // 783 obf: bootstrap._cnr
                                field_3075: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_2441: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_428: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 783 obf: bootstrap._cka
                                field_3703: {
                                    mainDraw: (
                                        arg0: { method_386: () => unknown; method_387: () => unknown },
                                        arg1: { method_386: () => unknown; method_387: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_428: number }
                                    ) => void;
                                };
                                // 783 obf: bootstrap._clx
                                field_2702: { method_386: () => unknown; method_387: () => unknown };
                                // 783 obf: bootstrap._od
                                field_2701: { method_386: () => unknown; method_387: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 783 obf: bootstrap._bu
                        method_275: () => boolean;

                        // 783 obf: bootstrap._hij
                        method_276: (
                            arg0: {
                                method_3502: (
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
                                // 783 obf: bootstrap._ckf
                                field_2703: typeof MiniMenu;
                                // 783 obf: bootstrap._cmu
                                field_1691: typeof MainLogicManager;
                                // 783 obf: bootstrap._cjz
                                sceneManager: { method_1745: () => { method_2441: () => boolean } };
                                // 783 obf: bootstrap._cnr
                                field_3075: {
                                    method_3505: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1784: unknown; pack: () => number };
                                };

                                // 783 obf: bootstrap._cjd
                                method_1744: () => { method_2249: () => number };
                                // 783 obf: bootstrap._cmw
                                field_3050: { method_2262: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 783 obf: bootstrap._clb
                                field_2649: {
                                    method_2620: () => ServerConnection;
                                };
                                // 783 obf: bootstrap._clx
                                field_2702: { method_386: () => unknown; method_387: () => unknown };
                                // 783 obf: bootstrap._of
                                field_2840: {
                                    method_3072: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_2373: () => unknown; method_2432: () => unknown; method_2433: () => unknown }
                                            | {
                                                  method_3497: () => unknown;
                                                  method_2373: () => unknown;
                                                  method_2432: () => unknown;
                                                  method_2433: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 783 obf: bootstrap._od
                                field_2701: { method_386: () => unknown; method_387: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 783 obf: bootstrap.x
                                x: number;
                                // 783 obf: bootstrap.y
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
            arg1.field_159.field_215.method_35(
                arg2,
                arg3 +
                    (
                        this as {
                            // 783 obf: bootstrap._dwm
                            method_274: (
                                arg0: {
                                    method_3498: () => unknown;
                                    method_3499: () => unknown;
                                    method_3500: (arg0: unknown) => void;
                                    method_3501: () => { x: number; y: number; w: number; field_428: number };
                                    method_295: (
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
                                    // 783 obf: bootstrap._cmu
                                    field_1691: typeof MainLogicManager;
                                    // 783 obf: bootstrap._bwm
                                    field_1693: typeof GameStateManager;
                                    // 783 obf: bootstrap._bh
                                    field_159: {
                                        method_1147: () => void;
                                        field_215: {
                                            method_1120: () => void;
                                            method_35: (
                                                arg0: number,
                                                arg1: number,
                                                arg2: unknown,
                                                arg3: unknown,
                                                arg4: number,
                                                arg5: boolean
                                            ) => void;
                                        };
                                        field_1577: number;
                                        field_1578: number;
                                        field_1579: number;
                                        field_1580: number;
                                        method_712: () => void;
                                        method_711: () => void;
                                        method_1148: () => void;
                                    };
                                    // 783 obf: bootstrap._cjz
                                    sceneManager: { method_1745: () => { method_2441: () => boolean } };
                                    // 783 obf: bootstrap._cnr
                                    field_3075: {
                                        mainDraw: (
                                            arg0: unknown,
                                            arg1: { method_2441: () => boolean },
                                            arg2: { x: number; y: number; w: number; field_428: number },
                                            arg3: number,
                                            arg4: number
                                        ) => void;
                                    };
                                    // 783 obf: bootstrap._cka
                                    field_3703: {
                                        mainDraw: (
                                            arg0: { method_386: () => unknown; method_387: () => unknown },
                                            arg1: { method_386: () => unknown; method_387: () => unknown },
                                            arg2: { x: number; y: number; w: number; field_428: number }
                                        ) => void;
                                    };
                                    // 783 obf: bootstrap._clx
                                    field_2702: { method_386: () => unknown; method_387: () => unknown };
                                    // 783 obf: bootstrap._od
                                    field_2701: { method_386: () => unknown; method_387: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: unknown,
                                arg5: unknown
                            ) => undefined;

                            // 783 obf: bootstrap._bu
                            method_275: () => boolean;

                            // 783 obf: bootstrap._hij
                            method_276: (
                                arg0: {
                                    method_3502: (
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
                                    // 783 obf: bootstrap._ckf
                                    field_2703: typeof MiniMenu;
                                    // 783 obf: bootstrap._cmu
                                    field_1691: typeof MainLogicManager;
                                    // 783 obf: bootstrap._cjz
                                    sceneManager: { method_1745: () => { method_2441: () => boolean } };
                                    // 783 obf: bootstrap._cnr
                                    field_3075: {
                                        method_3505: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: number
                                        ) => { level: unknown; x: unknown; field_1784: unknown; pack: () => number };
                                    };

                                    // 783 obf: bootstrap._cjd
                                    method_1744: () => { method_2249: () => number };
                                    // 783 obf: bootstrap._cmw
                                    field_3050: { method_2262: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                    // 783 obf: bootstrap._clb
                                    field_2649: {
                                        method_2620: () => ServerConnection;
                                    };
                                    // 783 obf: bootstrap._clx
                                    field_2702: { method_386: () => unknown; method_387: () => unknown };
                                    // 783 obf: bootstrap._of
                                    field_2840: {
                                        method_3072: (
                                            arg0: unknown,
                                            arg1: unknown,
                                            arg2: number,
                                            arg3:
                                                | { method_2373: () => unknown; method_2432: () => unknown; method_2433: () => unknown }
                                                | {
                                                      method_3497: () => unknown;
                                                      method_2373: () => unknown;
                                                      method_2432: () => unknown;
                                                      method_2433: () => unknown;
                                                  },
                                            arg4: unknown
                                        ) => void;
                                    };
                                    // 783 obf: bootstrap._od
                                    field_2701: { method_386: () => unknown; method_387: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: boolean,
                                arg5: {
                                    // 783 obf: bootstrap.x
                                    x: number;
                                    // 783 obf: bootstrap.y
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
                        // 783 obf: bootstrap._dwm
                        method_274: (
                            arg0: {
                                method_3498: () => unknown;
                                method_3499: () => unknown;
                                method_3500: (arg0: unknown) => void;
                                method_3501: () => { x: number; y: number; w: number; field_428: number };
                                method_295: (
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
                                // 783 obf: bootstrap._cmu
                                field_1691: typeof MainLogicManager;
                                // 783 obf: bootstrap._bwm
                                field_1693: typeof GameStateManager;
                                // 783 obf: bootstrap._bh
                                field_159: {
                                    method_1147: () => void;
                                    field_215: {
                                        method_1120: () => void;
                                        method_35: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1577: number;
                                    field_1578: number;
                                    field_1579: number;
                                    field_1580: number;
                                    method_712: () => void;
                                    method_711: () => void;
                                    method_1148: () => void;
                                };
                                // 783 obf: bootstrap._cjz
                                sceneManager: { method_1745: () => { method_2441: () => boolean } };
                                // 783 obf: bootstrap._cnr
                                field_3075: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_2441: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_428: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 783 obf: bootstrap._cka
                                field_3703: {
                                    mainDraw: (
                                        arg0: { method_386: () => unknown; method_387: () => unknown },
                                        arg1: { method_386: () => unknown; method_387: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_428: number }
                                    ) => void;
                                };
                                // 783 obf: bootstrap._clx
                                field_2702: { method_386: () => unknown; method_387: () => unknown };
                                // 783 obf: bootstrap._od
                                field_2701: { method_386: () => unknown; method_387: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 783 obf: bootstrap._bu
                        method_275: () => boolean;

                        // 783 obf: bootstrap._hij
                        method_276: (
                            arg0: {
                                method_3502: (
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
                                // 783 obf: bootstrap._ckf
                                field_2703: typeof MiniMenu;
                                // 783 obf: bootstrap._cmu
                                field_1691: typeof MainLogicManager;
                                // 783 obf: bootstrap._cjz
                                sceneManager: { method_1745: () => { method_2441: () => boolean } };
                                // 783 obf: bootstrap._cnr
                                field_3075: {
                                    method_3505: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1784: unknown; pack: () => number };
                                };

                                // 783 obf: bootstrap._cjd
                                method_1744: () => { method_2249: () => number };
                                // 783 obf: bootstrap._cmw
                                field_3050: { method_2262: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 783 obf: bootstrap._clb
                                field_2649: {
                                    method_2620: () => ServerConnection;
                                };
                                // 783 obf: bootstrap._clx
                                field_2702: { method_386: () => unknown; method_387: () => unknown };
                                // 783 obf: bootstrap._of
                                field_2840: {
                                    method_3072: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_2373: () => unknown; method_2432: () => unknown; method_2433: () => unknown }
                                            | {
                                                  method_3497: () => unknown;
                                                  method_2373: () => unknown;
                                                  method_2432: () => unknown;
                                                  method_2433: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 783 obf: bootstrap._od
                                field_2701: { method_386: () => unknown; method_387: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 783 obf: bootstrap.x
                                x: number;
                                // 783 obf: bootstrap.y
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

    arg0.method_275 = (): boolean => true;

    arg0.method_276 = function method_4844(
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
        if (arg4 && !arg1.field_2703.isOpen()) {
            const var1 = arg1.field_1691.method_1679().method_3503();
            let var2 =
                (
                    this as {
                        // 783 obf: bootstrap._dwm
                        method_274: (
                            arg0: {
                                method_3498: () => unknown;
                                method_3499: () => unknown;
                                method_3500: (arg0: unknown) => void;
                                method_3501: () => { x: number; y: number; w: number; field_428: number };
                                method_295: (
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
                                // 783 obf: bootstrap._cmu
                                field_1691: typeof MainLogicManager;
                                // 783 obf: bootstrap._bwm
                                field_1693: typeof GameStateManager;
                                // 783 obf: bootstrap._bh
                                field_159: {
                                    method_1147: () => void;
                                    field_215: {
                                        method_1120: () => void;
                                        method_35: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1577: number;
                                    field_1578: number;
                                    field_1579: number;
                                    field_1580: number;
                                    method_712: () => void;
                                    method_711: () => void;
                                    method_1148: () => void;
                                };
                                // 783 obf: bootstrap._cjz
                                sceneManager: { method_1745: () => { method_2441: () => boolean } };
                                // 783 obf: bootstrap._cnr
                                field_3075: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_2441: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_428: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 783 obf: bootstrap._cka
                                field_3703: {
                                    mainDraw: (
                                        arg0: { method_386: () => unknown; method_387: () => unknown },
                                        arg1: { method_386: () => unknown; method_387: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_428: number }
                                    ) => void;
                                };
                                // 783 obf: bootstrap._clx
                                field_2702: { method_386: () => unknown; method_387: () => unknown };
                                // 783 obf: bootstrap._od
                                field_2701: { method_386: () => unknown; method_387: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 783 obf: bootstrap._bu
                        method_275: () => boolean;

                        // 783 obf: bootstrap._hij
                        method_276: (
                            arg0: {
                                method_3502: (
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
                                // 783 obf: bootstrap._ckf
                                field_2703: typeof MiniMenu;
                                // 783 obf: bootstrap._cmu
                                field_1691: typeof MainLogicManager;
                                // 783 obf: bootstrap._cjz
                                sceneManager: { method_1745: () => { method_2441: () => boolean } };
                                // 783 obf: bootstrap._cnr
                                field_3075: {
                                    method_3505: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1784: unknown; pack: () => number };
                                };

                                // 783 obf: bootstrap._cjd
                                method_1744: () => { method_2249: () => number };
                                // 783 obf: bootstrap._cmw
                                field_3050: { method_2262: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 783 obf: bootstrap._clb
                                field_2649: {
                                    method_2620: () => ServerConnection;
                                };
                                // 783 obf: bootstrap._clx
                                field_2702: { method_386: () => unknown; method_387: () => unknown };
                                // 783 obf: bootstrap._of
                                field_2840: {
                                    method_3072: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_2373: () => unknown; method_2432: () => unknown; method_2433: () => unknown }
                                            | {
                                                  method_3497: () => unknown;
                                                  method_2373: () => unknown;
                                                  method_2432: () => unknown;
                                                  method_2433: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 783 obf: bootstrap._od
                                field_2701: { method_386: () => unknown; method_387: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 783 obf: bootstrap.x
                                x: number;
                                // 783 obf: bootstrap.y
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
                        // 783 obf: bootstrap._dwm
                        method_274: (
                            arg0: {
                                method_3498: () => unknown;
                                method_3499: () => unknown;
                                method_3500: (arg0: unknown) => void;
                                method_3501: () => { x: number; y: number; w: number; field_428: number };
                                method_295: (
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
                                // 783 obf: bootstrap._cmu
                                field_1691: typeof MainLogicManager;
                                // 783 obf: bootstrap._bwm
                                field_1693: typeof GameStateManager;
                                // 783 obf: bootstrap._bh
                                field_159: {
                                    method_1147: () => void;
                                    field_215: {
                                        method_1120: () => void;
                                        method_35: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1577: number;
                                    field_1578: number;
                                    field_1579: number;
                                    field_1580: number;
                                    method_712: () => void;
                                    method_711: () => void;
                                    method_1148: () => void;
                                };
                                // 783 obf: bootstrap._cjz
                                sceneManager: { method_1745: () => { method_2441: () => boolean } };
                                // 783 obf: bootstrap._cnr
                                field_3075: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_2441: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_428: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 783 obf: bootstrap._cka
                                field_3703: {
                                    mainDraw: (
                                        arg0: { method_386: () => unknown; method_387: () => unknown },
                                        arg1: { method_386: () => unknown; method_387: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_428: number }
                                    ) => void;
                                };
                                // 783 obf: bootstrap._clx
                                field_2702: { method_386: () => unknown; method_387: () => unknown };
                                // 783 obf: bootstrap._od
                                field_2701: { method_386: () => unknown; method_387: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 783 obf: bootstrap._bu
                        method_275: () => boolean;

                        // 783 obf: bootstrap._hij
                        method_276: (
                            arg0: {
                                method_3502: (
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
                                // 783 obf: bootstrap._ckf
                                field_2703: typeof MiniMenu;
                                // 783 obf: bootstrap._cmu
                                field_1691: typeof MainLogicManager;
                                // 783 obf: bootstrap._cjz
                                sceneManager: { method_1745: () => { method_2441: () => boolean } };
                                // 783 obf: bootstrap._cnr
                                field_3075: {
                                    method_3505: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1784: unknown; pack: () => number };
                                };

                                // 783 obf: bootstrap._cjd
                                method_1744: () => { method_2249: () => number };
                                // 783 obf: bootstrap._cmw
                                field_3050: { method_2262: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 783 obf: bootstrap._clb
                                field_2649: {
                                    method_2620: () => ServerConnection;
                                };
                                // 783 obf: bootstrap._clx
                                field_2702: { method_386: () => unknown; method_387: () => unknown };
                                // 783 obf: bootstrap._of
                                field_2840: {
                                    method_3072: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_2373: () => unknown; method_2432: () => unknown; method_2433: () => unknown }
                                            | {
                                                  method_3497: () => unknown;
                                                  method_2373: () => unknown;
                                                  method_2432: () => unknown;
                                                  method_2433: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 783 obf: bootstrap._od
                                field_2701: { method_386: () => unknown; method_387: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 783 obf: bootstrap.x
                                x: number;
                                // 783 obf: bootstrap.y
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
            arg1.field_2703.method_3504(
                arg5.x - (arg2 + var2 / 2),
                arg5.y - (arg3 + var3 / 2),
                (
                    this as {
                        // 783 obf: bootstrap._dwm
                        method_274: (
                            arg0: {
                                method_3498: () => unknown;
                                method_3499: () => unknown;
                                method_3500: (arg0: unknown) => void;
                                method_3501: () => { x: number; y: number; w: number; field_428: number };
                                method_295: (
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
                                // 783 obf: bootstrap._cmu
                                field_1691: typeof MainLogicManager;
                                // 783 obf: bootstrap._bwm
                                field_1693: typeof GameStateManager;
                                // 783 obf: bootstrap._bh
                                field_159: {
                                    method_1147: () => void;
                                    field_215: {
                                        method_1120: () => void;
                                        method_35: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1577: number;
                                    field_1578: number;
                                    field_1579: number;
                                    field_1580: number;
                                    method_712: () => void;
                                    method_711: () => void;
                                    method_1148: () => void;
                                };
                                // 783 obf: bootstrap._cjz
                                sceneManager: { method_1745: () => { method_2441: () => boolean } };
                                // 783 obf: bootstrap._cnr
                                field_3075: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_2441: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_428: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 783 obf: bootstrap._cka
                                field_3703: {
                                    mainDraw: (
                                        arg0: { method_386: () => unknown; method_387: () => unknown },
                                        arg1: { method_386: () => unknown; method_387: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_428: number }
                                    ) => void;
                                };
                                // 783 obf: bootstrap._clx
                                field_2702: { method_386: () => unknown; method_387: () => unknown };
                                // 783 obf: bootstrap._od
                                field_2701: { method_386: () => unknown; method_387: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 783 obf: bootstrap._bu
                        method_275: () => boolean;

                        // 783 obf: bootstrap._hij
                        method_276: (
                            arg0: {
                                method_3502: (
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
                                // 783 obf: bootstrap._ckf
                                field_2703: typeof MiniMenu;
                                // 783 obf: bootstrap._cmu
                                field_1691: typeof MainLogicManager;
                                // 783 obf: bootstrap._cjz
                                sceneManager: { method_1745: () => { method_2441: () => boolean } };
                                // 783 obf: bootstrap._cnr
                                field_3075: {
                                    method_3505: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1784: unknown; pack: () => number };
                                };

                                // 783 obf: bootstrap._cjd
                                method_1744: () => { method_2249: () => number };
                                // 783 obf: bootstrap._cmw
                                field_3050: { method_2262: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 783 obf: bootstrap._clb
                                field_2649: {
                                    method_2620: () => ServerConnection;
                                };
                                // 783 obf: bootstrap._clx
                                field_2702: { method_386: () => unknown; method_387: () => unknown };
                                // 783 obf: bootstrap._of
                                field_2840: {
                                    method_3072: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_2373: () => unknown; method_2432: () => unknown; method_2433: () => unknown }
                                            | {
                                                  method_3497: () => unknown;
                                                  method_2373: () => unknown;
                                                  method_2432: () => unknown;
                                                  method_2433: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 783 obf: bootstrap._od
                                field_2701: { method_386: () => unknown; method_387: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 783 obf: bootstrap.x
                                x: number;
                                // 783 obf: bootstrap.y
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
                        // 783 obf: bootstrap._dwm
                        method_274: (
                            arg0: {
                                method_3498: () => unknown;
                                method_3499: () => unknown;
                                method_3500: (arg0: unknown) => void;
                                method_3501: () => { x: number; y: number; w: number; field_428: number };
                                method_295: (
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
                                // 783 obf: bootstrap._cmu
                                field_1691: typeof MainLogicManager;
                                // 783 obf: bootstrap._bwm
                                field_1693: typeof GameStateManager;
                                // 783 obf: bootstrap._bh
                                field_159: {
                                    method_1147: () => void;
                                    field_215: {
                                        method_1120: () => void;
                                        method_35: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1577: number;
                                    field_1578: number;
                                    field_1579: number;
                                    field_1580: number;
                                    method_712: () => void;
                                    method_711: () => void;
                                    method_1148: () => void;
                                };
                                // 783 obf: bootstrap._cjz
                                sceneManager: { method_1745: () => { method_2441: () => boolean } };
                                // 783 obf: bootstrap._cnr
                                field_3075: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_2441: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_428: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 783 obf: bootstrap._cka
                                field_3703: {
                                    mainDraw: (
                                        arg0: { method_386: () => unknown; method_387: () => unknown },
                                        arg1: { method_386: () => unknown; method_387: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_428: number }
                                    ) => void;
                                };
                                // 783 obf: bootstrap._clx
                                field_2702: { method_386: () => unknown; method_387: () => unknown };
                                // 783 obf: bootstrap._od
                                field_2701: { method_386: () => unknown; method_387: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 783 obf: bootstrap._bu
                        method_275: () => boolean;

                        // 783 obf: bootstrap._hij
                        method_276: (
                            arg0: {
                                method_3502: (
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
                                // 783 obf: bootstrap._ckf
                                field_2703: typeof MiniMenu;
                                // 783 obf: bootstrap._cmu
                                field_1691: typeof MainLogicManager;
                                // 783 obf: bootstrap._cjz
                                sceneManager: { method_1745: () => { method_2441: () => boolean } };
                                // 783 obf: bootstrap._cnr
                                field_3075: {
                                    method_3505: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1784: unknown; pack: () => number };
                                };

                                // 783 obf: bootstrap._cjd
                                method_1744: () => { method_2249: () => number };
                                // 783 obf: bootstrap._cmw
                                field_3050: { method_2262: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 783 obf: bootstrap._clb
                                field_2649: {
                                    method_2620: () => ServerConnection;
                                };
                                // 783 obf: bootstrap._clx
                                field_2702: { method_386: () => unknown; method_387: () => unknown };
                                // 783 obf: bootstrap._of
                                field_2840: {
                                    method_3072: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_2373: () => unknown; method_2432: () => unknown; method_2433: () => unknown }
                                            | {
                                                  method_3497: () => unknown;
                                                  method_2373: () => unknown;
                                                  method_2432: () => unknown;
                                                  method_2433: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 783 obf: bootstrap._od
                                field_2701: { method_386: () => unknown; method_387: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 783 obf: bootstrap.x
                                x: number;
                                // 783 obf: bootstrap.y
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
                    // 783 obf: bootstrap._dwm
                    method_274: (
                        arg0: {
                            method_3498: () => unknown;
                            method_3499: () => unknown;
                            method_3500: (arg0: unknown) => void;
                            method_3501: () => { x: number; y: number; w: number; field_428: number };
                            method_295: (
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
                            // 783 obf: bootstrap._cmu
                            field_1691: typeof MainLogicManager;
                            // 783 obf: bootstrap._bwm
                            field_1693: typeof GameStateManager;
                            // 783 obf: bootstrap._bh
                            field_159: {
                                method_1147: () => void;
                                field_215: {
                                    method_1120: () => void;
                                    method_35: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1577: number;
                                field_1578: number;
                                field_1579: number;
                                field_1580: number;
                                method_712: () => void;
                                method_711: () => void;
                                method_1148: () => void;
                            };
                            // 783 obf: bootstrap._cjz
                            sceneManager: { method_1745: () => { method_2441: () => boolean } };
                            // 783 obf: bootstrap._cnr
                            field_3075: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_2441: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_428: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 783 obf: bootstrap._cka
                            field_3703: {
                                mainDraw: (
                                    arg0: { method_386: () => unknown; method_387: () => unknown },
                                    arg1: { method_386: () => unknown; method_387: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_428: number }
                                ) => void;
                            };
                            // 783 obf: bootstrap._clx
                            field_2702: { method_386: () => unknown; method_387: () => unknown };
                            // 783 obf: bootstrap._od
                            field_2701: { method_386: () => unknown; method_387: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 783 obf: bootstrap._bu
                    method_275: () => boolean;

                    // 783 obf: bootstrap._hij
                    method_276: (
                        arg0: {
                            method_3502: (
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
                            // 783 obf: bootstrap._ckf
                            field_2703: typeof MiniMenu;
                            // 783 obf: bootstrap._cmu
                            field_1691: typeof MainLogicManager;
                            // 783 obf: bootstrap._cjz
                            sceneManager: { method_1745: () => { method_2441: () => boolean } };
                            // 783 obf: bootstrap._cnr
                            field_3075: {
                                method_3505: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_1784: unknown; pack: () => number };
                            };

                            // 783 obf: bootstrap._cjd
                            method_1744: () => { method_2249: () => number };
                            // 783 obf: bootstrap._cmw
                            field_3050: { method_2262: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 783 obf: bootstrap._clb
                            field_2649: {
                                method_2620: () => ServerConnection;
                            };
                            // 783 obf: bootstrap._clx
                            field_2702: { method_386: () => unknown; method_387: () => unknown };
                            // 783 obf: bootstrap._of
                            field_2840: {
                                method_3072: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_2373: () => unknown; method_2432: () => unknown; method_2433: () => unknown }
                                        | {
                                              method_3497: () => unknown;
                                              method_2373: () => unknown;
                                              method_2432: () => unknown;
                                              method_2433: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 783 obf: bootstrap._od
                            field_2701: { method_386: () => unknown; method_387: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 783 obf: bootstrap.x
                            x: number;
                            // 783 obf: bootstrap.y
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
                } & { method_200: () => number }
            ).method_200() === ComponentClientCode.field_45
        ) {
            const var4 = arg1.sceneManager.method_1745();
            if (var4 !== null && var4.method_2441()) {
                const var5 = arg1.field_3075.method_3505(arg5.x - arg2, arg5.y - arg3, 0);
                if (arg1.method_1744().method_2249() > 0 && Keyboard.method_322()) {
                    if (var5 !== undefined) {
                        arg1.field_3050.method_2262(var5.level, var5.x, var5.field_1784);
                    }
                } else {
                    const var6 = arg1.field_2649.method_2620();
                    const var7 = var6.method_2172(ClientProt.field_2436);
                    const var8 = var5 === undefined ? 0 : var5.pack();
                    var7.packet.method_524(var8);
                    var6.method_2173(var7);
                }
            }
        }
        for (let var9 = arg1.field_2702.method_386(); var9 !== undefined; var9 = arg1.field_2702.method_387()) {
            arg1.field_2840.method_3072(
                ClientTriggerType.field_3032,
                -1,
                -1,
                var9 as
                    | { method_2373: () => unknown; method_2432: () => unknown; method_2433: () => unknown }
                    | { method_3497: () => unknown; method_2373: () => unknown; method_2432: () => unknown; method_2433: () => unknown },
                (var9 as typeof var9 & { method_2373: () => unknown }).method_2373()
            );
            if ((var9 as typeof var9 & { method_2432: () => unknown }).method_2432()) {
                const var10: {
                    // 783 obf: bootstrap._kuz
                    getTopLevelComponents: () => unknown;
                } = (
                    var9 as typeof var9 & {
                        method_2433: () => InterfaceDefinition;
                    }
                ).method_2433();
                arg0.method_3502(var10, var10.getTopLevelComponents(), arg7, arg8, arg9, arg10, arg11, arg12, arg5);
            }
        }
        for (let var11 = arg1.field_2701.method_386(); var11 !== undefined; var11 = arg1.field_2701.method_387()) {
            arg1.field_2840.method_3072(
                ClientTriggerType.field_3031,
                (var11 as typeof var11 & { method_3497: () => unknown }).method_3497(),
                -1,
                var11 as
                    | { method_2373: () => unknown; method_2432: () => unknown; method_2433: () => unknown }
                    | { method_3497: () => unknown; method_2373: () => unknown; method_2432: () => unknown; method_2433: () => unknown },
                (var11 as typeof var11 & { method_2373: () => unknown }).method_2373()
            );
            if ((var11 as typeof var11 & { method_2432: () => unknown }).method_2432()) {
                const var12: {
                    // 783 obf: bootstrap._kuz
                    getTopLevelComponents: () => unknown;
                } = (
                    var11 as typeof var11 & {
                        method_2433: () => InterfaceDefinition;
                    }
                ).method_2433();
                arg0.method_3502(var12, var12.getTopLevelComponents(), arg7, arg8, arg9, arg10, arg11, arg12, arg5);
            }
        }
    };
};
