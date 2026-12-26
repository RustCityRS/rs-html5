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

// 831 obf: bootstrap.bss.a
// 831 obf: bootstrap.bss
export const ClientComponentScene = function method_4972(arg0: {
    // 831 obf: bootstrap._ebc
    method_2307: (
        arg0: {
            method_3636: () => unknown;
            method_3637: () => unknown;
            method_3638: (arg0: unknown) => void;
            method_2807: () => { x: number; y: number; w: number; field_1253: number };
            method_3282: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number, arg5: number, arg6: number) => void;
        },
        arg1: {
            // 831 obf: bootstrap._coy
            field_2255: typeof MainLogicManager;
            // 831 obf: bootstrap._bxs
            field_2119: typeof GameStateManager;
            // 831 obf: bootstrap._bh
            field_936: {
                method_1112: () => void;
                field_1543: {
                    method_844: () => void;
                    method_1063: (arg0: number, arg1: number, arg2: unknown, arg3: unknown, arg4: number, arg5: boolean) => void;
                };
                field_1536: number;
                field_1537: number;
                field_1538: number;
                field_1539: number;
                method_479: () => void;
                method_478: () => void;
                method_1114: () => void;
            };
            // 831 obf: bootstrap._clu
            sceneManager: { method_1811: () => { method_1819: () => boolean } };
            // 831 obf: bootstrap._cpo
            field_4054: {
                mainDraw: (
                    arg0: unknown,
                    arg1: { method_1819: () => boolean },
                    arg2: { x: number; y: number; w: number; field_1253: number },
                    arg3: number,
                    arg4: number
                ) => void;
            };
            // 831 obf: bootstrap._clw
            field_4055: {
                mainDraw: (
                    arg0: { getFirst: () => unknown; getNext: () => unknown },
                    arg1: { getFirst: () => unknown; getNext: () => unknown },
                    arg2: { x: number; y: number; w: number; field_1253: number }
                ) => void;
            };
            // 831 obf: bootstrap._cnv
            field_2178: { getFirst: () => unknown; getNext: () => unknown };
            // 831 obf: bootstrap._om
            field_2177: { getFirst: () => unknown; getNext: () => unknown };
        },
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: unknown
    ) => undefined;

    // 831 obf: bootstrap._bx
    method_2308: () => boolean;

    // 831 obf: bootstrap._hqm
    method_2309: (
        arg0: {
            method_3639: (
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
            // 831 obf: bootstrap._cnx
            field_3685: typeof MiniMenu;
            // 831 obf: bootstrap._coy
            field_2255: typeof MainLogicManager;
            // 831 obf: bootstrap._clu
            sceneManager: { method_1811: () => { method_1819: () => boolean } };
            // 831 obf: bootstrap._cpo
            field_4054: { method_2458: (arg0: number, arg1: number, arg2: number) => { level: unknown; x: unknown; field_1989: unknown } };

            // 831 obf: bootstrap._clb
            method_1810: () => { method_1870: () => number };
            // 831 obf: bootstrap._cpe
            field_4056: { method_3641: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
            // 831 obf: bootstrap._cpq
            interfaceManager: { method_3642: (arg0: { level: unknown; x: unknown; field_1989: unknown }) => void };
            // 831 obf: bootstrap._cnv
            field_2178: { getFirst: () => unknown; getNext: () => unknown };
            // 831 obf: bootstrap._on
            field_2256: {
                method_3350: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: { method_1734: () => unknown; method_1804: () => unknown; method_1805: () => unknown } | NPCEntity,
                    arg4: unknown
                ) => void;
            };
            // 831 obf: bootstrap._om
            field_2177: { getFirst: () => unknown; getNext: () => unknown };
        },
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5: {
            // 831 obf: bootstrap.x
            x: number;
            // 831 obf: bootstrap.y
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
    arg0.method_2307 = function method_4973(arg0, arg1, arg2: number, arg3: number, arg4: unknown, arg5: unknown) {
        if (!arg0.method_3636()) {
            arg1.field_2255.load(arg0.method_3637(), arg1.field_2119.method_1607());
            return;
        }
        arg0.method_3638(this);
        const var1 = arg0.method_2807();
        arg1.field_936.method_1112();
        arg1.field_936.field_1543.method_844();
        const var2 = arg1.field_2255.method_2740().method_3025();
        let var3 =
            (
                this as {
                    // 831 obf: bootstrap._ebc
                    method_2307: (
                        arg0: {
                            method_3636: () => unknown;
                            method_3637: () => unknown;
                            method_3638: (arg0: unknown) => void;
                            method_2807: () => { x: number; y: number; w: number; field_1253: number };
                            method_3282: (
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
                            // 831 obf: bootstrap._coy
                            field_2255: typeof MainLogicManager;
                            // 831 obf: bootstrap._bxs
                            field_2119: typeof GameStateManager;
                            // 831 obf: bootstrap._bh
                            field_936: {
                                method_1112: () => void;
                                field_1543: {
                                    method_844: () => void;
                                    method_1063: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1536: number;
                                field_1537: number;
                                field_1538: number;
                                field_1539: number;
                                method_479: () => void;
                                method_478: () => void;
                                method_1114: () => void;
                            };
                            // 831 obf: bootstrap._clu
                            sceneManager: { method_1811: () => { method_1819: () => boolean } };
                            // 831 obf: bootstrap._cpo
                            field_4054: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1819: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_1253: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 831 obf: bootstrap._clw
                            field_4055: {
                                mainDraw: (
                                    arg0: { getFirst: () => unknown; getNext: () => unknown },
                                    arg1: { getFirst: () => unknown; getNext: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_1253: number }
                                ) => void;
                            };
                            // 831 obf: bootstrap._cnv
                            field_2178: { getFirst: () => unknown; getNext: () => unknown };
                            // 831 obf: bootstrap._om
                            field_2177: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 831 obf: bootstrap._bx
                    method_2308: () => boolean;

                    // 831 obf: bootstrap._hqm
                    method_2309: (
                        arg0: {
                            method_3639: (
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
                            // 831 obf: bootstrap._cnx
                            field_3685: typeof MiniMenu;
                            // 831 obf: bootstrap._coy
                            field_2255: typeof MainLogicManager;
                            // 831 obf: bootstrap._clu
                            sceneManager: { method_1811: () => { method_1819: () => boolean } };
                            // 831 obf: bootstrap._cpo
                            field_4054: {
                                method_2458: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_1989: unknown };
                            };

                            // 831 obf: bootstrap._clb
                            method_1810: () => { method_1870: () => number };
                            // 831 obf: bootstrap._cpe
                            field_4056: { method_3641: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 831 obf: bootstrap._cpq
                            interfaceManager: { method_3642: (arg0: { level: unknown; x: unknown; field_1989: unknown }) => void };
                            // 831 obf: bootstrap._cnv
                            field_2178: { getFirst: () => unknown; getNext: () => unknown };
                            // 831 obf: bootstrap._on
                            field_2256: {
                                method_3350: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_1734: () => unknown; method_1804: () => unknown; method_1805: () => unknown }
                                        | {
                                              method_3643: () => unknown;
                                              method_1734: () => unknown;
                                              method_1804: () => unknown;
                                              method_1805: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 831 obf: bootstrap._om
                            field_2177: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 831 obf: bootstrap.x
                            x: number;
                            // 831 obf: bootstrap.y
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
                    // 831 obf: bootstrap._ebc
                    method_2307: (
                        arg0: {
                            method_3636: () => unknown;
                            method_3637: () => unknown;
                            method_3638: (arg0: unknown) => void;
                            method_2807: () => { x: number; y: number; w: number; field_1253: number };
                            method_3282: (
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
                            // 831 obf: bootstrap._coy
                            field_2255: typeof MainLogicManager;
                            // 831 obf: bootstrap._bxs
                            field_2119: typeof GameStateManager;
                            // 831 obf: bootstrap._bh
                            field_936: {
                                method_1112: () => void;
                                field_1543: {
                                    method_844: () => void;
                                    method_1063: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1536: number;
                                field_1537: number;
                                field_1538: number;
                                field_1539: number;
                                method_479: () => void;
                                method_478: () => void;
                                method_1114: () => void;
                            };
                            // 831 obf: bootstrap._clu
                            sceneManager: { method_1811: () => { method_1819: () => boolean } };
                            // 831 obf: bootstrap._cpo
                            field_4054: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1819: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_1253: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 831 obf: bootstrap._clw
                            field_4055: {
                                mainDraw: (
                                    arg0: { getFirst: () => unknown; getNext: () => unknown },
                                    arg1: { getFirst: () => unknown; getNext: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_1253: number }
                                ) => void;
                            };
                            // 831 obf: bootstrap._cnv
                            field_2178: { getFirst: () => unknown; getNext: () => unknown };
                            // 831 obf: bootstrap._om
                            field_2177: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 831 obf: bootstrap._bx
                    method_2308: () => boolean;

                    // 831 obf: bootstrap._hqm
                    method_2309: (
                        arg0: {
                            method_3639: (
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
                            // 831 obf: bootstrap._cnx
                            field_3685: typeof MiniMenu;
                            // 831 obf: bootstrap._coy
                            field_2255: typeof MainLogicManager;
                            // 831 obf: bootstrap._clu
                            sceneManager: { method_1811: () => { method_1819: () => boolean } };
                            // 831 obf: bootstrap._cpo
                            field_4054: {
                                method_2458: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_1989: unknown };
                            };

                            // 831 obf: bootstrap._clb
                            method_1810: () => { method_1870: () => number };
                            // 831 obf: bootstrap._cpe
                            field_4056: { method_3641: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 831 obf: bootstrap._cpq
                            interfaceManager: { method_3642: (arg0: { level: unknown; x: unknown; field_1989: unknown }) => void };
                            // 831 obf: bootstrap._cnv
                            field_2178: { getFirst: () => unknown; getNext: () => unknown };
                            // 831 obf: bootstrap._on
                            field_2256: {
                                method_3350: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_1734: () => unknown; method_1804: () => unknown; method_1805: () => unknown }
                                        | {
                                              method_3643: () => unknown;
                                              method_1734: () => unknown;
                                              method_1804: () => unknown;
                                              method_1805: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 831 obf: bootstrap._om
                            field_2177: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 831 obf: bootstrap.x
                            x: number;
                            // 831 obf: bootstrap.y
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
        const var5 = arg1.sceneManager.method_1811();
        if (var5 !== null && var5.method_1819()) {
            var3 = 0;
            var4 = 0;
        }
        var1.x = arg2 + var3 / 2;
        var1.y = arg3 + var4 / 2;
        var1.w =
            (
                this as {
                    // 831 obf: bootstrap._ebc
                    method_2307: (
                        arg0: {
                            method_3636: () => unknown;
                            method_3637: () => unknown;
                            method_3638: (arg0: unknown) => void;
                            method_2807: () => { x: number; y: number; w: number; field_1253: number };
                            method_3282: (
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
                            // 831 obf: bootstrap._coy
                            field_2255: typeof MainLogicManager;
                            // 831 obf: bootstrap._bxs
                            field_2119: typeof GameStateManager;
                            // 831 obf: bootstrap._bh
                            field_936: {
                                method_1112: () => void;
                                field_1543: {
                                    method_844: () => void;
                                    method_1063: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1536: number;
                                field_1537: number;
                                field_1538: number;
                                field_1539: number;
                                method_479: () => void;
                                method_478: () => void;
                                method_1114: () => void;
                            };
                            // 831 obf: bootstrap._clu
                            sceneManager: { method_1811: () => { method_1819: () => boolean } };
                            // 831 obf: bootstrap._cpo
                            field_4054: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1819: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_1253: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 831 obf: bootstrap._clw
                            field_4055: {
                                mainDraw: (
                                    arg0: { getFirst: () => unknown; getNext: () => unknown },
                                    arg1: { getFirst: () => unknown; getNext: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_1253: number }
                                ) => void;
                            };
                            // 831 obf: bootstrap._cnv
                            field_2178: { getFirst: () => unknown; getNext: () => unknown };
                            // 831 obf: bootstrap._om
                            field_2177: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 831 obf: bootstrap._bx
                    method_2308: () => boolean;

                    // 831 obf: bootstrap._hqm
                    method_2309: (
                        arg0: {
                            method_3639: (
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
                            // 831 obf: bootstrap._cnx
                            field_3685: typeof MiniMenu;
                            // 831 obf: bootstrap._coy
                            field_2255: typeof MainLogicManager;
                            // 831 obf: bootstrap._clu
                            sceneManager: { method_1811: () => { method_1819: () => boolean } };
                            // 831 obf: bootstrap._cpo
                            field_4054: {
                                method_2458: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_1989: unknown };
                            };

                            // 831 obf: bootstrap._clb
                            method_1810: () => { method_1870: () => number };
                            // 831 obf: bootstrap._cpe
                            field_4056: { method_3641: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 831 obf: bootstrap._cpq
                            interfaceManager: { method_3642: (arg0: { level: unknown; x: unknown; field_1989: unknown }) => void };
                            // 831 obf: bootstrap._cnv
                            field_2178: { getFirst: () => unknown; getNext: () => unknown };
                            // 831 obf: bootstrap._on
                            field_2256: {
                                method_3350: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_1734: () => unknown; method_1804: () => unknown; method_1805: () => unknown }
                                        | {
                                              method_3643: () => unknown;
                                              method_1734: () => unknown;
                                              method_1804: () => unknown;
                                              method_1805: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 831 obf: bootstrap._om
                            field_2177: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 831 obf: bootstrap.x
                            x: number;
                            // 831 obf: bootstrap.y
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
        var1.field_1253 =
            (
                this as {
                    // 831 obf: bootstrap._ebc
                    method_2307: (
                        arg0: {
                            method_3636: () => unknown;
                            method_3637: () => unknown;
                            method_3638: (arg0: unknown) => void;
                            method_2807: () => { x: number; y: number; w: number; field_1253: number };
                            method_3282: (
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
                            // 831 obf: bootstrap._coy
                            field_2255: typeof MainLogicManager;
                            // 831 obf: bootstrap._bxs
                            field_2119: typeof GameStateManager;
                            // 831 obf: bootstrap._bh
                            field_936: {
                                method_1112: () => void;
                                field_1543: {
                                    method_844: () => void;
                                    method_1063: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1536: number;
                                field_1537: number;
                                field_1538: number;
                                field_1539: number;
                                method_479: () => void;
                                method_478: () => void;
                                method_1114: () => void;
                            };
                            // 831 obf: bootstrap._clu
                            sceneManager: { method_1811: () => { method_1819: () => boolean } };
                            // 831 obf: bootstrap._cpo
                            field_4054: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1819: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_1253: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 831 obf: bootstrap._clw
                            field_4055: {
                                mainDraw: (
                                    arg0: { getFirst: () => unknown; getNext: () => unknown },
                                    arg1: { getFirst: () => unknown; getNext: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_1253: number }
                                ) => void;
                            };
                            // 831 obf: bootstrap._cnv
                            field_2178: { getFirst: () => unknown; getNext: () => unknown };
                            // 831 obf: bootstrap._om
                            field_2177: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 831 obf: bootstrap._bx
                    method_2308: () => boolean;

                    // 831 obf: bootstrap._hqm
                    method_2309: (
                        arg0: {
                            method_3639: (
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
                            // 831 obf: bootstrap._cnx
                            field_3685: typeof MiniMenu;
                            // 831 obf: bootstrap._coy
                            field_2255: typeof MainLogicManager;
                            // 831 obf: bootstrap._clu
                            sceneManager: { method_1811: () => { method_1819: () => boolean } };
                            // 831 obf: bootstrap._cpo
                            field_4054: {
                                method_2458: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_1989: unknown };
                            };

                            // 831 obf: bootstrap._clb
                            method_1810: () => { method_1870: () => number };
                            // 831 obf: bootstrap._cpe
                            field_4056: { method_3641: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 831 obf: bootstrap._cpq
                            interfaceManager: { method_3642: (arg0: { level: unknown; x: unknown; field_1989: unknown }) => void };
                            // 831 obf: bootstrap._cnv
                            field_2178: { getFirst: () => unknown; getNext: () => unknown };
                            // 831 obf: bootstrap._on
                            field_2256: {
                                method_3350: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_1734: () => unknown; method_1804: () => unknown; method_1805: () => unknown }
                                        | {
                                              method_3643: () => unknown;
                                              method_1734: () => unknown;
                                              method_1804: () => unknown;
                                              method_1805: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 831 obf: bootstrap._om
                            field_2177: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 831 obf: bootstrap.x
                            x: number;
                            // 831 obf: bootstrap.y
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
            left: Math.max(0, arg1.field_936.field_1536 - var1.x),
            top: Math.max(0, arg1.field_936.field_1537 - var1.y),
            field_856: Math.max(0, var1.x + var1.w - arg1.field_936.field_1538),
            field_857: Math.max(0, var1.y + var1.field_1253 - arg1.field_936.field_1539)
        };
        arg1.field_936.method_479();
        arg1.field_2255.mainDraw(arg0.method_3637(), arg1.field_2119.method_1607(), var1, var6);
        arg1.field_936.method_478();
        arg1.field_936.field_1543.method_844();
        arg1.field_936.method_1114();
        (
            EffectManager.method_759 as ((arg0: null) => void) & typeof EffectManager.method_759 as ((arg0: unknown) => void) &
                (((arg0: null) => void) & typeof EffectManager.method_759)
        )(EffectManager.method_757());
        if (var5 !== null && var5.method_1819()) {
            arg1.field_4054.mainDraw(arg0.method_3637(), var5, var1, Mouse.method_109().x, Mouse.method_109().y);
        } else {
            arg1.field_4055.mainDraw(arg1.field_2178, arg1.field_2177, var1);
        }
        for (let var7 = arg1.field_2178.getFirst(); var7 !== undefined; var7 = arg1.field_2178.getNext()) {
            if ((var7 as typeof var7 & { method_1804: () => unknown }).method_1804()) {
                const var8: {
                    // 831 obf: bootstrap._lkb
                    getTopLevelComponents: () => unknown;
                } = (
                    var7 as typeof var7 & {
                        method_1805: () => InterfaceDefinition;
                    }
                ).method_1805();
                arg0.method_3282(var8.getTopLevelComponents(), arg4, arg5, var1.x, var1.y, var1.w, var1.field_1253);
            }
        }
        for (let var9 = arg1.field_2177.getFirst(); var9 !== undefined; var9 = arg1.field_2177.getNext()) {
            if ((var9 as typeof var9 & { method_1804: () => unknown }).method_1804()) {
                const var10: {
                    // 831 obf: bootstrap._lkb
                    getTopLevelComponents: () => unknown;
                } = (
                    var9 as typeof var9 & {
                        method_1805: () => InterfaceDefinition;
                    }
                ).method_1805();
                arg0.method_3282(var10.getTopLevelComponents(), arg4, arg5, var1.x, var1.y, var1.w, var1.field_1253);
            }
        }
        if (var3 > 0) {
            arg1.field_936.field_1543.method_1063(
                arg2,
                arg3,
                var3 / 2,
                (
                    this as {
                        // 831 obf: bootstrap._ebc
                        method_2307: (
                            arg0: {
                                method_3636: () => unknown;
                                method_3637: () => unknown;
                                method_3638: (arg0: unknown) => void;
                                method_2807: () => { x: number; y: number; w: number; field_1253: number };
                                method_3282: (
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
                                // 831 obf: bootstrap._coy
                                field_2255: typeof MainLogicManager;
                                // 831 obf: bootstrap._bxs
                                field_2119: typeof GameStateManager;
                                // 831 obf: bootstrap._bh
                                field_936: {
                                    method_1112: () => void;
                                    field_1543: {
                                        method_844: () => void;
                                        method_1063: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1536: number;
                                    field_1537: number;
                                    field_1538: number;
                                    field_1539: number;
                                    method_479: () => void;
                                    method_478: () => void;
                                    method_1114: () => void;
                                };
                                // 831 obf: bootstrap._clu
                                sceneManager: { method_1811: () => { method_1819: () => boolean } };
                                // 831 obf: bootstrap._cpo
                                field_4054: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1819: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_1253: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 831 obf: bootstrap._clw
                                field_4055: {
                                    mainDraw: (
                                        arg0: { getFirst: () => unknown; getNext: () => unknown },
                                        arg1: { getFirst: () => unknown; getNext: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_1253: number }
                                    ) => void;
                                };
                                // 831 obf: bootstrap._cnv
                                field_2178: { getFirst: () => unknown; getNext: () => unknown };
                                // 831 obf: bootstrap._om
                                field_2177: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 831 obf: bootstrap._bx
                        method_2308: () => boolean;

                        // 831 obf: bootstrap._hqm
                        method_2309: (
                            arg0: {
                                method_3639: (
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
                                // 831 obf: bootstrap._cnx
                                field_3685: typeof MiniMenu;
                                // 831 obf: bootstrap._coy
                                field_2255: typeof MainLogicManager;
                                // 831 obf: bootstrap._clu
                                sceneManager: { method_1811: () => { method_1819: () => boolean } };
                                // 831 obf: bootstrap._cpo
                                field_4054: {
                                    method_2458: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1989: unknown };
                                };

                                // 831 obf: bootstrap._clb
                                method_1810: () => { method_1870: () => number };
                                // 831 obf: bootstrap._cpe
                                field_4056: { method_3641: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 831 obf: bootstrap._cpq
                                interfaceManager: { method_3642: (arg0: { level: unknown; x: unknown; field_1989: unknown }) => void };
                                // 831 obf: bootstrap._cnv
                                field_2178: { getFirst: () => unknown; getNext: () => unknown };
                                // 831 obf: bootstrap._on
                                field_2256: {
                                    method_3350: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1734: () => unknown; method_1804: () => unknown; method_1805: () => unknown }
                                            | {
                                                  method_3643: () => unknown;
                                                  method_1734: () => unknown;
                                                  method_1804: () => unknown;
                                                  method_1805: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 831 obf: bootstrap._om
                                field_2177: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 831 obf: bootstrap.x
                                x: number;
                                // 831 obf: bootstrap.y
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
            arg1.field_936.field_1543.method_1063(
                arg2 +
                    (
                        this as {
                            // 831 obf: bootstrap._ebc
                            method_2307: (
                                arg0: {
                                    method_3636: () => unknown;
                                    method_3637: () => unknown;
                                    method_3638: (arg0: unknown) => void;
                                    method_2807: () => { x: number; y: number; w: number; field_1253: number };
                                    method_3282: (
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
                                    // 831 obf: bootstrap._coy
                                    field_2255: typeof MainLogicManager;
                                    // 831 obf: bootstrap._bxs
                                    field_2119: typeof GameStateManager;
                                    // 831 obf: bootstrap._bh
                                    field_936: {
                                        method_1112: () => void;
                                        field_1543: {
                                            method_844: () => void;
                                            method_1063: (
                                                arg0: number,
                                                arg1: number,
                                                arg2: unknown,
                                                arg3: unknown,
                                                arg4: number,
                                                arg5: boolean
                                            ) => void;
                                        };
                                        field_1536: number;
                                        field_1537: number;
                                        field_1538: number;
                                        field_1539: number;
                                        method_479: () => void;
                                        method_478: () => void;
                                        method_1114: () => void;
                                    };
                                    // 831 obf: bootstrap._clu
                                    sceneManager: { method_1811: () => { method_1819: () => boolean } };
                                    // 831 obf: bootstrap._cpo
                                    field_4054: {
                                        mainDraw: (
                                            arg0: unknown,
                                            arg1: { method_1819: () => boolean },
                                            arg2: { x: number; y: number; w: number; field_1253: number },
                                            arg3: number,
                                            arg4: number
                                        ) => void;
                                    };
                                    // 831 obf: bootstrap._clw
                                    field_4055: {
                                        mainDraw: (
                                            arg0: { getFirst: () => unknown; getNext: () => unknown },
                                            arg1: { getFirst: () => unknown; getNext: () => unknown },
                                            arg2: { x: number; y: number; w: number; field_1253: number }
                                        ) => void;
                                    };
                                    // 831 obf: bootstrap._cnv
                                    field_2178: { getFirst: () => unknown; getNext: () => unknown };
                                    // 831 obf: bootstrap._om
                                    field_2177: { getFirst: () => unknown; getNext: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: unknown,
                                arg5: unknown
                            ) => undefined;

                            // 831 obf: bootstrap._bx
                            method_2308: () => boolean;

                            // 831 obf: bootstrap._hqm
                            method_2309: (
                                arg0: {
                                    method_3639: (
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
                                    // 831 obf: bootstrap._cnx
                                    field_3685: typeof MiniMenu;
                                    // 831 obf: bootstrap._coy
                                    field_2255: typeof MainLogicManager;
                                    // 831 obf: bootstrap._clu
                                    sceneManager: { method_1811: () => { method_1819: () => boolean } };
                                    // 831 obf: bootstrap._cpo
                                    field_4054: {
                                        method_2458: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: number
                                        ) => { level: unknown; x: unknown; field_1989: unknown };
                                    };

                                    // 831 obf: bootstrap._clb
                                    method_1810: () => { method_1870: () => number };
                                    // 831 obf: bootstrap._cpe
                                    field_4056: { method_3641: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                    // 831 obf: bootstrap._cpq
                                    interfaceManager: { method_3642: (arg0: { level: unknown; x: unknown; field_1989: unknown }) => void };
                                    // 831 obf: bootstrap._cnv
                                    field_2178: { getFirst: () => unknown; getNext: () => unknown };
                                    // 831 obf: bootstrap._on
                                    field_2256: {
                                        method_3350: (
                                            arg0: unknown,
                                            arg1: unknown,
                                            arg2: number,
                                            arg3:
                                                | { method_1734: () => unknown; method_1804: () => unknown; method_1805: () => unknown }
                                                | {
                                                      method_3643: () => unknown;
                                                      method_1734: () => unknown;
                                                      method_1804: () => unknown;
                                                      method_1805: () => unknown;
                                                  },
                                            arg4: unknown
                                        ) => void;
                                    };
                                    // 831 obf: bootstrap._om
                                    field_2177: { getFirst: () => unknown; getNext: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: boolean,
                                arg5: {
                                    // 831 obf: bootstrap.x
                                    x: number;
                                    // 831 obf: bootstrap.y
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
                        // 831 obf: bootstrap._ebc
                        method_2307: (
                            arg0: {
                                method_3636: () => unknown;
                                method_3637: () => unknown;
                                method_3638: (arg0: unknown) => void;
                                method_2807: () => { x: number; y: number; w: number; field_1253: number };
                                method_3282: (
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
                                // 831 obf: bootstrap._coy
                                field_2255: typeof MainLogicManager;
                                // 831 obf: bootstrap._bxs
                                field_2119: typeof GameStateManager;
                                // 831 obf: bootstrap._bh
                                field_936: {
                                    method_1112: () => void;
                                    field_1543: {
                                        method_844: () => void;
                                        method_1063: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1536: number;
                                    field_1537: number;
                                    field_1538: number;
                                    field_1539: number;
                                    method_479: () => void;
                                    method_478: () => void;
                                    method_1114: () => void;
                                };
                                // 831 obf: bootstrap._clu
                                sceneManager: { method_1811: () => { method_1819: () => boolean } };
                                // 831 obf: bootstrap._cpo
                                field_4054: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1819: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_1253: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 831 obf: bootstrap._clw
                                field_4055: {
                                    mainDraw: (
                                        arg0: { getFirst: () => unknown; getNext: () => unknown },
                                        arg1: { getFirst: () => unknown; getNext: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_1253: number }
                                    ) => void;
                                };
                                // 831 obf: bootstrap._cnv
                                field_2178: { getFirst: () => unknown; getNext: () => unknown };
                                // 831 obf: bootstrap._om
                                field_2177: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 831 obf: bootstrap._bx
                        method_2308: () => boolean;

                        // 831 obf: bootstrap._hqm
                        method_2309: (
                            arg0: {
                                method_3639: (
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
                                // 831 obf: bootstrap._cnx
                                field_3685: typeof MiniMenu;
                                // 831 obf: bootstrap._coy
                                field_2255: typeof MainLogicManager;
                                // 831 obf: bootstrap._clu
                                sceneManager: { method_1811: () => { method_1819: () => boolean } };
                                // 831 obf: bootstrap._cpo
                                field_4054: {
                                    method_2458: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1989: unknown };
                                };

                                // 831 obf: bootstrap._clb
                                method_1810: () => { method_1870: () => number };
                                // 831 obf: bootstrap._cpe
                                field_4056: { method_3641: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 831 obf: bootstrap._cpq
                                interfaceManager: { method_3642: (arg0: { level: unknown; x: unknown; field_1989: unknown }) => void };
                                // 831 obf: bootstrap._cnv
                                field_2178: { getFirst: () => unknown; getNext: () => unknown };
                                // 831 obf: bootstrap._on
                                field_2256: {
                                    method_3350: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1734: () => unknown; method_1804: () => unknown; method_1805: () => unknown }
                                            | {
                                                  method_3643: () => unknown;
                                                  method_1734: () => unknown;
                                                  method_1804: () => unknown;
                                                  method_1805: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 831 obf: bootstrap._om
                                field_2177: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 831 obf: bootstrap.x
                                x: number;
                                // 831 obf: bootstrap.y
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
            arg1.field_936.field_1543.method_1063(
                arg2,
                arg3,
                (
                    this as {
                        // 831 obf: bootstrap._ebc
                        method_2307: (
                            arg0: {
                                method_3636: () => unknown;
                                method_3637: () => unknown;
                                method_3638: (arg0: unknown) => void;
                                method_2807: () => { x: number; y: number; w: number; field_1253: number };
                                method_3282: (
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
                                // 831 obf: bootstrap._coy
                                field_2255: typeof MainLogicManager;
                                // 831 obf: bootstrap._bxs
                                field_2119: typeof GameStateManager;
                                // 831 obf: bootstrap._bh
                                field_936: {
                                    method_1112: () => void;
                                    field_1543: {
                                        method_844: () => void;
                                        method_1063: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1536: number;
                                    field_1537: number;
                                    field_1538: number;
                                    field_1539: number;
                                    method_479: () => void;
                                    method_478: () => void;
                                    method_1114: () => void;
                                };
                                // 831 obf: bootstrap._clu
                                sceneManager: { method_1811: () => { method_1819: () => boolean } };
                                // 831 obf: bootstrap._cpo
                                field_4054: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1819: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_1253: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 831 obf: bootstrap._clw
                                field_4055: {
                                    mainDraw: (
                                        arg0: { getFirst: () => unknown; getNext: () => unknown },
                                        arg1: { getFirst: () => unknown; getNext: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_1253: number }
                                    ) => void;
                                };
                                // 831 obf: bootstrap._cnv
                                field_2178: { getFirst: () => unknown; getNext: () => unknown };
                                // 831 obf: bootstrap._om
                                field_2177: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 831 obf: bootstrap._bx
                        method_2308: () => boolean;

                        // 831 obf: bootstrap._hqm
                        method_2309: (
                            arg0: {
                                method_3639: (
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
                                // 831 obf: bootstrap._cnx
                                field_3685: typeof MiniMenu;
                                // 831 obf: bootstrap._coy
                                field_2255: typeof MainLogicManager;
                                // 831 obf: bootstrap._clu
                                sceneManager: { method_1811: () => { method_1819: () => boolean } };
                                // 831 obf: bootstrap._cpo
                                field_4054: {
                                    method_2458: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1989: unknown };
                                };

                                // 831 obf: bootstrap._clb
                                method_1810: () => { method_1870: () => number };
                                // 831 obf: bootstrap._cpe
                                field_4056: { method_3641: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 831 obf: bootstrap._cpq
                                interfaceManager: { method_3642: (arg0: { level: unknown; x: unknown; field_1989: unknown }) => void };
                                // 831 obf: bootstrap._cnv
                                field_2178: { getFirst: () => unknown; getNext: () => unknown };
                                // 831 obf: bootstrap._on
                                field_2256: {
                                    method_3350: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1734: () => unknown; method_1804: () => unknown; method_1805: () => unknown }
                                            | {
                                                  method_3643: () => unknown;
                                                  method_1734: () => unknown;
                                                  method_1804: () => unknown;
                                                  method_1805: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 831 obf: bootstrap._om
                                field_2177: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 831 obf: bootstrap.x
                                x: number;
                                // 831 obf: bootstrap.y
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
            arg1.field_936.field_1543.method_1063(
                arg2,
                arg3 +
                    (
                        this as {
                            // 831 obf: bootstrap._ebc
                            method_2307: (
                                arg0: {
                                    method_3636: () => unknown;
                                    method_3637: () => unknown;
                                    method_3638: (arg0: unknown) => void;
                                    method_2807: () => { x: number; y: number; w: number; field_1253: number };
                                    method_3282: (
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
                                    // 831 obf: bootstrap._coy
                                    field_2255: typeof MainLogicManager;
                                    // 831 obf: bootstrap._bxs
                                    field_2119: typeof GameStateManager;
                                    // 831 obf: bootstrap._bh
                                    field_936: {
                                        method_1112: () => void;
                                        field_1543: {
                                            method_844: () => void;
                                            method_1063: (
                                                arg0: number,
                                                arg1: number,
                                                arg2: unknown,
                                                arg3: unknown,
                                                arg4: number,
                                                arg5: boolean
                                            ) => void;
                                        };
                                        field_1536: number;
                                        field_1537: number;
                                        field_1538: number;
                                        field_1539: number;
                                        method_479: () => void;
                                        method_478: () => void;
                                        method_1114: () => void;
                                    };
                                    // 831 obf: bootstrap._clu
                                    sceneManager: { method_1811: () => { method_1819: () => boolean } };
                                    // 831 obf: bootstrap._cpo
                                    field_4054: {
                                        mainDraw: (
                                            arg0: unknown,
                                            arg1: { method_1819: () => boolean },
                                            arg2: { x: number; y: number; w: number; field_1253: number },
                                            arg3: number,
                                            arg4: number
                                        ) => void;
                                    };
                                    // 831 obf: bootstrap._clw
                                    field_4055: {
                                        mainDraw: (
                                            arg0: { getFirst: () => unknown; getNext: () => unknown },
                                            arg1: { getFirst: () => unknown; getNext: () => unknown },
                                            arg2: { x: number; y: number; w: number; field_1253: number }
                                        ) => void;
                                    };
                                    // 831 obf: bootstrap._cnv
                                    field_2178: { getFirst: () => unknown; getNext: () => unknown };
                                    // 831 obf: bootstrap._om
                                    field_2177: { getFirst: () => unknown; getNext: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: unknown,
                                arg5: unknown
                            ) => undefined;

                            // 831 obf: bootstrap._bx
                            method_2308: () => boolean;

                            // 831 obf: bootstrap._hqm
                            method_2309: (
                                arg0: {
                                    method_3639: (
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
                                    // 831 obf: bootstrap._cnx
                                    field_3685: typeof MiniMenu;
                                    // 831 obf: bootstrap._coy
                                    field_2255: typeof MainLogicManager;
                                    // 831 obf: bootstrap._clu
                                    sceneManager: { method_1811: () => { method_1819: () => boolean } };
                                    // 831 obf: bootstrap._cpo
                                    field_4054: {
                                        method_2458: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: number
                                        ) => { level: unknown; x: unknown; field_1989: unknown };
                                    };

                                    // 831 obf: bootstrap._clb
                                    method_1810: () => { method_1870: () => number };
                                    // 831 obf: bootstrap._cpe
                                    field_4056: { method_3641: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                    // 831 obf: bootstrap._cpq
                                    interfaceManager: { method_3642: (arg0: { level: unknown; x: unknown; field_1989: unknown }) => void };
                                    // 831 obf: bootstrap._cnv
                                    field_2178: { getFirst: () => unknown; getNext: () => unknown };
                                    // 831 obf: bootstrap._on
                                    field_2256: {
                                        method_3350: (
                                            arg0: unknown,
                                            arg1: unknown,
                                            arg2: number,
                                            arg3:
                                                | { method_1734: () => unknown; method_1804: () => unknown; method_1805: () => unknown }
                                                | {
                                                      method_3643: () => unknown;
                                                      method_1734: () => unknown;
                                                      method_1804: () => unknown;
                                                      method_1805: () => unknown;
                                                  },
                                            arg4: unknown
                                        ) => void;
                                    };
                                    // 831 obf: bootstrap._om
                                    field_2177: { getFirst: () => unknown; getNext: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: boolean,
                                arg5: {
                                    // 831 obf: bootstrap.x
                                    x: number;
                                    // 831 obf: bootstrap.y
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
                        // 831 obf: bootstrap._ebc
                        method_2307: (
                            arg0: {
                                method_3636: () => unknown;
                                method_3637: () => unknown;
                                method_3638: (arg0: unknown) => void;
                                method_2807: () => { x: number; y: number; w: number; field_1253: number };
                                method_3282: (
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
                                // 831 obf: bootstrap._coy
                                field_2255: typeof MainLogicManager;
                                // 831 obf: bootstrap._bxs
                                field_2119: typeof GameStateManager;
                                // 831 obf: bootstrap._bh
                                field_936: {
                                    method_1112: () => void;
                                    field_1543: {
                                        method_844: () => void;
                                        method_1063: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1536: number;
                                    field_1537: number;
                                    field_1538: number;
                                    field_1539: number;
                                    method_479: () => void;
                                    method_478: () => void;
                                    method_1114: () => void;
                                };
                                // 831 obf: bootstrap._clu
                                sceneManager: { method_1811: () => { method_1819: () => boolean } };
                                // 831 obf: bootstrap._cpo
                                field_4054: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1819: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_1253: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 831 obf: bootstrap._clw
                                field_4055: {
                                    mainDraw: (
                                        arg0: { getFirst: () => unknown; getNext: () => unknown },
                                        arg1: { getFirst: () => unknown; getNext: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_1253: number }
                                    ) => void;
                                };
                                // 831 obf: bootstrap._cnv
                                field_2178: { getFirst: () => unknown; getNext: () => unknown };
                                // 831 obf: bootstrap._om
                                field_2177: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 831 obf: bootstrap._bx
                        method_2308: () => boolean;

                        // 831 obf: bootstrap._hqm
                        method_2309: (
                            arg0: {
                                method_3639: (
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
                                // 831 obf: bootstrap._cnx
                                field_3685: typeof MiniMenu;
                                // 831 obf: bootstrap._coy
                                field_2255: typeof MainLogicManager;
                                // 831 obf: bootstrap._clu
                                sceneManager: { method_1811: () => { method_1819: () => boolean } };
                                // 831 obf: bootstrap._cpo
                                field_4054: {
                                    method_2458: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1989: unknown };
                                };

                                // 831 obf: bootstrap._clb
                                method_1810: () => { method_1870: () => number };
                                // 831 obf: bootstrap._cpe
                                field_4056: { method_3641: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 831 obf: bootstrap._cpq
                                interfaceManager: { method_3642: (arg0: { level: unknown; x: unknown; field_1989: unknown }) => void };
                                // 831 obf: bootstrap._cnv
                                field_2178: { getFirst: () => unknown; getNext: () => unknown };
                                // 831 obf: bootstrap._on
                                field_2256: {
                                    method_3350: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1734: () => unknown; method_1804: () => unknown; method_1805: () => unknown }
                                            | {
                                                  method_3643: () => unknown;
                                                  method_1734: () => unknown;
                                                  method_1804: () => unknown;
                                                  method_1805: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 831 obf: bootstrap._om
                                field_2177: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 831 obf: bootstrap.x
                                x: number;
                                // 831 obf: bootstrap.y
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

    arg0.method_2308 = (): boolean => true;

    arg0.method_2309 = function method_4974(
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
        if (arg4 && !arg1.field_3685.isOpen()) {
            const var1 = arg1.field_2255.method_2740().method_3025();
            let var2 =
                (
                    this as {
                        // 831 obf: bootstrap._ebc
                        method_2307: (
                            arg0: {
                                method_3636: () => unknown;
                                method_3637: () => unknown;
                                method_3638: (arg0: unknown) => void;
                                method_2807: () => { x: number; y: number; w: number; field_1253: number };
                                method_3282: (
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
                                // 831 obf: bootstrap._coy
                                field_2255: typeof MainLogicManager;
                                // 831 obf: bootstrap._bxs
                                field_2119: typeof GameStateManager;
                                // 831 obf: bootstrap._bh
                                field_936: {
                                    method_1112: () => void;
                                    field_1543: {
                                        method_844: () => void;
                                        method_1063: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1536: number;
                                    field_1537: number;
                                    field_1538: number;
                                    field_1539: number;
                                    method_479: () => void;
                                    method_478: () => void;
                                    method_1114: () => void;
                                };
                                // 831 obf: bootstrap._clu
                                sceneManager: { method_1811: () => { method_1819: () => boolean } };
                                // 831 obf: bootstrap._cpo
                                field_4054: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1819: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_1253: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 831 obf: bootstrap._clw
                                field_4055: {
                                    mainDraw: (
                                        arg0: { getFirst: () => unknown; getNext: () => unknown },
                                        arg1: { getFirst: () => unknown; getNext: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_1253: number }
                                    ) => void;
                                };
                                // 831 obf: bootstrap._cnv
                                field_2178: { getFirst: () => unknown; getNext: () => unknown };
                                // 831 obf: bootstrap._om
                                field_2177: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 831 obf: bootstrap._bx
                        method_2308: () => boolean;

                        // 831 obf: bootstrap._hqm
                        method_2309: (
                            arg0: {
                                method_3639: (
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
                                // 831 obf: bootstrap._cnx
                                field_3685: typeof MiniMenu;
                                // 831 obf: bootstrap._coy
                                field_2255: typeof MainLogicManager;
                                // 831 obf: bootstrap._clu
                                sceneManager: { method_1811: () => { method_1819: () => boolean } };
                                // 831 obf: bootstrap._cpo
                                field_4054: {
                                    method_2458: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1989: unknown };
                                };

                                // 831 obf: bootstrap._clb
                                method_1810: () => { method_1870: () => number };
                                // 831 obf: bootstrap._cpe
                                field_4056: { method_3641: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 831 obf: bootstrap._cpq
                                interfaceManager: { method_3642: (arg0: { level: unknown; x: unknown; field_1989: unknown }) => void };
                                // 831 obf: bootstrap._cnv
                                field_2178: { getFirst: () => unknown; getNext: () => unknown };
                                // 831 obf: bootstrap._on
                                field_2256: {
                                    method_3350: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1734: () => unknown; method_1804: () => unknown; method_1805: () => unknown }
                                            | {
                                                  method_3643: () => unknown;
                                                  method_1734: () => unknown;
                                                  method_1804: () => unknown;
                                                  method_1805: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 831 obf: bootstrap._om
                                field_2177: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 831 obf: bootstrap.x
                                x: number;
                                // 831 obf: bootstrap.y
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
                        // 831 obf: bootstrap._ebc
                        method_2307: (
                            arg0: {
                                method_3636: () => unknown;
                                method_3637: () => unknown;
                                method_3638: (arg0: unknown) => void;
                                method_2807: () => { x: number; y: number; w: number; field_1253: number };
                                method_3282: (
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
                                // 831 obf: bootstrap._coy
                                field_2255: typeof MainLogicManager;
                                // 831 obf: bootstrap._bxs
                                field_2119: typeof GameStateManager;
                                // 831 obf: bootstrap._bh
                                field_936: {
                                    method_1112: () => void;
                                    field_1543: {
                                        method_844: () => void;
                                        method_1063: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1536: number;
                                    field_1537: number;
                                    field_1538: number;
                                    field_1539: number;
                                    method_479: () => void;
                                    method_478: () => void;
                                    method_1114: () => void;
                                };
                                // 831 obf: bootstrap._clu
                                sceneManager: { method_1811: () => { method_1819: () => boolean } };
                                // 831 obf: bootstrap._cpo
                                field_4054: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1819: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_1253: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 831 obf: bootstrap._clw
                                field_4055: {
                                    mainDraw: (
                                        arg0: { getFirst: () => unknown; getNext: () => unknown },
                                        arg1: { getFirst: () => unknown; getNext: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_1253: number }
                                    ) => void;
                                };
                                // 831 obf: bootstrap._cnv
                                field_2178: { getFirst: () => unknown; getNext: () => unknown };
                                // 831 obf: bootstrap._om
                                field_2177: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 831 obf: bootstrap._bx
                        method_2308: () => boolean;

                        // 831 obf: bootstrap._hqm
                        method_2309: (
                            arg0: {
                                method_3639: (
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
                                // 831 obf: bootstrap._cnx
                                field_3685: typeof MiniMenu;
                                // 831 obf: bootstrap._coy
                                field_2255: typeof MainLogicManager;
                                // 831 obf: bootstrap._clu
                                sceneManager: { method_1811: () => { method_1819: () => boolean } };
                                // 831 obf: bootstrap._cpo
                                field_4054: {
                                    method_2458: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1989: unknown };
                                };

                                // 831 obf: bootstrap._clb
                                method_1810: () => { method_1870: () => number };
                                // 831 obf: bootstrap._cpe
                                field_4056: { method_3641: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 831 obf: bootstrap._cpq
                                interfaceManager: { method_3642: (arg0: { level: unknown; x: unknown; field_1989: unknown }) => void };
                                // 831 obf: bootstrap._cnv
                                field_2178: { getFirst: () => unknown; getNext: () => unknown };
                                // 831 obf: bootstrap._on
                                field_2256: {
                                    method_3350: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1734: () => unknown; method_1804: () => unknown; method_1805: () => unknown }
                                            | {
                                                  method_3643: () => unknown;
                                                  method_1734: () => unknown;
                                                  method_1804: () => unknown;
                                                  method_1805: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 831 obf: bootstrap._om
                                field_2177: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 831 obf: bootstrap.x
                                x: number;
                                // 831 obf: bootstrap.y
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
            arg1.field_3685.method_3640(
                arg5.x - (arg2 + var2 / 2),
                arg5.y - (arg3 + var3 / 2),
                (
                    this as {
                        // 831 obf: bootstrap._ebc
                        method_2307: (
                            arg0: {
                                method_3636: () => unknown;
                                method_3637: () => unknown;
                                method_3638: (arg0: unknown) => void;
                                method_2807: () => { x: number; y: number; w: number; field_1253: number };
                                method_3282: (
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
                                // 831 obf: bootstrap._coy
                                field_2255: typeof MainLogicManager;
                                // 831 obf: bootstrap._bxs
                                field_2119: typeof GameStateManager;
                                // 831 obf: bootstrap._bh
                                field_936: {
                                    method_1112: () => void;
                                    field_1543: {
                                        method_844: () => void;
                                        method_1063: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1536: number;
                                    field_1537: number;
                                    field_1538: number;
                                    field_1539: number;
                                    method_479: () => void;
                                    method_478: () => void;
                                    method_1114: () => void;
                                };
                                // 831 obf: bootstrap._clu
                                sceneManager: { method_1811: () => { method_1819: () => boolean } };
                                // 831 obf: bootstrap._cpo
                                field_4054: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1819: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_1253: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 831 obf: bootstrap._clw
                                field_4055: {
                                    mainDraw: (
                                        arg0: { getFirst: () => unknown; getNext: () => unknown },
                                        arg1: { getFirst: () => unknown; getNext: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_1253: number }
                                    ) => void;
                                };
                                // 831 obf: bootstrap._cnv
                                field_2178: { getFirst: () => unknown; getNext: () => unknown };
                                // 831 obf: bootstrap._om
                                field_2177: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 831 obf: bootstrap._bx
                        method_2308: () => boolean;

                        // 831 obf: bootstrap._hqm
                        method_2309: (
                            arg0: {
                                method_3639: (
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
                                // 831 obf: bootstrap._cnx
                                field_3685: typeof MiniMenu;
                                // 831 obf: bootstrap._coy
                                field_2255: typeof MainLogicManager;
                                // 831 obf: bootstrap._clu
                                sceneManager: { method_1811: () => { method_1819: () => boolean } };
                                // 831 obf: bootstrap._cpo
                                field_4054: {
                                    method_2458: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1989: unknown };
                                };

                                // 831 obf: bootstrap._clb
                                method_1810: () => { method_1870: () => number };
                                // 831 obf: bootstrap._cpe
                                field_4056: { method_3641: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 831 obf: bootstrap._cpq
                                interfaceManager: { method_3642: (arg0: { level: unknown; x: unknown; field_1989: unknown }) => void };
                                // 831 obf: bootstrap._cnv
                                field_2178: { getFirst: () => unknown; getNext: () => unknown };
                                // 831 obf: bootstrap._on
                                field_2256: {
                                    method_3350: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1734: () => unknown; method_1804: () => unknown; method_1805: () => unknown }
                                            | {
                                                  method_3643: () => unknown;
                                                  method_1734: () => unknown;
                                                  method_1804: () => unknown;
                                                  method_1805: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 831 obf: bootstrap._om
                                field_2177: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 831 obf: bootstrap.x
                                x: number;
                                // 831 obf: bootstrap.y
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
                        // 831 obf: bootstrap._ebc
                        method_2307: (
                            arg0: {
                                method_3636: () => unknown;
                                method_3637: () => unknown;
                                method_3638: (arg0: unknown) => void;
                                method_2807: () => { x: number; y: number; w: number; field_1253: number };
                                method_3282: (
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
                                // 831 obf: bootstrap._coy
                                field_2255: typeof MainLogicManager;
                                // 831 obf: bootstrap._bxs
                                field_2119: typeof GameStateManager;
                                // 831 obf: bootstrap._bh
                                field_936: {
                                    method_1112: () => void;
                                    field_1543: {
                                        method_844: () => void;
                                        method_1063: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    field_1536: number;
                                    field_1537: number;
                                    field_1538: number;
                                    field_1539: number;
                                    method_479: () => void;
                                    method_478: () => void;
                                    method_1114: () => void;
                                };
                                // 831 obf: bootstrap._clu
                                sceneManager: { method_1811: () => { method_1819: () => boolean } };
                                // 831 obf: bootstrap._cpo
                                field_4054: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1819: () => boolean },
                                        arg2: { x: number; y: number; w: number; field_1253: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 831 obf: bootstrap._clw
                                field_4055: {
                                    mainDraw: (
                                        arg0: { getFirst: () => unknown; getNext: () => unknown },
                                        arg1: { getFirst: () => unknown; getNext: () => unknown },
                                        arg2: { x: number; y: number; w: number; field_1253: number }
                                    ) => void;
                                };
                                // 831 obf: bootstrap._cnv
                                field_2178: { getFirst: () => unknown; getNext: () => unknown };
                                // 831 obf: bootstrap._om
                                field_2177: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 831 obf: bootstrap._bx
                        method_2308: () => boolean;

                        // 831 obf: bootstrap._hqm
                        method_2309: (
                            arg0: {
                                method_3639: (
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
                                // 831 obf: bootstrap._cnx
                                field_3685: typeof MiniMenu;
                                // 831 obf: bootstrap._coy
                                field_2255: typeof MainLogicManager;
                                // 831 obf: bootstrap._clu
                                sceneManager: { method_1811: () => { method_1819: () => boolean } };
                                // 831 obf: bootstrap._cpo
                                field_4054: {
                                    method_2458: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: number
                                    ) => { level: unknown; x: unknown; field_1989: unknown };
                                };

                                // 831 obf: bootstrap._clb
                                method_1810: () => { method_1870: () => number };
                                // 831 obf: bootstrap._cpe
                                field_4056: { method_3641: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 831 obf: bootstrap._cpq
                                interfaceManager: { method_3642: (arg0: { level: unknown; x: unknown; field_1989: unknown }) => void };
                                // 831 obf: bootstrap._cnv
                                field_2178: { getFirst: () => unknown; getNext: () => unknown };
                                // 831 obf: bootstrap._on
                                field_2256: {
                                    method_3350: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { method_1734: () => unknown; method_1804: () => unknown; method_1805: () => unknown }
                                            | {
                                                  method_3643: () => unknown;
                                                  method_1734: () => unknown;
                                                  method_1804: () => unknown;
                                                  method_1805: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 831 obf: bootstrap._om
                                field_2177: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 831 obf: bootstrap.x
                                x: number;
                                // 831 obf: bootstrap.y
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
                    // 831 obf: bootstrap._ebc
                    method_2307: (
                        arg0: {
                            method_3636: () => unknown;
                            method_3637: () => unknown;
                            method_3638: (arg0: unknown) => void;
                            method_2807: () => { x: number; y: number; w: number; field_1253: number };
                            method_3282: (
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
                            // 831 obf: bootstrap._coy
                            field_2255: typeof MainLogicManager;
                            // 831 obf: bootstrap._bxs
                            field_2119: typeof GameStateManager;
                            // 831 obf: bootstrap._bh
                            field_936: {
                                method_1112: () => void;
                                field_1543: {
                                    method_844: () => void;
                                    method_1063: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                field_1536: number;
                                field_1537: number;
                                field_1538: number;
                                field_1539: number;
                                method_479: () => void;
                                method_478: () => void;
                                method_1114: () => void;
                            };
                            // 831 obf: bootstrap._clu
                            sceneManager: { method_1811: () => { method_1819: () => boolean } };
                            // 831 obf: bootstrap._cpo
                            field_4054: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1819: () => boolean },
                                    arg2: { x: number; y: number; w: number; field_1253: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 831 obf: bootstrap._clw
                            field_4055: {
                                mainDraw: (
                                    arg0: { getFirst: () => unknown; getNext: () => unknown },
                                    arg1: { getFirst: () => unknown; getNext: () => unknown },
                                    arg2: { x: number; y: number; w: number; field_1253: number }
                                ) => void;
                            };
                            // 831 obf: bootstrap._cnv
                            field_2178: { getFirst: () => unknown; getNext: () => unknown };
                            // 831 obf: bootstrap._om
                            field_2177: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 831 obf: bootstrap._bx
                    method_2308: () => boolean;

                    // 831 obf: bootstrap._hqm
                    method_2309: (
                        arg0: {
                            method_3639: (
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
                            // 831 obf: bootstrap._cnx
                            field_3685: typeof MiniMenu;
                            // 831 obf: bootstrap._coy
                            field_2255: typeof MainLogicManager;
                            // 831 obf: bootstrap._clu
                            sceneManager: { method_1811: () => { method_1819: () => boolean } };
                            // 831 obf: bootstrap._cpo
                            field_4054: {
                                method_2458: (
                                    arg0: number,
                                    arg1: number,
                                    arg2: number
                                ) => { level: unknown; x: unknown; field_1989: unknown };
                            };

                            // 831 obf: bootstrap._clb
                            method_1810: () => { method_1870: () => number };
                            // 831 obf: bootstrap._cpe
                            field_4056: { method_3641: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 831 obf: bootstrap._cpq
                            interfaceManager: { method_3642: (arg0: { level: unknown; x: unknown; field_1989: unknown }) => void };
                            // 831 obf: bootstrap._cnv
                            field_2178: { getFirst: () => unknown; getNext: () => unknown };
                            // 831 obf: bootstrap._on
                            field_2256: {
                                method_3350: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { method_1734: () => unknown; method_1804: () => unknown; method_1805: () => unknown }
                                        | {
                                              method_3643: () => unknown;
                                              method_1734: () => unknown;
                                              method_1804: () => unknown;
                                              method_1805: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 831 obf: bootstrap._om
                            field_2177: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 831 obf: bootstrap.x
                            x: number;
                            // 831 obf: bootstrap.y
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
                } & { method_2234: () => number }
            ).method_2234() === ComponentClientCode.field_2978
        ) {
            const var4 = arg1.sceneManager.method_1811();
            if (var4 !== null && var4.method_1819()) {
                const var5 = arg1.field_4054.method_2458(arg5.x - arg2, arg5.y - arg3, 0);
                if (arg1.method_1810().method_1870() > 0 && Keyboard.method_64()) {
                    if (var5 !== undefined) {
                        arg1.field_4056.method_3641(var5.level, var5.x, var5.field_1989);
                    }
                } else {
                    arg1.interfaceManager.method_3642(var5);
                }
            }
        }
        for (let var6 = arg1.field_2178.getFirst(); var6 !== undefined; var6 = arg1.field_2178.getNext()) {
            arg1.field_2256.method_3350(
                ClientTriggerType.field_2370,
                -1,
                -1,
                var6 as
                    | { method_1734: () => unknown; method_1804: () => unknown; method_1805: () => unknown }
                    | { method_3643: () => unknown; method_1734: () => unknown; method_1804: () => unknown; method_1805: () => unknown },
                (var6 as typeof var6 & { method_1734: () => unknown }).method_1734()
            );
            if ((var6 as typeof var6 & { method_1804: () => unknown }).method_1804()) {
                const var7: {
                    // 831 obf: bootstrap._lkb
                    getTopLevelComponents: () => unknown;
                } = (
                    var6 as typeof var6 & {
                        method_1805: () => InterfaceDefinition;
                    }
                ).method_1805();
                arg0.method_3639(var7, var7.getTopLevelComponents(), arg7, arg8, arg9, arg10, arg11, arg12, arg5);
            }
        }
        for (let var8 = arg1.field_2177.getFirst(); var8 !== undefined; var8 = arg1.field_2177.getNext()) {
            arg1.field_2256.method_3350(
                ClientTriggerType.field_2369,
                (var8 as typeof var8 & { method_3643: () => unknown }).method_3643(),
                -1,
                var8 as
                    | { method_1734: () => unknown; method_1804: () => unknown; method_1805: () => unknown }
                    | { method_3643: () => unknown; method_1734: () => unknown; method_1804: () => unknown; method_1805: () => unknown },
                (var8 as typeof var8 & { method_1734: () => unknown }).method_1734()
            );
            if ((var8 as typeof var8 & { method_1804: () => unknown }).method_1804()) {
                const var9: {
                    // 831 obf: bootstrap._lkb
                    getTopLevelComponents: () => unknown;
                } = (
                    var8 as typeof var8 & {
                        method_1805: () => InterfaceDefinition;
                    }
                ).method_1805();
                arg0.method_3639(var9, var9.getTopLevelComponents(), arg7, arg8, arg9, arg10, arg11, arg12, arg5);
            }
        }
    };
};
