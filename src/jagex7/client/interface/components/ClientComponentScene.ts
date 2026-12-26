import type { NPCEntity } from '../../scene/entities/NPCEntity';
import type { GameStateManager } from '../../GameStateManager';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import type { MiniMenu } from '../../minimenu/MiniMenu';
import type { InterfaceDefinition } from '../../../game/runetek5/config/iftype/InterfaceDefinition';
import { ComponentClientCode } from '../../../game/runetek5/config/iftype/ComponentClientCode';
import { ClientTriggerType } from '../../../game/runetek5/script/ClientTriggerType';
import { Keyboard } from '../../../game/shared/framework/input/Keyboard';
import { Mouse } from '../../../game/shared/framework/input/Mouse';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';

// 822 obf: bootstrap.xg.a
// 822 obf: bootstrap.xg
export const ClientComponentScene = (arg0: {
    // 822 obf: bootstrap._eaz
    method_20: (
        arg0: {
            method_3083: () => unknown;
            method_3084: () => unknown;
            method_3085: (arg0: unknown) => void;
            method_3086: () => { x: number; y: number; w: number; field_538: number };
            method_3062: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number, arg5: number, arg6: number) => void;
        },
        arg1: {
            // 822 obf: bootstrap._coc
            field_1653: typeof MainLogicManager;
            // 822 obf: bootstrap._bwx
            field_1612: typeof GameStateManager;
            // 822 obf: bootstrap._bi
            field_236: {
                method_786: () => void;
                field_844: {
                    method_601: () => void;
                    method_1206: (arg0: number, arg1: number, arg2: unknown, arg3: unknown, arg4: number, arg5: boolean) => void;
                };
                field_1278: number;
                field_1279: number;
                field_1280: number;
                field_1281: number;
                method_382: () => void;
                method_381: () => void;
                method_787: () => void;
            };
            // 822 obf: bootstrap._cla
            sceneManager: { method_1810: () => { method_1818: () => boolean } };
            // 822 obf: bootstrap._cov
            field_3364: {
                mainDraw: (
                    arg0: unknown,
                    arg1: { method_1818: () => boolean },
                    arg2: { x: number; y: number; w: number; field_538: number },
                    arg3: number,
                    arg4: number
                ) => void;
            };
            // 822 obf: bootstrap._clb
            field_3406: {
                mainDraw: (
                    arg0: { method_474: () => unknown; method_475: () => unknown },
                    arg1: { method_474: () => unknown; method_475: () => unknown },
                    arg2: { x: number; y: number; w: number; field_538: number }
                ) => void;
            };
            // 822 obf: bootstrap._cnc
            field_1592: { method_474: () => unknown; method_475: () => unknown };
            // 822 obf: bootstrap._oe
            field_1591: { method_474: () => unknown; method_475: () => unknown };
        },
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: unknown
    ) => undefined;

    // 822 obf: bootstrap._bv
    method_21: () => boolean;

    // 822 obf: bootstrap._hop
    method_22: (
        arg0: {
            method_3087: (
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
            // 822 obf: bootstrap._cng
            field_3362: typeof MiniMenu;
            // 822 obf: bootstrap._coc
            field_1653: typeof MainLogicManager;
            // 822 obf: bootstrap._cla
            sceneManager: { method_1810: () => { method_1818: () => boolean } };
            // 822 obf: bootstrap._cov
            field_3364: { method_3089: (arg0: number, arg1: number, arg2: number) => { level: unknown; x: unknown; field_1519: unknown } };

            // 822 obf: bootstrap._cke
            method_1809: () => { method_1855: () => number };
            // 822 obf: bootstrap._coi
            field_3352: { method_2180: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
            // 822 obf: bootstrap._coy
            interfaceManager: { method_3090: (arg0: { level: unknown; x: unknown; field_1519: unknown }) => void };
            // 822 obf: bootstrap._cnc
            field_1592: { method_474: () => unknown; method_475: () => unknown };
            // 822 obf: bootstrap._og
            field_1654: {
                method_3040: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: { method_1737: () => unknown; method_1803: () => unknown; method_1804: () => unknown } | NPCEntity,
                    arg4: unknown
                ) => void;
            };
            // 822 obf: bootstrap._oe
            field_1591: { method_474: () => unknown; method_475: () => unknown };
        },
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5: {
            // 822 obf: bootstrap.x
            x: number;
            // 822 obf: bootstrap.y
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
    arg0.method_20 = function method_4822(arg0, arg1, arg2: number, arg3: number, arg4: unknown, arg5: unknown) {
        if (!arg0.method_3083()) {
            arg1.field_1653.load(arg0.method_3084(), arg1.field_1612.method_1681());
            return;
        }
        arg0.method_3085(this);
        const var1 = arg0.method_3086();
        arg1.field_236.method_786();
        arg1.field_236.field_844.method_601();
        const var2 = arg1.field_1653.method_3019().method_2606();
        let var3 =
            (
                this as {
                    // 822 obf: bootstrap._eaz
                    method_20: (
                        arg0: {
                            method_3083: () => unknown;
                            method_3084: () => unknown;
                            method_3085: (arg0: unknown) => void;
                            method_3086: () => { x: number; y: number; w: number; field_538: number };
                            method_3062: (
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
                            // 822 obf: bootstrap._coc
                            field_1653: typeof MainLogicManager;
                            // 822 obf: bootstrap._bwx
                            field_1612: typeof GameStateManager;
                            // 822 obf: bootstrap._bi
                            field_236: {
                                method_786: () => void;
                                field_844: {
                                    method_601: () => void;
                                    method_1206: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1278: number;
                                field_1279: number;
                                field_1280: number;
                                field_1281: number;
                                method_382: () => void;
                                method_381: () => void;
                                method_787: () => void;
                            };
                            // 822 obf: bootstrap._cla
                            sceneManager: { method_1810: () => { method_1818: () => boolean } };
                            // 822 obf: bootstrap._cov
                            field_3364: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1818: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_538: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 822 obf: bootstrap._clb
                            field_3406: {
                                mainDraw: (
                                    arg0: { method_474: () => unknown; method_475: () => unknown },
                                    arg1: { method_474: () => unknown; method_475: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_538: number }
                                ) => void;
                            };
                            // 822 obf: bootstrap._cnc
                            field_1592: { method_474: () => unknown; method_475: () => unknown };
                            // 822 obf: bootstrap._oe
                            field_1591: { method_474: () => unknown; method_475: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 822 obf: bootstrap._bv
                    method_21: () => boolean;

                    // 822 obf: bootstrap._hop
                    method_22: (
                        arg0: {
                            method_3087: (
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
                            // 822 obf: bootstrap._cng
                            field_3362: typeof MiniMenu;
                            // 822 obf: bootstrap._coc
                            field_1653: typeof MainLogicManager;
                            // 822 obf: bootstrap._cla
                            sceneManager: { method_1810: () => { method_1818: () => boolean } };
                            // 822 obf: bootstrap._cov
                            field_3364: {
                                method_3089: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_1519: unknown };
                            };

                            // 822 obf: bootstrap._cke
                            method_1809: () => { method_1855: () => number };
                            // 822 obf: bootstrap._coi
                            field_3352: { method_2180: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 822 obf: bootstrap._coy
                            interfaceManager: { method_3090: (arg0: { level: unknown; x: unknown; field_1519: unknown }) => void };
                            // 822 obf: bootstrap._cnc
                            field_1592: { method_474: () => unknown; method_475: () => unknown };
                            // 822 obf: bootstrap._og
                            field_1654: {
                                method_3040: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_1737: () => unknown; method_1803: () => unknown; method_1804: () => unknown }
                                        | {
                                              method_3091: () => unknown;
                                              method_1737: () => unknown;
                                              method_1803: () => unknown;
                                              method_1804: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 822 obf: bootstrap._oe
                            field_1591: { method_474: () => unknown; method_475: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 822 obf: bootstrap.x
                            x: number;
                            // 822 obf: bootstrap.y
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
                    // 822 obf: bootstrap._eaz
                    method_20: (
                        arg0: {
                            method_3083: () => unknown;
                            method_3084: () => unknown;
                            method_3085: (arg0: unknown) => void;
                            method_3086: () => { x: number; y: number; w: number; field_538: number };
                            method_3062: (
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
                            // 822 obf: bootstrap._coc
                            field_1653: typeof MainLogicManager;
                            // 822 obf: bootstrap._bwx
                            field_1612: typeof GameStateManager;
                            // 822 obf: bootstrap._bi
                            field_236: {
                                method_786: () => void;
                                field_844: {
                                    method_601: () => void;
                                    method_1206: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1278: number;
                                field_1279: number;
                                field_1280: number;
                                field_1281: number;
                                method_382: () => void;
                                method_381: () => void;
                                method_787: () => void;
                            };
                            // 822 obf: bootstrap._cla
                            sceneManager: { method_1810: () => { method_1818: () => boolean } };
                            // 822 obf: bootstrap._cov
                            field_3364: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1818: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_538: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 822 obf: bootstrap._clb
                            field_3406: {
                                mainDraw: (
                                    arg0: { method_474: () => unknown; method_475: () => unknown },
                                    arg1: { method_474: () => unknown; method_475: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_538: number }
                                ) => void;
                            };
                            // 822 obf: bootstrap._cnc
                            field_1592: { method_474: () => unknown; method_475: () => unknown };
                            // 822 obf: bootstrap._oe
                            field_1591: { method_474: () => unknown; method_475: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 822 obf: bootstrap._bv
                    method_21: () => boolean;

                    // 822 obf: bootstrap._hop
                    method_22: (
                        arg0: {
                            method_3087: (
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
                            // 822 obf: bootstrap._cng
                            field_3362: typeof MiniMenu;
                            // 822 obf: bootstrap._coc
                            field_1653: typeof MainLogicManager;
                            // 822 obf: bootstrap._cla
                            sceneManager: { method_1810: () => { method_1818: () => boolean } };
                            // 822 obf: bootstrap._cov
                            field_3364: {
                                method_3089: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_1519: unknown };
                            };

                            // 822 obf: bootstrap._cke
                            method_1809: () => { method_1855: () => number };
                            // 822 obf: bootstrap._coi
                            field_3352: { method_2180: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 822 obf: bootstrap._coy
                            interfaceManager: { method_3090: (arg0: { level: unknown; x: unknown; field_1519: unknown }) => void };
                            // 822 obf: bootstrap._cnc
                            field_1592: { method_474: () => unknown; method_475: () => unknown };
                            // 822 obf: bootstrap._og
                            field_1654: {
                                method_3040: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_1737: () => unknown; method_1803: () => unknown; method_1804: () => unknown }
                                        | {
                                              method_3091: () => unknown;
                                              method_1737: () => unknown;
                                              method_1803: () => unknown;
                                              method_1804: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 822 obf: bootstrap._oe
                            field_1591: { method_474: () => unknown; method_475: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 822 obf: bootstrap.x
                            x: number;
                            // 822 obf: bootstrap.y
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
        const var5 = arg1.sceneManager.method_1810();
        if (var5 !== null && var5.method_1818()) {
            var3 = 0;
            var4 = 0;
        }
        var1.x = arg2 + var3 / 2;
        var1.y = arg3 + var4 / 2;
        var1.w =
            (
                this as {
                    // 822 obf: bootstrap._eaz
                    method_20: (
                        arg0: {
                            method_3083: () => unknown;
                            method_3084: () => unknown;
                            method_3085: (arg0: unknown) => void;
                            method_3086: () => { x: number; y: number; w: number; field_538: number };
                            method_3062: (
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
                            // 822 obf: bootstrap._coc
                            field_1653: typeof MainLogicManager;
                            // 822 obf: bootstrap._bwx
                            field_1612: typeof GameStateManager;
                            // 822 obf: bootstrap._bi
                            field_236: {
                                method_786: () => void;
                                field_844: {
                                    method_601: () => void;
                                    method_1206: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1278: number;
                                field_1279: number;
                                field_1280: number;
                                field_1281: number;
                                method_382: () => void;
                                method_381: () => void;
                                method_787: () => void;
                            };
                            // 822 obf: bootstrap._cla
                            sceneManager: { method_1810: () => { method_1818: () => boolean } };
                            // 822 obf: bootstrap._cov
                            field_3364: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1818: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_538: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 822 obf: bootstrap._clb
                            field_3406: {
                                mainDraw: (
                                    arg0: { method_474: () => unknown; method_475: () => unknown },
                                    arg1: { method_474: () => unknown; method_475: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_538: number }
                                ) => void;
                            };
                            // 822 obf: bootstrap._cnc
                            field_1592: { method_474: () => unknown; method_475: () => unknown };
                            // 822 obf: bootstrap._oe
                            field_1591: { method_474: () => unknown; method_475: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 822 obf: bootstrap._bv
                    method_21: () => boolean;

                    // 822 obf: bootstrap._hop
                    method_22: (
                        arg0: {
                            method_3087: (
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
                            // 822 obf: bootstrap._cng
                            field_3362: typeof MiniMenu;
                            // 822 obf: bootstrap._coc
                            field_1653: typeof MainLogicManager;
                            // 822 obf: bootstrap._cla
                            sceneManager: { method_1810: () => { method_1818: () => boolean } };
                            // 822 obf: bootstrap._cov
                            field_3364: {
                                method_3089: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_1519: unknown };
                            };

                            // 822 obf: bootstrap._cke
                            method_1809: () => { method_1855: () => number };
                            // 822 obf: bootstrap._coi
                            field_3352: { method_2180: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 822 obf: bootstrap._coy
                            interfaceManager: { method_3090: (arg0: { level: unknown; x: unknown; field_1519: unknown }) => void };
                            // 822 obf: bootstrap._cnc
                            field_1592: { method_474: () => unknown; method_475: () => unknown };
                            // 822 obf: bootstrap._og
                            field_1654: {
                                method_3040: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_1737: () => unknown; method_1803: () => unknown; method_1804: () => unknown }
                                        | {
                                              method_3091: () => unknown;
                                              method_1737: () => unknown;
                                              method_1803: () => unknown;
                                              method_1804: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 822 obf: bootstrap._oe
                            field_1591: { method_474: () => unknown; method_475: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 822 obf: bootstrap.x
                            x: number;
                            // 822 obf: bootstrap.y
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
        var1.field_538 =
            (
                this as {
                    // 822 obf: bootstrap._eaz
                    method_20: (
                        arg0: {
                            method_3083: () => unknown;
                            method_3084: () => unknown;
                            method_3085: (arg0: unknown) => void;
                            method_3086: () => { x: number; y: number; w: number; field_538: number };
                            method_3062: (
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
                            // 822 obf: bootstrap._coc
                            field_1653: typeof MainLogicManager;
                            // 822 obf: bootstrap._bwx
                            field_1612: typeof GameStateManager;
                            // 822 obf: bootstrap._bi
                            field_236: {
                                method_786: () => void;
                                field_844: {
                                    method_601: () => void;
                                    method_1206: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1278: number;
                                field_1279: number;
                                field_1280: number;
                                field_1281: number;
                                method_382: () => void;
                                method_381: () => void;
                                method_787: () => void;
                            };
                            // 822 obf: bootstrap._cla
                            sceneManager: { method_1810: () => { method_1818: () => boolean } };
                            // 822 obf: bootstrap._cov
                            field_3364: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1818: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_538: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 822 obf: bootstrap._clb
                            field_3406: {
                                mainDraw: (
                                    arg0: { method_474: () => unknown; method_475: () => unknown },
                                    arg1: { method_474: () => unknown; method_475: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_538: number }
                                ) => void;
                            };
                            // 822 obf: bootstrap._cnc
                            field_1592: { method_474: () => unknown; method_475: () => unknown };
                            // 822 obf: bootstrap._oe
                            field_1591: { method_474: () => unknown; method_475: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 822 obf: bootstrap._bv
                    method_21: () => boolean;

                    // 822 obf: bootstrap._hop
                    method_22: (
                        arg0: {
                            method_3087: (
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
                            // 822 obf: bootstrap._cng
                            field_3362: typeof MiniMenu;
                            // 822 obf: bootstrap._coc
                            field_1653: typeof MainLogicManager;
                            // 822 obf: bootstrap._cla
                            sceneManager: { method_1810: () => { method_1818: () => boolean } };
                            // 822 obf: bootstrap._cov
                            field_3364: {
                                method_3089: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_1519: unknown };
                            };

                            // 822 obf: bootstrap._cke
                            method_1809: () => { method_1855: () => number };
                            // 822 obf: bootstrap._coi
                            field_3352: { method_2180: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 822 obf: bootstrap._coy
                            interfaceManager: { method_3090: (arg0: { level: unknown; x: unknown; field_1519: unknown }) => void };
                            // 822 obf: bootstrap._cnc
                            field_1592: { method_474: () => unknown; method_475: () => unknown };
                            // 822 obf: bootstrap._og
                            field_1654: {
                                method_3040: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_1737: () => unknown; method_1803: () => unknown; method_1804: () => unknown }
                                        | {
                                              method_3091: () => unknown;
                                              method_1737: () => unknown;
                                              method_1803: () => unknown;
                                              method_1804: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 822 obf: bootstrap._oe
                            field_1591: { method_474: () => unknown; method_475: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 822 obf: bootstrap.x
                            x: number;
                            // 822 obf: bootstrap.y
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
            left: Math.max(0, arg1.field_236.field_1278 - var1.x),
            top: Math.max(0, arg1.field_236.field_1279 - var1.y),
            field_609: Math.max(0, var1.x + var1.w - arg1.field_236.field_1280),
            field_610: Math.max(0, var1.y + var1.field_538 - arg1.field_236.field_1281)
        };
        arg1.field_236.method_382();
        arg1.field_1653.mainDraw(arg0.method_3084(), arg1.field_1612.method_1681(), var1, var6);
        arg1.field_236.method_381();
        arg1.field_236.field_844.method_601();
        arg1.field_236.method_787();
        (
            EffectManager.method_542 as ((arg0: null) => void) & typeof EffectManager.method_542 as ((arg0: unknown) => void) &
                (((arg0: null) => void) & typeof EffectManager.method_542)
        )(EffectManager.method_541());
        if (var5 !== null && var5.method_1818()) {
            arg1.field_3364.mainDraw(arg0.method_3084(), var5, var1, Mouse.method_989().x, Mouse.method_989().y);
        } else {
            arg1.field_3406.mainDraw(arg1.field_1592, arg1.field_1591, var1);
        }
        for (let var7 = arg1.field_1592.method_474(); var7 !== undefined; var7 = arg1.field_1592.method_475()) {
            if ((var7 as typeof var7 & { method_1803: () => unknown }).method_1803()) {
                const var8: {
                    // 822 obf: bootstrap._lds
                    getTopLevelComponents: () => unknown;
                } = (
                    var7 as typeof var7 & {
                        method_1804: () => InterfaceDefinition;
                    }
                ).method_1804();
                arg0.method_3062(var8.getTopLevelComponents(), arg4, arg5, var1.x, var1.y, var1.w, var1.field_538);
            }
        }
        for (let var9 = arg1.field_1591.method_474(); var9 !== undefined; var9 = arg1.field_1591.method_475()) {
            if ((var9 as typeof var9 & { method_1803: () => unknown }).method_1803()) {
                const var10: {
                    // 822 obf: bootstrap._lds
                    getTopLevelComponents: () => unknown;
                } = (
                    var9 as typeof var9 & {
                        method_1804: () => InterfaceDefinition;
                    }
                ).method_1804();
                arg0.method_3062(var10.getTopLevelComponents(), arg4, arg5, var1.x, var1.y, var1.w, var1.field_538);
            }
        }
        if (var3 > 0) {
            arg1.field_236.field_844.method_1206(
                arg2,
                arg3,
                var3 / 2,
                (
                    this as {
                        // 822 obf: bootstrap._eaz
                        method_20: (
                            arg0: {
                                method_3083: () => unknown;
                                method_3084: () => unknown;
                                method_3085: (arg0: unknown) => void;
                                method_3086: () => { x: number; y: number; w: number; field_538: number };
                                method_3062: (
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
                                // 822 obf: bootstrap._coc
                                field_1653: typeof MainLogicManager;
                                // 822 obf: bootstrap._bwx
                                field_1612: typeof GameStateManager;
                                // 822 obf: bootstrap._bi
                                field_236: {
                                    method_786: () => void;
                                    field_844: {
                                        method_601: () => void;
                                        method_1206: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1278: number;
                                    field_1279: number;
                                    field_1280: number;
                                    field_1281: number;
                                    method_382: () => void;
                                    method_381: () => void;
                                    method_787: () => void;
                                };
                                // 822 obf: bootstrap._cla
                                sceneManager: { method_1810: () => { method_1818: () => boolean } };
                                // 822 obf: bootstrap._cov
                                field_3364: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1818: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_538: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 822 obf: bootstrap._clb
                                field_3406: {
                                    mainDraw: (
                                        arg0: { method_474: () => unknown; method_475: () => unknown },
                                        arg1: { method_474: () => unknown; method_475: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_538: number }
                                    ) => void;
                                };
                                // 822 obf: bootstrap._cnc
                                field_1592: { method_474: () => unknown; method_475: () => unknown };
                                // 822 obf: bootstrap._oe
                                field_1591: { method_474: () => unknown; method_475: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 822 obf: bootstrap._bv
                        method_21: () => boolean;

                        // 822 obf: bootstrap._hop
                        method_22: (
                            arg0: {
                                method_3087: (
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
                                // 822 obf: bootstrap._cng
                                field_3362: typeof MiniMenu;
                                // 822 obf: bootstrap._coc
                                field_1653: typeof MainLogicManager;
                                // 822 obf: bootstrap._cla
                                sceneManager: { method_1810: () => { method_1818: () => boolean } };
                                // 822 obf: bootstrap._cov
                                field_3364: {
                                    method_3089: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1519: unknown };
                                };

                                // 822 obf: bootstrap._cke
                                method_1809: () => { method_1855: () => number };
                                // 822 obf: bootstrap._coi
                                field_3352: { method_2180: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 822 obf: bootstrap._coy
                                interfaceManager: { method_3090: (arg0: { level: unknown; x: unknown; field_1519: unknown }) => void };
                                // 822 obf: bootstrap._cnc
                                field_1592: { method_474: () => unknown; method_475: () => unknown };
                                // 822 obf: bootstrap._og
                                field_1654: {
                                    method_3040: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1737: () => unknown; method_1803: () => unknown; method_1804: () => unknown }
                                            | {
                                                  method_3091: () => unknown;
                                                  method_1737: () => unknown;
                                                  method_1803: () => unknown;
                                                  method_1804: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 822 obf: bootstrap._oe
                                field_1591: { method_474: () => unknown; method_475: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 822 obf: bootstrap.x
                                x: number;
                                // 822 obf: bootstrap.y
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
            arg1.field_236.field_844.method_1206(
                arg2 +
                    (
                        this as {
                            // 822 obf: bootstrap._eaz
                            method_20: (
                                arg0: {
                                    method_3083: () => unknown;
                                    method_3084: () => unknown;
                                    method_3085: (arg0: unknown) => void;
                                    method_3086: () => { x: number; y: number; w: number; field_538: number };
                                    method_3062: (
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
                                    // 822 obf: bootstrap._coc
                                    field_1653: typeof MainLogicManager;
                                    // 822 obf: bootstrap._bwx
                                    field_1612: typeof GameStateManager;
                                    // 822 obf: bootstrap._bi
                                    field_236: {
                                        method_786: () => void;
                                        field_844: {
                                            method_601: () => void;
                                            method_1206: (
                                                arg0: number,
                                                arg1: number,
                                                arg2: unknown,
                                                arg3: unknown,
                                                arg4: number,
                                                arg5: boolean
                                            ) => void;
                                        };
                                        field_1278: number;
                                        field_1279: number;
                                        field_1280: number;
                                        field_1281: number;
                                        method_382: () => void;
                                        method_381: () => void;
                                        method_787: () => void;
                                    };
                                    // 822 obf: bootstrap._cla
                                    sceneManager: { method_1810: () => { method_1818: () => boolean } };
                                    // 822 obf: bootstrap._cov
                                    field_3364: {
                                        mainDraw: (
                                            arg0: unknown,
                                            arg1: { method_1818: () => boolean },
                                            arg2: { x: number; y: number; w: number; field_538: number },
                                            arg3: number,
                                            arg4: number
                                        ) => void;
                                    };
                                    // 822 obf: bootstrap._clb
                                    field_3406: {
                                        mainDraw: (
                                            arg0: { method_474: () => unknown; method_475: () => unknown },
                                            arg1: { method_474: () => unknown; method_475: () => unknown },
                                            arg2: { x: number; y: number; w: number; field_538: number }
                                        ) => void;
                                    };
                                    // 822 obf: bootstrap._cnc
                                    field_1592: { method_474: () => unknown; method_475: () => unknown };
                                    // 822 obf: bootstrap._oe
                                    field_1591: { method_474: () => unknown; method_475: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: unknown,
                                arg5: unknown
                            ) => undefined;

                            // 822 obf: bootstrap._bv
                            method_21: () => boolean;

                            // 822 obf: bootstrap._hop
                            method_22: (
                                arg0: {
                                    method_3087: (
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
                                    // 822 obf: bootstrap._cng
                                    field_3362: typeof MiniMenu;
                                    // 822 obf: bootstrap._coc
                                    field_1653: typeof MainLogicManager;
                                    // 822 obf: bootstrap._cla
                                    sceneManager: { method_1810: () => { method_1818: () => boolean } };
                                    // 822 obf: bootstrap._cov
                                    field_3364: {
                                        method_3089: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: number
                                        ) => { level: unknown; x: unknown; field_1519: unknown };
                                    };

                                    // 822 obf: bootstrap._cke
                                    method_1809: () => { method_1855: () => number };
                                    // 822 obf: bootstrap._coi
                                    field_3352: { method_2180: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                    // 822 obf: bootstrap._coy
                                    interfaceManager: { method_3090: (arg0: { level: unknown; x: unknown; field_1519: unknown }) => void };
                                    // 822 obf: bootstrap._cnc
                                    field_1592: { method_474: () => unknown; method_475: () => unknown };
                                    // 822 obf: bootstrap._og
                                    field_1654: {
                                        method_3040: (
                                            arg0: unknown,
                                            arg1: unknown,
                                            arg2: number,
                                            arg3:
                                                | { method_1737: () => unknown; method_1803: () => unknown; method_1804: () => unknown }
                                                | {
                                                      method_3091: () => unknown;
                                                      method_1737: () => unknown;
                                                      method_1803: () => unknown;
                                                      method_1804: () => unknown;
                                                  },
                                            arg4: unknown
                                        ) => void;
                                    };
                                    // 822 obf: bootstrap._oe
                                    field_1591: { method_474: () => unknown; method_475: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: boolean,
                                arg5: {
                                    // 822 obf: bootstrap.x
                                    x: number;
                                    // 822 obf: bootstrap.y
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
                        // 822 obf: bootstrap._eaz
                        method_20: (
                            arg0: {
                                method_3083: () => unknown;
                                method_3084: () => unknown;
                                method_3085: (arg0: unknown) => void;
                                method_3086: () => { x: number; y: number; w: number; field_538: number };
                                method_3062: (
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
                                // 822 obf: bootstrap._coc
                                field_1653: typeof MainLogicManager;
                                // 822 obf: bootstrap._bwx
                                field_1612: typeof GameStateManager;
                                // 822 obf: bootstrap._bi
                                field_236: {
                                    method_786: () => void;
                                    field_844: {
                                        method_601: () => void;
                                        method_1206: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1278: number;
                                    field_1279: number;
                                    field_1280: number;
                                    field_1281: number;
                                    method_382: () => void;
                                    method_381: () => void;
                                    method_787: () => void;
                                };
                                // 822 obf: bootstrap._cla
                                sceneManager: { method_1810: () => { method_1818: () => boolean } };
                                // 822 obf: bootstrap._cov
                                field_3364: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1818: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_538: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 822 obf: bootstrap._clb
                                field_3406: {
                                    mainDraw: (
                                        arg0: { method_474: () => unknown; method_475: () => unknown },
                                        arg1: { method_474: () => unknown; method_475: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_538: number }
                                    ) => void;
                                };
                                // 822 obf: bootstrap._cnc
                                field_1592: { method_474: () => unknown; method_475: () => unknown };
                                // 822 obf: bootstrap._oe
                                field_1591: { method_474: () => unknown; method_475: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 822 obf: bootstrap._bv
                        method_21: () => boolean;

                        // 822 obf: bootstrap._hop
                        method_22: (
                            arg0: {
                                method_3087: (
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
                                // 822 obf: bootstrap._cng
                                field_3362: typeof MiniMenu;
                                // 822 obf: bootstrap._coc
                                field_1653: typeof MainLogicManager;
                                // 822 obf: bootstrap._cla
                                sceneManager: { method_1810: () => { method_1818: () => boolean } };
                                // 822 obf: bootstrap._cov
                                field_3364: {
                                    method_3089: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1519: unknown };
                                };

                                // 822 obf: bootstrap._cke
                                method_1809: () => { method_1855: () => number };
                                // 822 obf: bootstrap._coi
                                field_3352: { method_2180: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 822 obf: bootstrap._coy
                                interfaceManager: { method_3090: (arg0: { level: unknown; x: unknown; field_1519: unknown }) => void };
                                // 822 obf: bootstrap._cnc
                                field_1592: { method_474: () => unknown; method_475: () => unknown };
                                // 822 obf: bootstrap._og
                                field_1654: {
                                    method_3040: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1737: () => unknown; method_1803: () => unknown; method_1804: () => unknown }
                                            | {
                                                  method_3091: () => unknown;
                                                  method_1737: () => unknown;
                                                  method_1803: () => unknown;
                                                  method_1804: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 822 obf: bootstrap._oe
                                field_1591: { method_474: () => unknown; method_475: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 822 obf: bootstrap.x
                                x: number;
                                // 822 obf: bootstrap.y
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
            arg1.field_236.field_844.method_1206(
                arg2,
                arg3,
                (
                    this as {
                        // 822 obf: bootstrap._eaz
                        method_20: (
                            arg0: {
                                method_3083: () => unknown;
                                method_3084: () => unknown;
                                method_3085: (arg0: unknown) => void;
                                method_3086: () => { x: number; y: number; w: number; field_538: number };
                                method_3062: (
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
                                // 822 obf: bootstrap._coc
                                field_1653: typeof MainLogicManager;
                                // 822 obf: bootstrap._bwx
                                field_1612: typeof GameStateManager;
                                // 822 obf: bootstrap._bi
                                field_236: {
                                    method_786: () => void;
                                    field_844: {
                                        method_601: () => void;
                                        method_1206: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1278: number;
                                    field_1279: number;
                                    field_1280: number;
                                    field_1281: number;
                                    method_382: () => void;
                                    method_381: () => void;
                                    method_787: () => void;
                                };
                                // 822 obf: bootstrap._cla
                                sceneManager: { method_1810: () => { method_1818: () => boolean } };
                                // 822 obf: bootstrap._cov
                                field_3364: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1818: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_538: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 822 obf: bootstrap._clb
                                field_3406: {
                                    mainDraw: (
                                        arg0: { method_474: () => unknown; method_475: () => unknown },
                                        arg1: { method_474: () => unknown; method_475: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_538: number }
                                    ) => void;
                                };
                                // 822 obf: bootstrap._cnc
                                field_1592: { method_474: () => unknown; method_475: () => unknown };
                                // 822 obf: bootstrap._oe
                                field_1591: { method_474: () => unknown; method_475: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 822 obf: bootstrap._bv
                        method_21: () => boolean;

                        // 822 obf: bootstrap._hop
                        method_22: (
                            arg0: {
                                method_3087: (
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
                                // 822 obf: bootstrap._cng
                                field_3362: typeof MiniMenu;
                                // 822 obf: bootstrap._coc
                                field_1653: typeof MainLogicManager;
                                // 822 obf: bootstrap._cla
                                sceneManager: { method_1810: () => { method_1818: () => boolean } };
                                // 822 obf: bootstrap._cov
                                field_3364: {
                                    method_3089: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1519: unknown };
                                };

                                // 822 obf: bootstrap._cke
                                method_1809: () => { method_1855: () => number };
                                // 822 obf: bootstrap._coi
                                field_3352: { method_2180: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 822 obf: bootstrap._coy
                                interfaceManager: { method_3090: (arg0: { level: unknown; x: unknown; field_1519: unknown }) => void };
                                // 822 obf: bootstrap._cnc
                                field_1592: { method_474: () => unknown; method_475: () => unknown };
                                // 822 obf: bootstrap._og
                                field_1654: {
                                    method_3040: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1737: () => unknown; method_1803: () => unknown; method_1804: () => unknown }
                                            | {
                                                  method_3091: () => unknown;
                                                  method_1737: () => unknown;
                                                  method_1803: () => unknown;
                                                  method_1804: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 822 obf: bootstrap._oe
                                field_1591: { method_474: () => unknown; method_475: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 822 obf: bootstrap.x
                                x: number;
                                // 822 obf: bootstrap.y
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
            arg1.field_236.field_844.method_1206(
                arg2,
                arg3 +
                    (
                        this as {
                            // 822 obf: bootstrap._eaz
                            method_20: (
                                arg0: {
                                    method_3083: () => unknown;
                                    method_3084: () => unknown;
                                    method_3085: (arg0: unknown) => void;
                                    method_3086: () => { x: number; y: number; w: number; field_538: number };
                                    method_3062: (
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
                                    // 822 obf: bootstrap._coc
                                    field_1653: typeof MainLogicManager;
                                    // 822 obf: bootstrap._bwx
                                    field_1612: typeof GameStateManager;
                                    // 822 obf: bootstrap._bi
                                    field_236: {
                                        method_786: () => void;
                                        field_844: {
                                            method_601: () => void;
                                            method_1206: (
                                                arg0: number,
                                                arg1: number,
                                                arg2: unknown,
                                                arg3: unknown,
                                                arg4: number,
                                                arg5: boolean
                                            ) => void;
                                        };
                                        field_1278: number;
                                        field_1279: number;
                                        field_1280: number;
                                        field_1281: number;
                                        method_382: () => void;
                                        method_381: () => void;
                                        method_787: () => void;
                                    };
                                    // 822 obf: bootstrap._cla
                                    sceneManager: { method_1810: () => { method_1818: () => boolean } };
                                    // 822 obf: bootstrap._cov
                                    field_3364: {
                                        mainDraw: (
                                            arg0: unknown,
                                            arg1: { method_1818: () => boolean },
                                            arg2: { x: number; y: number; w: number; field_538: number },
                                            arg3: number,
                                            arg4: number
                                        ) => void;
                                    };
                                    // 822 obf: bootstrap._clb
                                    field_3406: {
                                        mainDraw: (
                                            arg0: { method_474: () => unknown; method_475: () => unknown },
                                            arg1: { method_474: () => unknown; method_475: () => unknown },
                                            arg2: { x: number; y: number; w: number; field_538: number }
                                        ) => void;
                                    };
                                    // 822 obf: bootstrap._cnc
                                    field_1592: { method_474: () => unknown; method_475: () => unknown };
                                    // 822 obf: bootstrap._oe
                                    field_1591: { method_474: () => unknown; method_475: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: unknown,
                                arg5: unknown
                            ) => undefined;

                            // 822 obf: bootstrap._bv
                            method_21: () => boolean;

                            // 822 obf: bootstrap._hop
                            method_22: (
                                arg0: {
                                    method_3087: (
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
                                    // 822 obf: bootstrap._cng
                                    field_3362: typeof MiniMenu;
                                    // 822 obf: bootstrap._coc
                                    field_1653: typeof MainLogicManager;
                                    // 822 obf: bootstrap._cla
                                    sceneManager: { method_1810: () => { method_1818: () => boolean } };
                                    // 822 obf: bootstrap._cov
                                    field_3364: {
                                        method_3089: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: number
                                        ) => { level: unknown; x: unknown; field_1519: unknown };
                                    };

                                    // 822 obf: bootstrap._cke
                                    method_1809: () => { method_1855: () => number };
                                    // 822 obf: bootstrap._coi
                                    field_3352: { method_2180: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                    // 822 obf: bootstrap._coy
                                    interfaceManager: { method_3090: (arg0: { level: unknown; x: unknown; field_1519: unknown }) => void };
                                    // 822 obf: bootstrap._cnc
                                    field_1592: { method_474: () => unknown; method_475: () => unknown };
                                    // 822 obf: bootstrap._og
                                    field_1654: {
                                        method_3040: (
                                            arg0: unknown,
                                            arg1: unknown,
                                            arg2: number,
                                            arg3:
                                                | { method_1737: () => unknown; method_1803: () => unknown; method_1804: () => unknown }
                                                | {
                                                      method_3091: () => unknown;
                                                      method_1737: () => unknown;
                                                      method_1803: () => unknown;
                                                      method_1804: () => unknown;
                                                  },
                                            arg4: unknown
                                        ) => void;
                                    };
                                    // 822 obf: bootstrap._oe
                                    field_1591: { method_474: () => unknown; method_475: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: boolean,
                                arg5: {
                                    // 822 obf: bootstrap.x
                                    x: number;
                                    // 822 obf: bootstrap.y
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
                        // 822 obf: bootstrap._eaz
                        method_20: (
                            arg0: {
                                method_3083: () => unknown;
                                method_3084: () => unknown;
                                method_3085: (arg0: unknown) => void;
                                method_3086: () => { x: number; y: number; w: number; field_538: number };
                                method_3062: (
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
                                // 822 obf: bootstrap._coc
                                field_1653: typeof MainLogicManager;
                                // 822 obf: bootstrap._bwx
                                field_1612: typeof GameStateManager;
                                // 822 obf: bootstrap._bi
                                field_236: {
                                    method_786: () => void;
                                    field_844: {
                                        method_601: () => void;
                                        method_1206: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1278: number;
                                    field_1279: number;
                                    field_1280: number;
                                    field_1281: number;
                                    method_382: () => void;
                                    method_381: () => void;
                                    method_787: () => void;
                                };
                                // 822 obf: bootstrap._cla
                                sceneManager: { method_1810: () => { method_1818: () => boolean } };
                                // 822 obf: bootstrap._cov
                                field_3364: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1818: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_538: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 822 obf: bootstrap._clb
                                field_3406: {
                                    mainDraw: (
                                        arg0: { method_474: () => unknown; method_475: () => unknown },
                                        arg1: { method_474: () => unknown; method_475: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_538: number }
                                    ) => void;
                                };
                                // 822 obf: bootstrap._cnc
                                field_1592: { method_474: () => unknown; method_475: () => unknown };
                                // 822 obf: bootstrap._oe
                                field_1591: { method_474: () => unknown; method_475: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 822 obf: bootstrap._bv
                        method_21: () => boolean;

                        // 822 obf: bootstrap._hop
                        method_22: (
                            arg0: {
                                method_3087: (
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
                                // 822 obf: bootstrap._cng
                                field_3362: typeof MiniMenu;
                                // 822 obf: bootstrap._coc
                                field_1653: typeof MainLogicManager;
                                // 822 obf: bootstrap._cla
                                sceneManager: { method_1810: () => { method_1818: () => boolean } };
                                // 822 obf: bootstrap._cov
                                field_3364: {
                                    method_3089: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1519: unknown };
                                };

                                // 822 obf: bootstrap._cke
                                method_1809: () => { method_1855: () => number };
                                // 822 obf: bootstrap._coi
                                field_3352: { method_2180: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 822 obf: bootstrap._coy
                                interfaceManager: { method_3090: (arg0: { level: unknown; x: unknown; field_1519: unknown }) => void };
                                // 822 obf: bootstrap._cnc
                                field_1592: { method_474: () => unknown; method_475: () => unknown };
                                // 822 obf: bootstrap._og
                                field_1654: {
                                    method_3040: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1737: () => unknown; method_1803: () => unknown; method_1804: () => unknown }
                                            | {
                                                  method_3091: () => unknown;
                                                  method_1737: () => unknown;
                                                  method_1803: () => unknown;
                                                  method_1804: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 822 obf: bootstrap._oe
                                field_1591: { method_474: () => unknown; method_475: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 822 obf: bootstrap.x
                                x: number;
                                // 822 obf: bootstrap.y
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

    arg0.method_21 = (): boolean => true;

    arg0.method_22 = function method_4823(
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
        if (arg4 && !arg1.field_3362.isOpen()) {
            const var1 = arg1.field_1653.method_3019().method_2606();
            let var2 =
                (
                    this as {
                        // 822 obf: bootstrap._eaz
                        method_20: (
                            arg0: {
                                method_3083: () => unknown;
                                method_3084: () => unknown;
                                method_3085: (arg0: unknown) => void;
                                method_3086: () => { x: number; y: number; w: number; field_538: number };
                                method_3062: (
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
                                // 822 obf: bootstrap._coc
                                field_1653: typeof MainLogicManager;
                                // 822 obf: bootstrap._bwx
                                field_1612: typeof GameStateManager;
                                // 822 obf: bootstrap._bi
                                field_236: {
                                    method_786: () => void;
                                    field_844: {
                                        method_601: () => void;
                                        method_1206: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1278: number;
                                    field_1279: number;
                                    field_1280: number;
                                    field_1281: number;
                                    method_382: () => void;
                                    method_381: () => void;
                                    method_787: () => void;
                                };
                                // 822 obf: bootstrap._cla
                                sceneManager: { method_1810: () => { method_1818: () => boolean } };
                                // 822 obf: bootstrap._cov
                                field_3364: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1818: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_538: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 822 obf: bootstrap._clb
                                field_3406: {
                                    mainDraw: (
                                        arg0: { method_474: () => unknown; method_475: () => unknown },
                                        arg1: { method_474: () => unknown; method_475: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_538: number }
                                    ) => void;
                                };
                                // 822 obf: bootstrap._cnc
                                field_1592: { method_474: () => unknown; method_475: () => unknown };
                                // 822 obf: bootstrap._oe
                                field_1591: { method_474: () => unknown; method_475: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 822 obf: bootstrap._bv
                        method_21: () => boolean;

                        // 822 obf: bootstrap._hop
                        method_22: (
                            arg0: {
                                method_3087: (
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
                                // 822 obf: bootstrap._cng
                                field_3362: typeof MiniMenu;
                                // 822 obf: bootstrap._coc
                                field_1653: typeof MainLogicManager;
                                // 822 obf: bootstrap._cla
                                sceneManager: { method_1810: () => { method_1818: () => boolean } };
                                // 822 obf: bootstrap._cov
                                field_3364: {
                                    method_3089: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1519: unknown };
                                };

                                // 822 obf: bootstrap._cke
                                method_1809: () => { method_1855: () => number };
                                // 822 obf: bootstrap._coi
                                field_3352: { method_2180: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 822 obf: bootstrap._coy
                                interfaceManager: { method_3090: (arg0: { level: unknown; x: unknown; field_1519: unknown }) => void };
                                // 822 obf: bootstrap._cnc
                                field_1592: { method_474: () => unknown; method_475: () => unknown };
                                // 822 obf: bootstrap._og
                                field_1654: {
                                    method_3040: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1737: () => unknown; method_1803: () => unknown; method_1804: () => unknown }
                                            | {
                                                  method_3091: () => unknown;
                                                  method_1737: () => unknown;
                                                  method_1803: () => unknown;
                                                  method_1804: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 822 obf: bootstrap._oe
                                field_1591: { method_474: () => unknown; method_475: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 822 obf: bootstrap.x
                                x: number;
                                // 822 obf: bootstrap.y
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
                        // 822 obf: bootstrap._eaz
                        method_20: (
                            arg0: {
                                method_3083: () => unknown;
                                method_3084: () => unknown;
                                method_3085: (arg0: unknown) => void;
                                method_3086: () => { x: number; y: number; w: number; field_538: number };
                                method_3062: (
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
                                // 822 obf: bootstrap._coc
                                field_1653: typeof MainLogicManager;
                                // 822 obf: bootstrap._bwx
                                field_1612: typeof GameStateManager;
                                // 822 obf: bootstrap._bi
                                field_236: {
                                    method_786: () => void;
                                    field_844: {
                                        method_601: () => void;
                                        method_1206: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1278: number;
                                    field_1279: number;
                                    field_1280: number;
                                    field_1281: number;
                                    method_382: () => void;
                                    method_381: () => void;
                                    method_787: () => void;
                                };
                                // 822 obf: bootstrap._cla
                                sceneManager: { method_1810: () => { method_1818: () => boolean } };
                                // 822 obf: bootstrap._cov
                                field_3364: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1818: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_538: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 822 obf: bootstrap._clb
                                field_3406: {
                                    mainDraw: (
                                        arg0: { method_474: () => unknown; method_475: () => unknown },
                                        arg1: { method_474: () => unknown; method_475: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_538: number }
                                    ) => void;
                                };
                                // 822 obf: bootstrap._cnc
                                field_1592: { method_474: () => unknown; method_475: () => unknown };
                                // 822 obf: bootstrap._oe
                                field_1591: { method_474: () => unknown; method_475: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 822 obf: bootstrap._bv
                        method_21: () => boolean;

                        // 822 obf: bootstrap._hop
                        method_22: (
                            arg0: {
                                method_3087: (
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
                                // 822 obf: bootstrap._cng
                                field_3362: typeof MiniMenu;
                                // 822 obf: bootstrap._coc
                                field_1653: typeof MainLogicManager;
                                // 822 obf: bootstrap._cla
                                sceneManager: { method_1810: () => { method_1818: () => boolean } };
                                // 822 obf: bootstrap._cov
                                field_3364: {
                                    method_3089: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1519: unknown };
                                };

                                // 822 obf: bootstrap._cke
                                method_1809: () => { method_1855: () => number };
                                // 822 obf: bootstrap._coi
                                field_3352: { method_2180: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 822 obf: bootstrap._coy
                                interfaceManager: { method_3090: (arg0: { level: unknown; x: unknown; field_1519: unknown }) => void };
                                // 822 obf: bootstrap._cnc
                                field_1592: { method_474: () => unknown; method_475: () => unknown };
                                // 822 obf: bootstrap._og
                                field_1654: {
                                    method_3040: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1737: () => unknown; method_1803: () => unknown; method_1804: () => unknown }
                                            | {
                                                  method_3091: () => unknown;
                                                  method_1737: () => unknown;
                                                  method_1803: () => unknown;
                                                  method_1804: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 822 obf: bootstrap._oe
                                field_1591: { method_474: () => unknown; method_475: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 822 obf: bootstrap.x
                                x: number;
                                // 822 obf: bootstrap.y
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
            arg1.field_3362.method_3088(
                arg5.x - (arg2 + var2 / 2),
                arg5.y - (arg3 + var3 / 2),
                (
                    this as {
                        // 822 obf: bootstrap._eaz
                        method_20: (
                            arg0: {
                                method_3083: () => unknown;
                                method_3084: () => unknown;
                                method_3085: (arg0: unknown) => void;
                                method_3086: () => { x: number; y: number; w: number; field_538: number };
                                method_3062: (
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
                                // 822 obf: bootstrap._coc
                                field_1653: typeof MainLogicManager;
                                // 822 obf: bootstrap._bwx
                                field_1612: typeof GameStateManager;
                                // 822 obf: bootstrap._bi
                                field_236: {
                                    method_786: () => void;
                                    field_844: {
                                        method_601: () => void;
                                        method_1206: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1278: number;
                                    field_1279: number;
                                    field_1280: number;
                                    field_1281: number;
                                    method_382: () => void;
                                    method_381: () => void;
                                    method_787: () => void;
                                };
                                // 822 obf: bootstrap._cla
                                sceneManager: { method_1810: () => { method_1818: () => boolean } };
                                // 822 obf: bootstrap._cov
                                field_3364: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1818: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_538: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 822 obf: bootstrap._clb
                                field_3406: {
                                    mainDraw: (
                                        arg0: { method_474: () => unknown; method_475: () => unknown },
                                        arg1: { method_474: () => unknown; method_475: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_538: number }
                                    ) => void;
                                };
                                // 822 obf: bootstrap._cnc
                                field_1592: { method_474: () => unknown; method_475: () => unknown };
                                // 822 obf: bootstrap._oe
                                field_1591: { method_474: () => unknown; method_475: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 822 obf: bootstrap._bv
                        method_21: () => boolean;

                        // 822 obf: bootstrap._hop
                        method_22: (
                            arg0: {
                                method_3087: (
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
                                // 822 obf: bootstrap._cng
                                field_3362: typeof MiniMenu;
                                // 822 obf: bootstrap._coc
                                field_1653: typeof MainLogicManager;
                                // 822 obf: bootstrap._cla
                                sceneManager: { method_1810: () => { method_1818: () => boolean } };
                                // 822 obf: bootstrap._cov
                                field_3364: {
                                    method_3089: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1519: unknown };
                                };

                                // 822 obf: bootstrap._cke
                                method_1809: () => { method_1855: () => number };
                                // 822 obf: bootstrap._coi
                                field_3352: { method_2180: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 822 obf: bootstrap._coy
                                interfaceManager: { method_3090: (arg0: { level: unknown; x: unknown; field_1519: unknown }) => void };
                                // 822 obf: bootstrap._cnc
                                field_1592: { method_474: () => unknown; method_475: () => unknown };
                                // 822 obf: bootstrap._og
                                field_1654: {
                                    method_3040: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1737: () => unknown; method_1803: () => unknown; method_1804: () => unknown }
                                            | {
                                                  method_3091: () => unknown;
                                                  method_1737: () => unknown;
                                                  method_1803: () => unknown;
                                                  method_1804: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 822 obf: bootstrap._oe
                                field_1591: { method_474: () => unknown; method_475: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 822 obf: bootstrap.x
                                x: number;
                                // 822 obf: bootstrap.y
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
                        // 822 obf: bootstrap._eaz
                        method_20: (
                            arg0: {
                                method_3083: () => unknown;
                                method_3084: () => unknown;
                                method_3085: (arg0: unknown) => void;
                                method_3086: () => { x: number; y: number; w: number; field_538: number };
                                method_3062: (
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
                                // 822 obf: bootstrap._coc
                                field_1653: typeof MainLogicManager;
                                // 822 obf: bootstrap._bwx
                                field_1612: typeof GameStateManager;
                                // 822 obf: bootstrap._bi
                                field_236: {
                                    method_786: () => void;
                                    field_844: {
                                        method_601: () => void;
                                        method_1206: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1278: number;
                                    field_1279: number;
                                    field_1280: number;
                                    field_1281: number;
                                    method_382: () => void;
                                    method_381: () => void;
                                    method_787: () => void;
                                };
                                // 822 obf: bootstrap._cla
                                sceneManager: { method_1810: () => { method_1818: () => boolean } };
                                // 822 obf: bootstrap._cov
                                field_3364: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1818: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_538: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 822 obf: bootstrap._clb
                                field_3406: {
                                    mainDraw: (
                                        arg0: { method_474: () => unknown; method_475: () => unknown },
                                        arg1: { method_474: () => unknown; method_475: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_538: number }
                                    ) => void;
                                };
                                // 822 obf: bootstrap._cnc
                                field_1592: { method_474: () => unknown; method_475: () => unknown };
                                // 822 obf: bootstrap._oe
                                field_1591: { method_474: () => unknown; method_475: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 822 obf: bootstrap._bv
                        method_21: () => boolean;

                        // 822 obf: bootstrap._hop
                        method_22: (
                            arg0: {
                                method_3087: (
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
                                // 822 obf: bootstrap._cng
                                field_3362: typeof MiniMenu;
                                // 822 obf: bootstrap._coc
                                field_1653: typeof MainLogicManager;
                                // 822 obf: bootstrap._cla
                                sceneManager: { method_1810: () => { method_1818: () => boolean } };
                                // 822 obf: bootstrap._cov
                                field_3364: {
                                    method_3089: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1519: unknown };
                                };

                                // 822 obf: bootstrap._cke
                                method_1809: () => { method_1855: () => number };
                                // 822 obf: bootstrap._coi
                                field_3352: { method_2180: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 822 obf: bootstrap._coy
                                interfaceManager: { method_3090: (arg0: { level: unknown; x: unknown; field_1519: unknown }) => void };
                                // 822 obf: bootstrap._cnc
                                field_1592: { method_474: () => unknown; method_475: () => unknown };
                                // 822 obf: bootstrap._og
                                field_1654: {
                                    method_3040: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1737: () => unknown; method_1803: () => unknown; method_1804: () => unknown }
                                            | {
                                                  method_3091: () => unknown;
                                                  method_1737: () => unknown;
                                                  method_1803: () => unknown;
                                                  method_1804: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 822 obf: bootstrap._oe
                                field_1591: { method_474: () => unknown; method_475: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 822 obf: bootstrap.x
                                x: number;
                                // 822 obf: bootstrap.y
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
                    // 822 obf: bootstrap._eaz
                    method_20: (
                        arg0: {
                            method_3083: () => unknown;
                            method_3084: () => unknown;
                            method_3085: (arg0: unknown) => void;
                            method_3086: () => { x: number; y: number; w: number; field_538: number };
                            method_3062: (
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
                            // 822 obf: bootstrap._coc
                            field_1653: typeof MainLogicManager;
                            // 822 obf: bootstrap._bwx
                            field_1612: typeof GameStateManager;
                            // 822 obf: bootstrap._bi
                            field_236: {
                                method_786: () => void;
                                field_844: {
                                    method_601: () => void;
                                    method_1206: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1278: number;
                                field_1279: number;
                                field_1280: number;
                                field_1281: number;
                                method_382: () => void;
                                method_381: () => void;
                                method_787: () => void;
                            };
                            // 822 obf: bootstrap._cla
                            sceneManager: { method_1810: () => { method_1818: () => boolean } };
                            // 822 obf: bootstrap._cov
                            field_3364: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1818: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_538: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 822 obf: bootstrap._clb
                            field_3406: {
                                mainDraw: (
                                    arg0: { method_474: () => unknown; method_475: () => unknown },
                                    arg1: { method_474: () => unknown; method_475: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_538: number }
                                ) => void;
                            };
                            // 822 obf: bootstrap._cnc
                            field_1592: { method_474: () => unknown; method_475: () => unknown };
                            // 822 obf: bootstrap._oe
                            field_1591: { method_474: () => unknown; method_475: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 822 obf: bootstrap._bv
                    method_21: () => boolean;

                    // 822 obf: bootstrap._hop
                    method_22: (
                        arg0: {
                            method_3087: (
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
                            // 822 obf: bootstrap._cng
                            field_3362: typeof MiniMenu;
                            // 822 obf: bootstrap._coc
                            field_1653: typeof MainLogicManager;
                            // 822 obf: bootstrap._cla
                            sceneManager: { method_1810: () => { method_1818: () => boolean } };
                            // 822 obf: bootstrap._cov
                            field_3364: {
                                method_3089: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_1519: unknown };
                            };

                            // 822 obf: bootstrap._cke
                            method_1809: () => { method_1855: () => number };
                            // 822 obf: bootstrap._coi
                            field_3352: { method_2180: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 822 obf: bootstrap._coy
                            interfaceManager: { method_3090: (arg0: { level: unknown; x: unknown; field_1519: unknown }) => void };
                            // 822 obf: bootstrap._cnc
                            field_1592: { method_474: () => unknown; method_475: () => unknown };
                            // 822 obf: bootstrap._og
                            field_1654: {
                                method_3040: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_1737: () => unknown; method_1803: () => unknown; method_1804: () => unknown }
                                        | {
                                              method_3091: () => unknown;
                                              method_1737: () => unknown;
                                              method_1803: () => unknown;
                                              method_1804: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 822 obf: bootstrap._oe
                            field_1591: { method_474: () => unknown; method_475: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 822 obf: bootstrap.x
                            x: number;
                            // 822 obf: bootstrap.y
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
                } & { method_2789: () => number }
            ).method_2789() === ComponentClientCode.field_3105
        ) {
            const var4 = arg1.sceneManager.method_1810();
            if (var4 !== null && var4.method_1818()) {
                const var5 = arg1.field_3364.method_3089(arg5.x - arg2, arg5.y - arg3, 0);
                if (arg1.method_1809().method_1855() > 0 && Keyboard.method_804()) {
                    if (var5 !== undefined) {
                        arg1.field_3352.method_2180(var5.level, var5.x, var5.field_1519);
                    }
                } else {
                    arg1.interfaceManager.method_3090(var5);
                }
            }
        }
        for (let var6 = arg1.field_1592.method_474(); var6 !== undefined; var6 = arg1.field_1592.method_475()) {
            arg1.field_1654.method_3040(
                ClientTriggerType.field_3343,
                -1,
                -1,
                var6 as
                    | { method_1737: () => unknown; method_1803: () => unknown; method_1804: () => unknown }
                    | { method_3091: () => unknown; method_1737: () => unknown; method_1803: () => unknown; method_1804: () => unknown },
                (var6 as typeof var6 & { method_1737: () => unknown }).method_1737()
            );
            if ((var6 as typeof var6 & { method_1803: () => unknown }).method_1803()) {
                const var7: {
                    // 822 obf: bootstrap._lds
                    getTopLevelComponents: () => unknown;
                } = (
                    var6 as typeof var6 & {
                        method_1804: () => InterfaceDefinition;
                    }
                ).method_1804();
                arg0.method_3087(var7, var7.getTopLevelComponents(), arg7, arg8, arg9, arg10, arg11, arg12, arg5);
            }
        }
        for (let var8 = arg1.field_1591.method_474(); var8 !== undefined; var8 = arg1.field_1591.method_475()) {
            arg1.field_1654.method_3040(
                ClientTriggerType.field_3342,
                (var8 as typeof var8 & { method_3091: () => unknown }).method_3091(),
                -1,
                var8 as
                    | { method_1737: () => unknown; method_1803: () => unknown; method_1804: () => unknown }
                    | { method_3091: () => unknown; method_1737: () => unknown; method_1803: () => unknown; method_1804: () => unknown },
                (var8 as typeof var8 & { method_1737: () => unknown }).method_1737()
            );
            if ((var8 as typeof var8 & { method_1803: () => unknown }).method_1803()) {
                const var9: {
                    // 822 obf: bootstrap._lds
                    getTopLevelComponents: () => unknown;
                } = (
                    var8 as typeof var8 & {
                        method_1804: () => InterfaceDefinition;
                    }
                ).method_1804();
                arg0.method_3087(var9, var9.getTopLevelComponents(), arg7, arg8, arg9, arg10, arg11, arg12, arg5);
            }
        }
    };
};
