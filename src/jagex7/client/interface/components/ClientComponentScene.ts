import type { NPCEntity } from '../../scene/entities/NPCEntity';
import type { GameStateManager } from '../../GameStateManager';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import type { InterfaceDefinition } from '../../../game/runetek5/config/iftype/InterfaceDefinition';
import { ComponentClientCode } from '../../../game/runetek5/config/iftype/ComponentClientCode';
import { ClientTriggerType } from '../../../game/runetek5/script/ClientTriggerType';
import { Keyboard } from '../../../game/shared/framework/input/Keyboard';
import { Mouse } from '../../../game/shared/framework/input/Mouse';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';

// 858 obf: bootstrap.bur.a
// 858 obf: bootstrap.bur
export const ClientComponentScene = function method_3784(arg0: {
    // 858 obf: bootstrap._dyi
    drawComponent: (
        arg0: {
            method_2422: () => unknown;
            getInterfaceDrawCycle: () => unknown;
            method_2423: (arg0: unknown) => void;
            method_2424: () => { x: number; y: number; w: number; h: number };
            drawComponentList: (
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
            // 858 obf: bootstrap._cpb
            mainLogicManager: typeof MainLogicManager;
            // 858 obf: bootstrap._bxu
            field_1434: typeof GameStateManager;
            // 858 obf: bootstrap._bg
            field_33: {
                pushViewportClipping: () => void;
                field_930: {
                    method_486: () => void;
                    method_979: (arg0: number, arg1: number, arg2: unknown, arg3: unknown, arg4: number, arg5: boolean) => void;
                };
                cliprectLeft: number;
                clipRectTop: number;
                clipRectRight: number;
                clipRectBottom: number;
                disableDepth: () => void;
                enableDepth: () => void;
                popViewportClipping: () => void;
            };
            // 858 obf: bootstrap._cmi
            sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
            // 858 obf: bootstrap._cpr
            mapOverlayManager: {
                mainDraw: (
                    arg0: unknown,
                    arg1: { method_1421: () => boolean },
                    arg2: { x: number; y: number; w: number; h: number },
                    arg3: number,
                    arg4: number
                ) => void;
            };
            // 858 obf: bootstrap._cmj
            field_2011: {
                mainDraw: (
                    arg0: { getFirst: () => unknown; getNext: () => unknown },
                    arg1: { getFirst: () => unknown; getNext: () => unknown },
                    arg2: { x: number; y: number; w: number; h: number }
                ) => void;
            };
            // 858 obf: bootstrap._cod
            playerList: { getFirst: () => unknown; getNext: () => unknown };
            // 858 obf: bootstrap._od
            npcList: { getFirst: () => unknown; getNext: () => unknown };
        },
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: unknown
    ) => undefined;

    // 858 obf: bootstrap._bw
    method_1463: () => boolean;

    // 858 obf: bootstrap._hoq
    updateContent: (
        arg0: {
            updateInterface: (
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
            // 858 obf: bootstrap._cof
            miniMenu: {
                isOpen: () => unknown;
                method_2425: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                method_2426: (arg0: { x: unknown; z: unknown }) => void;
            };
            // 858 obf: bootstrap._cpb
            mainLogicManager: typeof MainLogicManager;
            // 858 obf: bootstrap._cmi
            sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
            // 858 obf: bootstrap._cpr
            mapOverlayManager: { method_2427: (arg0: number, arg1: number, arg2: number) => { level: unknown; x: unknown; z: unknown } };

            // 858 obf: bootstrap._cll
            getUserDetails: () => { method_1970: () => number };
            // 858 obf: bootstrap._cpg
            console: { method_2428: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
            // 858 obf: bootstrap._cpt
            interfaceManager: {
                method_2429: (arg0: { level: unknown; x: unknown; z: unknown } | undefined) => void;
                method_2430: (arg0: boolean) => void;
                method_2431: (arg0: boolean) => void;
                method_2432: () => { x: unknown; z: unknown };
                method_2433: () => boolean;
                method_2434: () => boolean;
                method_2435: (arg0: boolean) => void;
            };
            // 858 obf: bootstrap._cod
            playerList: { getFirst: () => unknown; getNext: () => unknown };
            // 858 obf: bootstrap._of
            scriptRunner: {
                runTriggerPathingEntity: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: { getSlotID: () => unknown; method_1922: () => unknown; method_1923: () => unknown } | NPCEntity,
                    arg4: unknown
                ) => void;
            };
            // 858 obf: bootstrap._od
            npcList: { getFirst: () => unknown; getNext: () => unknown };
        },
        arg2: number,
        arg3: number,
        arg4: boolean,
        arg5: {
            // 858 obf: bootstrap.x
            x: number;
            // 858 obf: bootstrap.y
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
}): void {
    arg0.drawComponent = function drawComponent(arg0, arg1, arg2: number, arg3: number, arg4: unknown, arg5: unknown) {
        if (!arg0.method_2422()) {
            arg1.mainLogicManager.load(arg0.getInterfaceDrawCycle(), arg1.field_1434.method_1634());
            return;
        }
        arg0.method_2423(this);
        const var1 = arg0.method_2424();
        arg1.field_33.pushViewportClipping();
        arg1.field_33.field_930.method_486();
        const var2 = arg1.mainLogicManager.method_2343().method_2291();
        let var3 =
            (
                this as {
                    // 858 obf: bootstrap._dyi
                    drawComponent: (
                        arg0: {
                            method_2422: () => unknown;
                            getInterfaceDrawCycle: () => unknown;
                            method_2423: (arg0: unknown) => void;
                            method_2424: () => { x: number; y: number; w: number; h: number };
                            drawComponentList: (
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
                            // 858 obf: bootstrap._cpb
                            mainLogicManager: typeof MainLogicManager;
                            // 858 obf: bootstrap._bxu
                            field_1434: typeof GameStateManager;
                            // 858 obf: bootstrap._bg
                            field_33: {
                                pushViewportClipping: () => void;
                                field_930: {
                                    method_486: () => void;
                                    method_979: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                cliprectLeft: number;
                                clipRectTop: number;
                                clipRectRight: number;
                                clipRectBottom: number;
                                disableDepth: () => void;
                                enableDepth: () => void;
                                popViewportClipping: () => void;
                            };
                            // 858 obf: bootstrap._cmi
                            sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                            // 858 obf: bootstrap._cpr
                            mapOverlayManager: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1421: () => boolean },
                                    arg2: { x: number; y: number; w: number; h: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 858 obf: bootstrap._cmj
                            field_2011: {
                                mainDraw: (
                                    arg0: { getFirst: () => unknown; getNext: () => unknown },
                                    arg1: { getFirst: () => unknown; getNext: () => unknown },
                                    arg2: { x: number; y: number; w: number; h: number }
                                ) => void;
                            };
                            // 858 obf: bootstrap._cod
                            playerList: { getFirst: () => unknown; getNext: () => unknown };
                            // 858 obf: bootstrap._od
                            npcList: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 858 obf: bootstrap._bw
                    method_1463: () => boolean;

                    // 858 obf: bootstrap._hoq
                    updateContent: (
                        arg0: {
                            updateInterface: (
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
                            // 858 obf: bootstrap._cof
                            miniMenu: {
                                isOpen: () => unknown;
                                method_2425: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                method_2426: (arg0: { x: unknown; z: unknown }) => void;
                            };
                            // 858 obf: bootstrap._cpb
                            mainLogicManager: typeof MainLogicManager;
                            // 858 obf: bootstrap._cmi
                            sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                            // 858 obf: bootstrap._cpr
                            mapOverlayManager: {
                                method_2427: (arg0: number, arg1: number, arg2: number) => { level: unknown; x: unknown; z: unknown };
                            };

                            // 858 obf: bootstrap._cll
                            getUserDetails: () => { method_1970: () => number };
                            // 858 obf: bootstrap._cpg
                            console: { method_2428: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 858 obf: bootstrap._cpt
                            interfaceManager: {
                                method_2429: (arg0: { level: unknown; x: unknown; z: unknown } | undefined) => void;
                                method_2430: (arg0: boolean) => void;
                                method_2431: (arg0: boolean) => void;
                                method_2432: () => { x: unknown; z: unknown };
                                method_2433: () => boolean;
                                method_2434: () => boolean;
                                method_2435: (arg0: boolean) => void;
                            };
                            // 858 obf: bootstrap._cod
                            playerList: { getFirst: () => unknown; getNext: () => unknown };
                            // 858 obf: bootstrap._of
                            scriptRunner: {
                                runTriggerPathingEntity: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { getSlotID: () => unknown; method_1922: () => unknown; method_1923: () => unknown }
                                        | {
                                              method_2436: () => unknown;
                                              getSlotID: () => unknown;
                                              method_1922: () => unknown;
                                              method_1923: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 858 obf: bootstrap._od
                            npcList: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 858 obf: bootstrap.x
                            x: number;
                            // 858 obf: bootstrap.y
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
                    // 858 obf: bootstrap._dyi
                    drawComponent: (
                        arg0: {
                            method_2422: () => unknown;
                            getInterfaceDrawCycle: () => unknown;
                            method_2423: (arg0: unknown) => void;
                            method_2424: () => { x: number; y: number; w: number; h: number };
                            drawComponentList: (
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
                            // 858 obf: bootstrap._cpb
                            mainLogicManager: typeof MainLogicManager;
                            // 858 obf: bootstrap._bxu
                            field_1434: typeof GameStateManager;
                            // 858 obf: bootstrap._bg
                            field_33: {
                                pushViewportClipping: () => void;
                                field_930: {
                                    method_486: () => void;
                                    method_979: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                cliprectLeft: number;
                                clipRectTop: number;
                                clipRectRight: number;
                                clipRectBottom: number;
                                disableDepth: () => void;
                                enableDepth: () => void;
                                popViewportClipping: () => void;
                            };
                            // 858 obf: bootstrap._cmi
                            sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                            // 858 obf: bootstrap._cpr
                            mapOverlayManager: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1421: () => boolean },
                                    arg2: { x: number; y: number; w: number; h: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 858 obf: bootstrap._cmj
                            field_2011: {
                                mainDraw: (
                                    arg0: { getFirst: () => unknown; getNext: () => unknown },
                                    arg1: { getFirst: () => unknown; getNext: () => unknown },
                                    arg2: { x: number; y: number; w: number; h: number }
                                ) => void;
                            };
                            // 858 obf: bootstrap._cod
                            playerList: { getFirst: () => unknown; getNext: () => unknown };
                            // 858 obf: bootstrap._od
                            npcList: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 858 obf: bootstrap._bw
                    method_1463: () => boolean;

                    // 858 obf: bootstrap._hoq
                    updateContent: (
                        arg0: {
                            updateInterface: (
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
                            // 858 obf: bootstrap._cof
                            miniMenu: {
                                isOpen: () => unknown;
                                method_2425: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                method_2426: (arg0: { x: unknown; z: unknown }) => void;
                            };
                            // 858 obf: bootstrap._cpb
                            mainLogicManager: typeof MainLogicManager;
                            // 858 obf: bootstrap._cmi
                            sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                            // 858 obf: bootstrap._cpr
                            mapOverlayManager: {
                                method_2427: (arg0: number, arg1: number, arg2: number) => { level: unknown; x: unknown; z: unknown };
                            };

                            // 858 obf: bootstrap._cll
                            getUserDetails: () => { method_1970: () => number };
                            // 858 obf: bootstrap._cpg
                            console: { method_2428: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 858 obf: bootstrap._cpt
                            interfaceManager: {
                                method_2429: (arg0: { level: unknown; x: unknown; z: unknown } | undefined) => void;
                                method_2430: (arg0: boolean) => void;
                                method_2431: (arg0: boolean) => void;
                                method_2432: () => { x: unknown; z: unknown };
                                method_2433: () => boolean;
                                method_2434: () => boolean;
                                method_2435: (arg0: boolean) => void;
                            };
                            // 858 obf: bootstrap._cod
                            playerList: { getFirst: () => unknown; getNext: () => unknown };
                            // 858 obf: bootstrap._of
                            scriptRunner: {
                                runTriggerPathingEntity: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { getSlotID: () => unknown; method_1922: () => unknown; method_1923: () => unknown }
                                        | {
                                              method_2436: () => unknown;
                                              getSlotID: () => unknown;
                                              method_1922: () => unknown;
                                              method_1923: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 858 obf: bootstrap._od
                            npcList: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 858 obf: bootstrap.x
                            x: number;
                            // 858 obf: bootstrap.y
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
        const var5 = arg1.sceneManager.getActiveWorld();
        if (var5 !== null && var5.method_1421()) {
            var3 = 0;
            var4 = 0;
        }
        var1.x = arg2 + var3 / 2;
        var1.y = arg3 + var4 / 2;
        var1.w =
            (
                this as {
                    // 858 obf: bootstrap._dyi
                    drawComponent: (
                        arg0: {
                            method_2422: () => unknown;
                            getInterfaceDrawCycle: () => unknown;
                            method_2423: (arg0: unknown) => void;
                            method_2424: () => { x: number; y: number; w: number; h: number };
                            drawComponentList: (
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
                            // 858 obf: bootstrap._cpb
                            mainLogicManager: typeof MainLogicManager;
                            // 858 obf: bootstrap._bxu
                            field_1434: typeof GameStateManager;
                            // 858 obf: bootstrap._bg
                            field_33: {
                                pushViewportClipping: () => void;
                                field_930: {
                                    method_486: () => void;
                                    method_979: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                cliprectLeft: number;
                                clipRectTop: number;
                                clipRectRight: number;
                                clipRectBottom: number;
                                disableDepth: () => void;
                                enableDepth: () => void;
                                popViewportClipping: () => void;
                            };
                            // 858 obf: bootstrap._cmi
                            sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                            // 858 obf: bootstrap._cpr
                            mapOverlayManager: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1421: () => boolean },
                                    arg2: { x: number; y: number; w: number; h: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 858 obf: bootstrap._cmj
                            field_2011: {
                                mainDraw: (
                                    arg0: { getFirst: () => unknown; getNext: () => unknown },
                                    arg1: { getFirst: () => unknown; getNext: () => unknown },
                                    arg2: { x: number; y: number; w: number; h: number }
                                ) => void;
                            };
                            // 858 obf: bootstrap._cod
                            playerList: { getFirst: () => unknown; getNext: () => unknown };
                            // 858 obf: bootstrap._od
                            npcList: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 858 obf: bootstrap._bw
                    method_1463: () => boolean;

                    // 858 obf: bootstrap._hoq
                    updateContent: (
                        arg0: {
                            updateInterface: (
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
                            // 858 obf: bootstrap._cof
                            miniMenu: {
                                isOpen: () => unknown;
                                method_2425: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                method_2426: (arg0: { x: unknown; z: unknown }) => void;
                            };
                            // 858 obf: bootstrap._cpb
                            mainLogicManager: typeof MainLogicManager;
                            // 858 obf: bootstrap._cmi
                            sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                            // 858 obf: bootstrap._cpr
                            mapOverlayManager: {
                                method_2427: (arg0: number, arg1: number, arg2: number) => { level: unknown; x: unknown; z: unknown };
                            };

                            // 858 obf: bootstrap._cll
                            getUserDetails: () => { method_1970: () => number };
                            // 858 obf: bootstrap._cpg
                            console: { method_2428: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 858 obf: bootstrap._cpt
                            interfaceManager: {
                                method_2429: (arg0: { level: unknown; x: unknown; z: unknown } | undefined) => void;
                                method_2430: (arg0: boolean) => void;
                                method_2431: (arg0: boolean) => void;
                                method_2432: () => { x: unknown; z: unknown };
                                method_2433: () => boolean;
                                method_2434: () => boolean;
                                method_2435: (arg0: boolean) => void;
                            };
                            // 858 obf: bootstrap._cod
                            playerList: { getFirst: () => unknown; getNext: () => unknown };
                            // 858 obf: bootstrap._of
                            scriptRunner: {
                                runTriggerPathingEntity: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { getSlotID: () => unknown; method_1922: () => unknown; method_1923: () => unknown }
                                        | {
                                              method_2436: () => unknown;
                                              getSlotID: () => unknown;
                                              method_1922: () => unknown;
                                              method_1923: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 858 obf: bootstrap._od
                            npcList: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 858 obf: bootstrap.x
                            x: number;
                            // 858 obf: bootstrap.y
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
        var1.h =
            (
                this as {
                    // 858 obf: bootstrap._dyi
                    drawComponent: (
                        arg0: {
                            method_2422: () => unknown;
                            getInterfaceDrawCycle: () => unknown;
                            method_2423: (arg0: unknown) => void;
                            method_2424: () => { x: number; y: number; w: number; h: number };
                            drawComponentList: (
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
                            // 858 obf: bootstrap._cpb
                            mainLogicManager: typeof MainLogicManager;
                            // 858 obf: bootstrap._bxu
                            field_1434: typeof GameStateManager;
                            // 858 obf: bootstrap._bg
                            field_33: {
                                pushViewportClipping: () => void;
                                field_930: {
                                    method_486: () => void;
                                    method_979: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                cliprectLeft: number;
                                clipRectTop: number;
                                clipRectRight: number;
                                clipRectBottom: number;
                                disableDepth: () => void;
                                enableDepth: () => void;
                                popViewportClipping: () => void;
                            };
                            // 858 obf: bootstrap._cmi
                            sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                            // 858 obf: bootstrap._cpr
                            mapOverlayManager: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1421: () => boolean },
                                    arg2: { x: number; y: number; w: number; h: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 858 obf: bootstrap._cmj
                            field_2011: {
                                mainDraw: (
                                    arg0: { getFirst: () => unknown; getNext: () => unknown },
                                    arg1: { getFirst: () => unknown; getNext: () => unknown },
                                    arg2: { x: number; y: number; w: number; h: number }
                                ) => void;
                            };
                            // 858 obf: bootstrap._cod
                            playerList: { getFirst: () => unknown; getNext: () => unknown };
                            // 858 obf: bootstrap._od
                            npcList: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 858 obf: bootstrap._bw
                    method_1463: () => boolean;

                    // 858 obf: bootstrap._hoq
                    updateContent: (
                        arg0: {
                            updateInterface: (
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
                            // 858 obf: bootstrap._cof
                            miniMenu: {
                                isOpen: () => unknown;
                                method_2425: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                method_2426: (arg0: { x: unknown; z: unknown }) => void;
                            };
                            // 858 obf: bootstrap._cpb
                            mainLogicManager: typeof MainLogicManager;
                            // 858 obf: bootstrap._cmi
                            sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                            // 858 obf: bootstrap._cpr
                            mapOverlayManager: {
                                method_2427: (arg0: number, arg1: number, arg2: number) => { level: unknown; x: unknown; z: unknown };
                            };

                            // 858 obf: bootstrap._cll
                            getUserDetails: () => { method_1970: () => number };
                            // 858 obf: bootstrap._cpg
                            console: { method_2428: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 858 obf: bootstrap._cpt
                            interfaceManager: {
                                method_2429: (arg0: { level: unknown; x: unknown; z: unknown } | undefined) => void;
                                method_2430: (arg0: boolean) => void;
                                method_2431: (arg0: boolean) => void;
                                method_2432: () => { x: unknown; z: unknown };
                                method_2433: () => boolean;
                                method_2434: () => boolean;
                                method_2435: (arg0: boolean) => void;
                            };
                            // 858 obf: bootstrap._cod
                            playerList: { getFirst: () => unknown; getNext: () => unknown };
                            // 858 obf: bootstrap._of
                            scriptRunner: {
                                runTriggerPathingEntity: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { getSlotID: () => unknown; method_1922: () => unknown; method_1923: () => unknown }
                                        | {
                                              method_2436: () => unknown;
                                              getSlotID: () => unknown;
                                              method_1922: () => unknown;
                                              method_1923: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 858 obf: bootstrap._od
                            npcList: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 858 obf: bootstrap.x
                            x: number;
                            // 858 obf: bootstrap.y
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
            left: Math.max(0, arg1.field_33.cliprectLeft - var1.x),
            top: Math.max(0, arg1.field_33.clipRectTop - var1.y),
            right: Math.max(0, var1.x + var1.w - arg1.field_33.clipRectRight),
            bottom: Math.max(0, var1.y + var1.h - arg1.field_33.clipRectBottom)
        };
        arg1.field_33.disableDepth();
        arg1.mainLogicManager.mainDraw(arg0.getInterfaceDrawCycle(), arg1.field_1434.method_1634(), var1, var6);
        arg1.field_33.enableDepth();
        arg1.field_33.field_930.method_486();
        arg1.field_33.popViewportClipping();
        (
            EffectManager.method_449 as ((arg0: null) => void) & typeof EffectManager.method_449 as ((arg0: unknown) => void) &
                (((arg0: null) => void) & typeof EffectManager.method_449)
        )(EffectManager.method_448());
        if (var5 !== null && var5.method_1421()) {
            arg1.mapOverlayManager.mainDraw(arg0.getInterfaceDrawCycle(), var5, var1, Mouse.method_856().x, Mouse.method_856().y);
        } else {
            arg1.field_2011.mainDraw(arg1.playerList, arg1.npcList, var1);
        }
        for (let var7 = arg1.playerList.getFirst(); var7 !== undefined; var7 = arg1.playerList.getNext()) {
            if ((var7 as typeof var7 & { method_1922: () => unknown }).method_1922()) {
                const var8: {
                    // 858 obf: bootstrap._lin
                    getTopLevelComponents: () => unknown;
                } = (
                    var7 as typeof var7 & {
                        method_1923: () => InterfaceDefinition;
                    }
                ).method_1923();
                arg0.drawComponentList(var8.getTopLevelComponents(), arg4, arg5, var1.x, var1.y, var1.w, var1.h);
            }
        }
        for (let var9 = arg1.npcList.getFirst(); var9 !== undefined; var9 = arg1.npcList.getNext()) {
            if ((var9 as typeof var9 & { method_1922: () => unknown }).method_1922()) {
                const var10: {
                    // 858 obf: bootstrap._lin
                    getTopLevelComponents: () => unknown;
                } = (
                    var9 as typeof var9 & {
                        method_1923: () => InterfaceDefinition;
                    }
                ).method_1923();
                arg0.drawComponentList(var10.getTopLevelComponents(), arg4, arg5, var1.x, var1.y, var1.w, var1.h);
            }
        }
        if (var3 > 0) {
            arg1.field_33.field_930.method_979(
                arg2,
                arg3,
                var3 / 2,
                (
                    this as {
                        // 858 obf: bootstrap._dyi
                        drawComponent: (
                            arg0: {
                                method_2422: () => unknown;
                                getInterfaceDrawCycle: () => unknown;
                                method_2423: (arg0: unknown) => void;
                                method_2424: () => { x: number; y: number; w: number; h: number };
                                drawComponentList: (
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
                                // 858 obf: bootstrap._cpb
                                mainLogicManager: typeof MainLogicManager;
                                // 858 obf: bootstrap._bxu
                                field_1434: typeof GameStateManager;
                                // 858 obf: bootstrap._bg
                                field_33: {
                                    pushViewportClipping: () => void;
                                    field_930: {
                                        method_486: () => void;
                                        method_979: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    cliprectLeft: number;
                                    clipRectTop: number;
                                    clipRectRight: number;
                                    clipRectBottom: number;
                                    disableDepth: () => void;
                                    enableDepth: () => void;
                                    popViewportClipping: () => void;
                                };
                                // 858 obf: bootstrap._cmi
                                sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                                // 858 obf: bootstrap._cpr
                                mapOverlayManager: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1421: () => boolean },
                                        arg2: { x: number; y: number; w: number; h: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 858 obf: bootstrap._cmj
                                field_2011: {
                                    mainDraw: (
                                        arg0: { getFirst: () => unknown; getNext: () => unknown },
                                        arg1: { getFirst: () => unknown; getNext: () => unknown },
                                        arg2: { x: number; y: number; w: number; h: number }
                                    ) => void;
                                };
                                // 858 obf: bootstrap._cod
                                playerList: { getFirst: () => unknown; getNext: () => unknown };
                                // 858 obf: bootstrap._od
                                npcList: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 858 obf: bootstrap._bw
                        method_1463: () => boolean;

                        // 858 obf: bootstrap._hoq
                        updateContent: (
                            arg0: {
                                updateInterface: (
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
                                // 858 obf: bootstrap._cof
                                miniMenu: {
                                    isOpen: () => unknown;
                                    method_2425: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                    method_2426: (arg0: { x: unknown; z: unknown }) => void;
                                };
                                // 858 obf: bootstrap._cpb
                                mainLogicManager: typeof MainLogicManager;
                                // 858 obf: bootstrap._cmi
                                sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                                // 858 obf: bootstrap._cpr
                                mapOverlayManager: {
                                    method_2427: (arg0: number, arg1: number, arg2: number) => { level: unknown; x: unknown; z: unknown };
                                };

                                // 858 obf: bootstrap._cll
                                getUserDetails: () => { method_1970: () => number };
                                // 858 obf: bootstrap._cpg
                                console: { method_2428: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 858 obf: bootstrap._cpt
                                interfaceManager: {
                                    method_2429: (arg0: { level: unknown; x: unknown; z: unknown } | undefined) => void;
                                    method_2430: (arg0: boolean) => void;
                                    method_2431: (arg0: boolean) => void;
                                    method_2432: () => { x: unknown; z: unknown };
                                    method_2433: () => boolean;
                                    method_2434: () => boolean;
                                    method_2435: (arg0: boolean) => void;
                                };
                                // 858 obf: bootstrap._cod
                                playerList: { getFirst: () => unknown; getNext: () => unknown };
                                // 858 obf: bootstrap._of
                                scriptRunner: {
                                    runTriggerPathingEntity: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { getSlotID: () => unknown; method_1922: () => unknown; method_1923: () => unknown }
                                            | {
                                                  method_2436: () => unknown;
                                                  getSlotID: () => unknown;
                                                  method_1922: () => unknown;
                                                  method_1923: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 858 obf: bootstrap._od
                                npcList: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 858 obf: bootstrap.x
                                x: number;
                                // 858 obf: bootstrap.y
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
            arg1.field_33.field_930.method_979(
                arg2 +
                    (
                        this as {
                            // 858 obf: bootstrap._dyi
                            drawComponent: (
                                arg0: {
                                    method_2422: () => unknown;
                                    getInterfaceDrawCycle: () => unknown;
                                    method_2423: (arg0: unknown) => void;
                                    method_2424: () => { x: number; y: number; w: number; h: number };
                                    drawComponentList: (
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
                                    // 858 obf: bootstrap._cpb
                                    mainLogicManager: typeof MainLogicManager;
                                    // 858 obf: bootstrap._bxu
                                    field_1434: typeof GameStateManager;
                                    // 858 obf: bootstrap._bg
                                    field_33: {
                                        pushViewportClipping: () => void;
                                        field_930: {
                                            method_486: () => void;
                                            method_979: (
                                                arg0: number,
                                                arg1: number,
                                                arg2: unknown,
                                                arg3: unknown,
                                                arg4: number,
                                                arg5: boolean
                                            ) => void;
                                        };
                                        cliprectLeft: number;
                                        clipRectTop: number;
                                        clipRectRight: number;
                                        clipRectBottom: number;
                                        disableDepth: () => void;
                                        enableDepth: () => void;
                                        popViewportClipping: () => void;
                                    };
                                    // 858 obf: bootstrap._cmi
                                    sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                                    // 858 obf: bootstrap._cpr
                                    mapOverlayManager: {
                                        mainDraw: (
                                            arg0: unknown,
                                            arg1: { method_1421: () => boolean },
                                            arg2: { x: number; y: number; w: number; h: number },
                                            arg3: number,
                                            arg4: number
                                        ) => void;
                                    };
                                    // 858 obf: bootstrap._cmj
                                    field_2011: {
                                        mainDraw: (
                                            arg0: { getFirst: () => unknown; getNext: () => unknown },
                                            arg1: { getFirst: () => unknown; getNext: () => unknown },
                                            arg2: { x: number; y: number; w: number; h: number }
                                        ) => void;
                                    };
                                    // 858 obf: bootstrap._cod
                                    playerList: { getFirst: () => unknown; getNext: () => unknown };
                                    // 858 obf: bootstrap._od
                                    npcList: { getFirst: () => unknown; getNext: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: unknown,
                                arg5: unknown
                            ) => undefined;

                            // 858 obf: bootstrap._bw
                            method_1463: () => boolean;

                            // 858 obf: bootstrap._hoq
                            updateContent: (
                                arg0: {
                                    updateInterface: (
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
                                    // 858 obf: bootstrap._cof
                                    miniMenu: {
                                        isOpen: () => unknown;
                                        method_2425: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                        method_2426: (arg0: { x: unknown; z: unknown }) => void;
                                    };
                                    // 858 obf: bootstrap._cpb
                                    mainLogicManager: typeof MainLogicManager;
                                    // 858 obf: bootstrap._cmi
                                    sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                                    // 858 obf: bootstrap._cpr
                                    mapOverlayManager: {
                                        method_2427: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: number
                                        ) => { level: unknown; x: unknown; z: unknown };
                                    };

                                    // 858 obf: bootstrap._cll
                                    getUserDetails: () => { method_1970: () => number };
                                    // 858 obf: bootstrap._cpg
                                    console: { method_2428: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                    // 858 obf: bootstrap._cpt
                                    interfaceManager: {
                                        method_2429: (arg0: { level: unknown; x: unknown; z: unknown } | undefined) => void;
                                        method_2430: (arg0: boolean) => void;
                                        method_2431: (arg0: boolean) => void;
                                        method_2432: () => { x: unknown; z: unknown };
                                        method_2433: () => boolean;
                                        method_2434: () => boolean;
                                        method_2435: (arg0: boolean) => void;
                                    };
                                    // 858 obf: bootstrap._cod
                                    playerList: { getFirst: () => unknown; getNext: () => unknown };
                                    // 858 obf: bootstrap._of
                                    scriptRunner: {
                                        runTriggerPathingEntity: (
                                            arg0: unknown,
                                            arg1: unknown,
                                            arg2: number,
                                            arg3:
                                                | { getSlotID: () => unknown; method_1922: () => unknown; method_1923: () => unknown }
                                                | {
                                                      method_2436: () => unknown;
                                                      getSlotID: () => unknown;
                                                      method_1922: () => unknown;
                                                      method_1923: () => unknown;
                                                  },
                                            arg4: unknown
                                        ) => void;
                                    };
                                    // 858 obf: bootstrap._od
                                    npcList: { getFirst: () => unknown; getNext: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: boolean,
                                arg5: {
                                    // 858 obf: bootstrap.x
                                    x: number;
                                    // 858 obf: bootstrap.y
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
                        // 858 obf: bootstrap._dyi
                        drawComponent: (
                            arg0: {
                                method_2422: () => unknown;
                                getInterfaceDrawCycle: () => unknown;
                                method_2423: (arg0: unknown) => void;
                                method_2424: () => { x: number; y: number; w: number; h: number };
                                drawComponentList: (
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
                                // 858 obf: bootstrap._cpb
                                mainLogicManager: typeof MainLogicManager;
                                // 858 obf: bootstrap._bxu
                                field_1434: typeof GameStateManager;
                                // 858 obf: bootstrap._bg
                                field_33: {
                                    pushViewportClipping: () => void;
                                    field_930: {
                                        method_486: () => void;
                                        method_979: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    cliprectLeft: number;
                                    clipRectTop: number;
                                    clipRectRight: number;
                                    clipRectBottom: number;
                                    disableDepth: () => void;
                                    enableDepth: () => void;
                                    popViewportClipping: () => void;
                                };
                                // 858 obf: bootstrap._cmi
                                sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                                // 858 obf: bootstrap._cpr
                                mapOverlayManager: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1421: () => boolean },
                                        arg2: { x: number; y: number; w: number; h: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 858 obf: bootstrap._cmj
                                field_2011: {
                                    mainDraw: (
                                        arg0: { getFirst: () => unknown; getNext: () => unknown },
                                        arg1: { getFirst: () => unknown; getNext: () => unknown },
                                        arg2: { x: number; y: number; w: number; h: number }
                                    ) => void;
                                };
                                // 858 obf: bootstrap._cod
                                playerList: { getFirst: () => unknown; getNext: () => unknown };
                                // 858 obf: bootstrap._od
                                npcList: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 858 obf: bootstrap._bw
                        method_1463: () => boolean;

                        // 858 obf: bootstrap._hoq
                        updateContent: (
                            arg0: {
                                updateInterface: (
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
                                // 858 obf: bootstrap._cof
                                miniMenu: {
                                    isOpen: () => unknown;
                                    method_2425: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                    method_2426: (arg0: { x: unknown; z: unknown }) => void;
                                };
                                // 858 obf: bootstrap._cpb
                                mainLogicManager: typeof MainLogicManager;
                                // 858 obf: bootstrap._cmi
                                sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                                // 858 obf: bootstrap._cpr
                                mapOverlayManager: {
                                    method_2427: (arg0: number, arg1: number, arg2: number) => { level: unknown; x: unknown; z: unknown };
                                };

                                // 858 obf: bootstrap._cll
                                getUserDetails: () => { method_1970: () => number };
                                // 858 obf: bootstrap._cpg
                                console: { method_2428: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 858 obf: bootstrap._cpt
                                interfaceManager: {
                                    method_2429: (arg0: { level: unknown; x: unknown; z: unknown } | undefined) => void;
                                    method_2430: (arg0: boolean) => void;
                                    method_2431: (arg0: boolean) => void;
                                    method_2432: () => { x: unknown; z: unknown };
                                    method_2433: () => boolean;
                                    method_2434: () => boolean;
                                    method_2435: (arg0: boolean) => void;
                                };
                                // 858 obf: bootstrap._cod
                                playerList: { getFirst: () => unknown; getNext: () => unknown };
                                // 858 obf: bootstrap._of
                                scriptRunner: {
                                    runTriggerPathingEntity: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { getSlotID: () => unknown; method_1922: () => unknown; method_1923: () => unknown }
                                            | {
                                                  method_2436: () => unknown;
                                                  getSlotID: () => unknown;
                                                  method_1922: () => unknown;
                                                  method_1923: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 858 obf: bootstrap._od
                                npcList: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 858 obf: bootstrap.x
                                x: number;
                                // 858 obf: bootstrap.y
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
            arg1.field_33.field_930.method_979(
                arg2,
                arg3,
                (
                    this as {
                        // 858 obf: bootstrap._dyi
                        drawComponent: (
                            arg0: {
                                method_2422: () => unknown;
                                getInterfaceDrawCycle: () => unknown;
                                method_2423: (arg0: unknown) => void;
                                method_2424: () => { x: number; y: number; w: number; h: number };
                                drawComponentList: (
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
                                // 858 obf: bootstrap._cpb
                                mainLogicManager: typeof MainLogicManager;
                                // 858 obf: bootstrap._bxu
                                field_1434: typeof GameStateManager;
                                // 858 obf: bootstrap._bg
                                field_33: {
                                    pushViewportClipping: () => void;
                                    field_930: {
                                        method_486: () => void;
                                        method_979: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    cliprectLeft: number;
                                    clipRectTop: number;
                                    clipRectRight: number;
                                    clipRectBottom: number;
                                    disableDepth: () => void;
                                    enableDepth: () => void;
                                    popViewportClipping: () => void;
                                };
                                // 858 obf: bootstrap._cmi
                                sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                                // 858 obf: bootstrap._cpr
                                mapOverlayManager: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1421: () => boolean },
                                        arg2: { x: number; y: number; w: number; h: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 858 obf: bootstrap._cmj
                                field_2011: {
                                    mainDraw: (
                                        arg0: { getFirst: () => unknown; getNext: () => unknown },
                                        arg1: { getFirst: () => unknown; getNext: () => unknown },
                                        arg2: { x: number; y: number; w: number; h: number }
                                    ) => void;
                                };
                                // 858 obf: bootstrap._cod
                                playerList: { getFirst: () => unknown; getNext: () => unknown };
                                // 858 obf: bootstrap._od
                                npcList: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 858 obf: bootstrap._bw
                        method_1463: () => boolean;

                        // 858 obf: bootstrap._hoq
                        updateContent: (
                            arg0: {
                                updateInterface: (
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
                                // 858 obf: bootstrap._cof
                                miniMenu: {
                                    isOpen: () => unknown;
                                    method_2425: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                    method_2426: (arg0: { x: unknown; z: unknown }) => void;
                                };
                                // 858 obf: bootstrap._cpb
                                mainLogicManager: typeof MainLogicManager;
                                // 858 obf: bootstrap._cmi
                                sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                                // 858 obf: bootstrap._cpr
                                mapOverlayManager: {
                                    method_2427: (arg0: number, arg1: number, arg2: number) => { level: unknown; x: unknown; z: unknown };
                                };

                                // 858 obf: bootstrap._cll
                                getUserDetails: () => { method_1970: () => number };
                                // 858 obf: bootstrap._cpg
                                console: { method_2428: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 858 obf: bootstrap._cpt
                                interfaceManager: {
                                    method_2429: (arg0: { level: unknown; x: unknown; z: unknown } | undefined) => void;
                                    method_2430: (arg0: boolean) => void;
                                    method_2431: (arg0: boolean) => void;
                                    method_2432: () => { x: unknown; z: unknown };
                                    method_2433: () => boolean;
                                    method_2434: () => boolean;
                                    method_2435: (arg0: boolean) => void;
                                };
                                // 858 obf: bootstrap._cod
                                playerList: { getFirst: () => unknown; getNext: () => unknown };
                                // 858 obf: bootstrap._of
                                scriptRunner: {
                                    runTriggerPathingEntity: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { getSlotID: () => unknown; method_1922: () => unknown; method_1923: () => unknown }
                                            | {
                                                  method_2436: () => unknown;
                                                  getSlotID: () => unknown;
                                                  method_1922: () => unknown;
                                                  method_1923: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 858 obf: bootstrap._od
                                npcList: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 858 obf: bootstrap.x
                                x: number;
                                // 858 obf: bootstrap.y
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
            arg1.field_33.field_930.method_979(
                arg2,
                arg3 +
                    (
                        this as {
                            // 858 obf: bootstrap._dyi
                            drawComponent: (
                                arg0: {
                                    method_2422: () => unknown;
                                    getInterfaceDrawCycle: () => unknown;
                                    method_2423: (arg0: unknown) => void;
                                    method_2424: () => { x: number; y: number; w: number; h: number };
                                    drawComponentList: (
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
                                    // 858 obf: bootstrap._cpb
                                    mainLogicManager: typeof MainLogicManager;
                                    // 858 obf: bootstrap._bxu
                                    field_1434: typeof GameStateManager;
                                    // 858 obf: bootstrap._bg
                                    field_33: {
                                        pushViewportClipping: () => void;
                                        field_930: {
                                            method_486: () => void;
                                            method_979: (
                                                arg0: number,
                                                arg1: number,
                                                arg2: unknown,
                                                arg3: unknown,
                                                arg4: number,
                                                arg5: boolean
                                            ) => void;
                                        };
                                        cliprectLeft: number;
                                        clipRectTop: number;
                                        clipRectRight: number;
                                        clipRectBottom: number;
                                        disableDepth: () => void;
                                        enableDepth: () => void;
                                        popViewportClipping: () => void;
                                    };
                                    // 858 obf: bootstrap._cmi
                                    sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                                    // 858 obf: bootstrap._cpr
                                    mapOverlayManager: {
                                        mainDraw: (
                                            arg0: unknown,
                                            arg1: { method_1421: () => boolean },
                                            arg2: { x: number; y: number; w: number; h: number },
                                            arg3: number,
                                            arg4: number
                                        ) => void;
                                    };
                                    // 858 obf: bootstrap._cmj
                                    field_2011: {
                                        mainDraw: (
                                            arg0: { getFirst: () => unknown; getNext: () => unknown },
                                            arg1: { getFirst: () => unknown; getNext: () => unknown },
                                            arg2: { x: number; y: number; w: number; h: number }
                                        ) => void;
                                    };
                                    // 858 obf: bootstrap._cod
                                    playerList: { getFirst: () => unknown; getNext: () => unknown };
                                    // 858 obf: bootstrap._od
                                    npcList: { getFirst: () => unknown; getNext: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: unknown,
                                arg5: unknown
                            ) => undefined;

                            // 858 obf: bootstrap._bw
                            method_1463: () => boolean;

                            // 858 obf: bootstrap._hoq
                            updateContent: (
                                arg0: {
                                    updateInterface: (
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
                                    // 858 obf: bootstrap._cof
                                    miniMenu: {
                                        isOpen: () => unknown;
                                        method_2425: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                        method_2426: (arg0: { x: unknown; z: unknown }) => void;
                                    };
                                    // 858 obf: bootstrap._cpb
                                    mainLogicManager: typeof MainLogicManager;
                                    // 858 obf: bootstrap._cmi
                                    sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                                    // 858 obf: bootstrap._cpr
                                    mapOverlayManager: {
                                        method_2427: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: number
                                        ) => { level: unknown; x: unknown; z: unknown };
                                    };

                                    // 858 obf: bootstrap._cll
                                    getUserDetails: () => { method_1970: () => number };
                                    // 858 obf: bootstrap._cpg
                                    console: { method_2428: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                    // 858 obf: bootstrap._cpt
                                    interfaceManager: {
                                        method_2429: (arg0: { level: unknown; x: unknown; z: unknown } | undefined) => void;
                                        method_2430: (arg0: boolean) => void;
                                        method_2431: (arg0: boolean) => void;
                                        method_2432: () => { x: unknown; z: unknown };
                                        method_2433: () => boolean;
                                        method_2434: () => boolean;
                                        method_2435: (arg0: boolean) => void;
                                    };
                                    // 858 obf: bootstrap._cod
                                    playerList: { getFirst: () => unknown; getNext: () => unknown };
                                    // 858 obf: bootstrap._of
                                    scriptRunner: {
                                        runTriggerPathingEntity: (
                                            arg0: unknown,
                                            arg1: unknown,
                                            arg2: number,
                                            arg3:
                                                | { getSlotID: () => unknown; method_1922: () => unknown; method_1923: () => unknown }
                                                | {
                                                      method_2436: () => unknown;
                                                      getSlotID: () => unknown;
                                                      method_1922: () => unknown;
                                                      method_1923: () => unknown;
                                                  },
                                            arg4: unknown
                                        ) => void;
                                    };
                                    // 858 obf: bootstrap._od
                                    npcList: { getFirst: () => unknown; getNext: () => unknown };
                                },
                                arg2: number,
                                arg3: number,
                                arg4: boolean,
                                arg5: {
                                    // 858 obf: bootstrap.x
                                    x: number;
                                    // 858 obf: bootstrap.y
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
                        // 858 obf: bootstrap._dyi
                        drawComponent: (
                            arg0: {
                                method_2422: () => unknown;
                                getInterfaceDrawCycle: () => unknown;
                                method_2423: (arg0: unknown) => void;
                                method_2424: () => { x: number; y: number; w: number; h: number };
                                drawComponentList: (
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
                                // 858 obf: bootstrap._cpb
                                mainLogicManager: typeof MainLogicManager;
                                // 858 obf: bootstrap._bxu
                                field_1434: typeof GameStateManager;
                                // 858 obf: bootstrap._bg
                                field_33: {
                                    pushViewportClipping: () => void;
                                    field_930: {
                                        method_486: () => void;
                                        method_979: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    cliprectLeft: number;
                                    clipRectTop: number;
                                    clipRectRight: number;
                                    clipRectBottom: number;
                                    disableDepth: () => void;
                                    enableDepth: () => void;
                                    popViewportClipping: () => void;
                                };
                                // 858 obf: bootstrap._cmi
                                sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                                // 858 obf: bootstrap._cpr
                                mapOverlayManager: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1421: () => boolean },
                                        arg2: { x: number; y: number; w: number; h: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 858 obf: bootstrap._cmj
                                field_2011: {
                                    mainDraw: (
                                        arg0: { getFirst: () => unknown; getNext: () => unknown },
                                        arg1: { getFirst: () => unknown; getNext: () => unknown },
                                        arg2: { x: number; y: number; w: number; h: number }
                                    ) => void;
                                };
                                // 858 obf: bootstrap._cod
                                playerList: { getFirst: () => unknown; getNext: () => unknown };
                                // 858 obf: bootstrap._od
                                npcList: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 858 obf: bootstrap._bw
                        method_1463: () => boolean;

                        // 858 obf: bootstrap._hoq
                        updateContent: (
                            arg0: {
                                updateInterface: (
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
                                // 858 obf: bootstrap._cof
                                miniMenu: {
                                    isOpen: () => unknown;
                                    method_2425: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                    method_2426: (arg0: { x: unknown; z: unknown }) => void;
                                };
                                // 858 obf: bootstrap._cpb
                                mainLogicManager: typeof MainLogicManager;
                                // 858 obf: bootstrap._cmi
                                sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                                // 858 obf: bootstrap._cpr
                                mapOverlayManager: {
                                    method_2427: (arg0: number, arg1: number, arg2: number) => { level: unknown; x: unknown; z: unknown };
                                };

                                // 858 obf: bootstrap._cll
                                getUserDetails: () => { method_1970: () => number };
                                // 858 obf: bootstrap._cpg
                                console: { method_2428: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 858 obf: bootstrap._cpt
                                interfaceManager: {
                                    method_2429: (arg0: { level: unknown; x: unknown; z: unknown } | undefined) => void;
                                    method_2430: (arg0: boolean) => void;
                                    method_2431: (arg0: boolean) => void;
                                    method_2432: () => { x: unknown; z: unknown };
                                    method_2433: () => boolean;
                                    method_2434: () => boolean;
                                    method_2435: (arg0: boolean) => void;
                                };
                                // 858 obf: bootstrap._cod
                                playerList: { getFirst: () => unknown; getNext: () => unknown };
                                // 858 obf: bootstrap._of
                                scriptRunner: {
                                    runTriggerPathingEntity: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { getSlotID: () => unknown; method_1922: () => unknown; method_1923: () => unknown }
                                            | {
                                                  method_2436: () => unknown;
                                                  getSlotID: () => unknown;
                                                  method_1922: () => unknown;
                                                  method_1923: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 858 obf: bootstrap._od
                                npcList: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 858 obf: bootstrap.x
                                x: number;
                                // 858 obf: bootstrap.y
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

    arg0.method_1463 = (): boolean => true;

    arg0.updateContent = function updateContent(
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
        if (arg4 && !arg1.miniMenu.isOpen()) {
            const var1 = arg1.mainLogicManager.method_2343().method_2291();
            let var2 =
                (
                    this as {
                        // 858 obf: bootstrap._dyi
                        drawComponent: (
                            arg0: {
                                method_2422: () => unknown;
                                getInterfaceDrawCycle: () => unknown;
                                method_2423: (arg0: unknown) => void;
                                method_2424: () => { x: number; y: number; w: number; h: number };
                                drawComponentList: (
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
                                // 858 obf: bootstrap._cpb
                                mainLogicManager: typeof MainLogicManager;
                                // 858 obf: bootstrap._bxu
                                field_1434: typeof GameStateManager;
                                // 858 obf: bootstrap._bg
                                field_33: {
                                    pushViewportClipping: () => void;
                                    field_930: {
                                        method_486: () => void;
                                        method_979: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    cliprectLeft: number;
                                    clipRectTop: number;
                                    clipRectRight: number;
                                    clipRectBottom: number;
                                    disableDepth: () => void;
                                    enableDepth: () => void;
                                    popViewportClipping: () => void;
                                };
                                // 858 obf: bootstrap._cmi
                                sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                                // 858 obf: bootstrap._cpr
                                mapOverlayManager: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1421: () => boolean },
                                        arg2: { x: number; y: number; w: number; h: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 858 obf: bootstrap._cmj
                                field_2011: {
                                    mainDraw: (
                                        arg0: { getFirst: () => unknown; getNext: () => unknown },
                                        arg1: { getFirst: () => unknown; getNext: () => unknown },
                                        arg2: { x: number; y: number; w: number; h: number }
                                    ) => void;
                                };
                                // 858 obf: bootstrap._cod
                                playerList: { getFirst: () => unknown; getNext: () => unknown };
                                // 858 obf: bootstrap._od
                                npcList: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 858 obf: bootstrap._bw
                        method_1463: () => boolean;

                        // 858 obf: bootstrap._hoq
                        updateContent: (
                            arg0: {
                                updateInterface: (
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
                                // 858 obf: bootstrap._cof
                                miniMenu: {
                                    isOpen: () => unknown;
                                    method_2425: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                    method_2426: (arg0: { x: unknown; z: unknown }) => void;
                                };
                                // 858 obf: bootstrap._cpb
                                mainLogicManager: typeof MainLogicManager;
                                // 858 obf: bootstrap._cmi
                                sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                                // 858 obf: bootstrap._cpr
                                mapOverlayManager: {
                                    method_2427: (arg0: number, arg1: number, arg2: number) => { level: unknown; x: unknown; z: unknown };
                                };

                                // 858 obf: bootstrap._cll
                                getUserDetails: () => { method_1970: () => number };
                                // 858 obf: bootstrap._cpg
                                console: { method_2428: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 858 obf: bootstrap._cpt
                                interfaceManager: {
                                    method_2429: (arg0: { level: unknown; x: unknown; z: unknown } | undefined) => void;
                                    method_2430: (arg0: boolean) => void;
                                    method_2431: (arg0: boolean) => void;
                                    method_2432: () => { x: unknown; z: unknown };
                                    method_2433: () => boolean;
                                    method_2434: () => boolean;
                                    method_2435: (arg0: boolean) => void;
                                };
                                // 858 obf: bootstrap._cod
                                playerList: { getFirst: () => unknown; getNext: () => unknown };
                                // 858 obf: bootstrap._of
                                scriptRunner: {
                                    runTriggerPathingEntity: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { getSlotID: () => unknown; method_1922: () => unknown; method_1923: () => unknown }
                                            | {
                                                  method_2436: () => unknown;
                                                  getSlotID: () => unknown;
                                                  method_1922: () => unknown;
                                                  method_1923: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 858 obf: bootstrap._od
                                npcList: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 858 obf: bootstrap.x
                                x: number;
                                // 858 obf: bootstrap.y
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
                        // 858 obf: bootstrap._dyi
                        drawComponent: (
                            arg0: {
                                method_2422: () => unknown;
                                getInterfaceDrawCycle: () => unknown;
                                method_2423: (arg0: unknown) => void;
                                method_2424: () => { x: number; y: number; w: number; h: number };
                                drawComponentList: (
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
                                // 858 obf: bootstrap._cpb
                                mainLogicManager: typeof MainLogicManager;
                                // 858 obf: bootstrap._bxu
                                field_1434: typeof GameStateManager;
                                // 858 obf: bootstrap._bg
                                field_33: {
                                    pushViewportClipping: () => void;
                                    field_930: {
                                        method_486: () => void;
                                        method_979: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    cliprectLeft: number;
                                    clipRectTop: number;
                                    clipRectRight: number;
                                    clipRectBottom: number;
                                    disableDepth: () => void;
                                    enableDepth: () => void;
                                    popViewportClipping: () => void;
                                };
                                // 858 obf: bootstrap._cmi
                                sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                                // 858 obf: bootstrap._cpr
                                mapOverlayManager: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1421: () => boolean },
                                        arg2: { x: number; y: number; w: number; h: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 858 obf: bootstrap._cmj
                                field_2011: {
                                    mainDraw: (
                                        arg0: { getFirst: () => unknown; getNext: () => unknown },
                                        arg1: { getFirst: () => unknown; getNext: () => unknown },
                                        arg2: { x: number; y: number; w: number; h: number }
                                    ) => void;
                                };
                                // 858 obf: bootstrap._cod
                                playerList: { getFirst: () => unknown; getNext: () => unknown };
                                // 858 obf: bootstrap._od
                                npcList: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 858 obf: bootstrap._bw
                        method_1463: () => boolean;

                        // 858 obf: bootstrap._hoq
                        updateContent: (
                            arg0: {
                                updateInterface: (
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
                                // 858 obf: bootstrap._cof
                                miniMenu: {
                                    isOpen: () => unknown;
                                    method_2425: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                    method_2426: (arg0: { x: unknown; z: unknown }) => void;
                                };
                                // 858 obf: bootstrap._cpb
                                mainLogicManager: typeof MainLogicManager;
                                // 858 obf: bootstrap._cmi
                                sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                                // 858 obf: bootstrap._cpr
                                mapOverlayManager: {
                                    method_2427: (arg0: number, arg1: number, arg2: number) => { level: unknown; x: unknown; z: unknown };
                                };

                                // 858 obf: bootstrap._cll
                                getUserDetails: () => { method_1970: () => number };
                                // 858 obf: bootstrap._cpg
                                console: { method_2428: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 858 obf: bootstrap._cpt
                                interfaceManager: {
                                    method_2429: (arg0: { level: unknown; x: unknown; z: unknown } | undefined) => void;
                                    method_2430: (arg0: boolean) => void;
                                    method_2431: (arg0: boolean) => void;
                                    method_2432: () => { x: unknown; z: unknown };
                                    method_2433: () => boolean;
                                    method_2434: () => boolean;
                                    method_2435: (arg0: boolean) => void;
                                };
                                // 858 obf: bootstrap._cod
                                playerList: { getFirst: () => unknown; getNext: () => unknown };
                                // 858 obf: bootstrap._of
                                scriptRunner: {
                                    runTriggerPathingEntity: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { getSlotID: () => unknown; method_1922: () => unknown; method_1923: () => unknown }
                                            | {
                                                  method_2436: () => unknown;
                                                  getSlotID: () => unknown;
                                                  method_1922: () => unknown;
                                                  method_1923: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 858 obf: bootstrap._od
                                npcList: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 858 obf: bootstrap.x
                                x: number;
                                // 858 obf: bootstrap.y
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
            arg1.miniMenu.method_2425(
                arg5.x - (arg2 + var2 / 2),
                arg5.y - (arg3 + var3 / 2),
                (
                    this as {
                        // 858 obf: bootstrap._dyi
                        drawComponent: (
                            arg0: {
                                method_2422: () => unknown;
                                getInterfaceDrawCycle: () => unknown;
                                method_2423: (arg0: unknown) => void;
                                method_2424: () => { x: number; y: number; w: number; h: number };
                                drawComponentList: (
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
                                // 858 obf: bootstrap._cpb
                                mainLogicManager: typeof MainLogicManager;
                                // 858 obf: bootstrap._bxu
                                field_1434: typeof GameStateManager;
                                // 858 obf: bootstrap._bg
                                field_33: {
                                    pushViewportClipping: () => void;
                                    field_930: {
                                        method_486: () => void;
                                        method_979: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    cliprectLeft: number;
                                    clipRectTop: number;
                                    clipRectRight: number;
                                    clipRectBottom: number;
                                    disableDepth: () => void;
                                    enableDepth: () => void;
                                    popViewportClipping: () => void;
                                };
                                // 858 obf: bootstrap._cmi
                                sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                                // 858 obf: bootstrap._cpr
                                mapOverlayManager: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1421: () => boolean },
                                        arg2: { x: number; y: number; w: number; h: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 858 obf: bootstrap._cmj
                                field_2011: {
                                    mainDraw: (
                                        arg0: { getFirst: () => unknown; getNext: () => unknown },
                                        arg1: { getFirst: () => unknown; getNext: () => unknown },
                                        arg2: { x: number; y: number; w: number; h: number }
                                    ) => void;
                                };
                                // 858 obf: bootstrap._cod
                                playerList: { getFirst: () => unknown; getNext: () => unknown };
                                // 858 obf: bootstrap._od
                                npcList: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 858 obf: bootstrap._bw
                        method_1463: () => boolean;

                        // 858 obf: bootstrap._hoq
                        updateContent: (
                            arg0: {
                                updateInterface: (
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
                                // 858 obf: bootstrap._cof
                                miniMenu: {
                                    isOpen: () => unknown;
                                    method_2425: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                    method_2426: (arg0: { x: unknown; z: unknown }) => void;
                                };
                                // 858 obf: bootstrap._cpb
                                mainLogicManager: typeof MainLogicManager;
                                // 858 obf: bootstrap._cmi
                                sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                                // 858 obf: bootstrap._cpr
                                mapOverlayManager: {
                                    method_2427: (arg0: number, arg1: number, arg2: number) => { level: unknown; x: unknown; z: unknown };
                                };

                                // 858 obf: bootstrap._cll
                                getUserDetails: () => { method_1970: () => number };
                                // 858 obf: bootstrap._cpg
                                console: { method_2428: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 858 obf: bootstrap._cpt
                                interfaceManager: {
                                    method_2429: (arg0: { level: unknown; x: unknown; z: unknown } | undefined) => void;
                                    method_2430: (arg0: boolean) => void;
                                    method_2431: (arg0: boolean) => void;
                                    method_2432: () => { x: unknown; z: unknown };
                                    method_2433: () => boolean;
                                    method_2434: () => boolean;
                                    method_2435: (arg0: boolean) => void;
                                };
                                // 858 obf: bootstrap._cod
                                playerList: { getFirst: () => unknown; getNext: () => unknown };
                                // 858 obf: bootstrap._of
                                scriptRunner: {
                                    runTriggerPathingEntity: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { getSlotID: () => unknown; method_1922: () => unknown; method_1923: () => unknown }
                                            | {
                                                  method_2436: () => unknown;
                                                  getSlotID: () => unknown;
                                                  method_1922: () => unknown;
                                                  method_1923: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 858 obf: bootstrap._od
                                npcList: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 858 obf: bootstrap.x
                                x: number;
                                // 858 obf: bootstrap.y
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
                        // 858 obf: bootstrap._dyi
                        drawComponent: (
                            arg0: {
                                method_2422: () => unknown;
                                getInterfaceDrawCycle: () => unknown;
                                method_2423: (arg0: unknown) => void;
                                method_2424: () => { x: number; y: number; w: number; h: number };
                                drawComponentList: (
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
                                // 858 obf: bootstrap._cpb
                                mainLogicManager: typeof MainLogicManager;
                                // 858 obf: bootstrap._bxu
                                field_1434: typeof GameStateManager;
                                // 858 obf: bootstrap._bg
                                field_33: {
                                    pushViewportClipping: () => void;
                                    field_930: {
                                        method_486: () => void;
                                        method_979: (
                                            arg0: number,
                                            arg1: number,
                                            arg2: unknown,
                                            arg3: unknown,
                                            arg4: number,
                                            arg5: boolean
                                        ) => void;
                                    };
                                    cliprectLeft: number;
                                    clipRectTop: number;
                                    clipRectRight: number;
                                    clipRectBottom: number;
                                    disableDepth: () => void;
                                    enableDepth: () => void;
                                    popViewportClipping: () => void;
                                };
                                // 858 obf: bootstrap._cmi
                                sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                                // 858 obf: bootstrap._cpr
                                mapOverlayManager: {
                                    mainDraw: (
                                        arg0: unknown,
                                        arg1: { method_1421: () => boolean },
                                        arg2: { x: number; y: number; w: number; h: number },
                                        arg3: number,
                                        arg4: number
                                    ) => void;
                                };
                                // 858 obf: bootstrap._cmj
                                field_2011: {
                                    mainDraw: (
                                        arg0: { getFirst: () => unknown; getNext: () => unknown },
                                        arg1: { getFirst: () => unknown; getNext: () => unknown },
                                        arg2: { x: number; y: number; w: number; h: number }
                                    ) => void;
                                };
                                // 858 obf: bootstrap._cod
                                playerList: { getFirst: () => unknown; getNext: () => unknown };
                                // 858 obf: bootstrap._od
                                npcList: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;

                        // 858 obf: bootstrap._bw
                        method_1463: () => boolean;

                        // 858 obf: bootstrap._hoq
                        updateContent: (
                            arg0: {
                                updateInterface: (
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
                                // 858 obf: bootstrap._cof
                                miniMenu: {
                                    isOpen: () => unknown;
                                    method_2425: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                    method_2426: (arg0: { x: unknown; z: unknown }) => void;
                                };
                                // 858 obf: bootstrap._cpb
                                mainLogicManager: typeof MainLogicManager;
                                // 858 obf: bootstrap._cmi
                                sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                                // 858 obf: bootstrap._cpr
                                mapOverlayManager: {
                                    method_2427: (arg0: number, arg1: number, arg2: number) => { level: unknown; x: unknown; z: unknown };
                                };

                                // 858 obf: bootstrap._cll
                                getUserDetails: () => { method_1970: () => number };
                                // 858 obf: bootstrap._cpg
                                console: { method_2428: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                                // 858 obf: bootstrap._cpt
                                interfaceManager: {
                                    method_2429: (arg0: { level: unknown; x: unknown; z: unknown } | undefined) => void;
                                    method_2430: (arg0: boolean) => void;
                                    method_2431: (arg0: boolean) => void;
                                    method_2432: () => { x: unknown; z: unknown };
                                    method_2433: () => boolean;
                                    method_2434: () => boolean;
                                    method_2435: (arg0: boolean) => void;
                                };
                                // 858 obf: bootstrap._cod
                                playerList: { getFirst: () => unknown; getNext: () => unknown };
                                // 858 obf: bootstrap._of
                                scriptRunner: {
                                    runTriggerPathingEntity: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3:
                                            | { getSlotID: () => unknown; method_1922: () => unknown; method_1923: () => unknown }
                                            | {
                                                  method_2436: () => unknown;
                                                  getSlotID: () => unknown;
                                                  method_1922: () => unknown;
                                                  method_1923: () => unknown;
                                              },
                                        arg4: unknown
                                    ) => void;
                                };
                                // 858 obf: bootstrap._od
                                npcList: { getFirst: () => unknown; getNext: () => unknown };
                            },
                            arg2: number,
                            arg3: number,
                            arg4: boolean,
                            arg5: {
                                // 858 obf: bootstrap.x
                                x: number;
                                // 858 obf: bootstrap.y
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
                    // 858 obf: bootstrap._dyi
                    drawComponent: (
                        arg0: {
                            method_2422: () => unknown;
                            getInterfaceDrawCycle: () => unknown;
                            method_2423: (arg0: unknown) => void;
                            method_2424: () => { x: number; y: number; w: number; h: number };
                            drawComponentList: (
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
                            // 858 obf: bootstrap._cpb
                            mainLogicManager: typeof MainLogicManager;
                            // 858 obf: bootstrap._bxu
                            field_1434: typeof GameStateManager;
                            // 858 obf: bootstrap._bg
                            field_33: {
                                pushViewportClipping: () => void;
                                field_930: {
                                    method_486: () => void;
                                    method_979: (
                                        arg0: number,
                                        arg1: number,
                                        arg2: unknown,
                                        arg3: unknown,
                                        arg4: number,
                                        arg5: boolean
                                    ) => void;
                                };
                                cliprectLeft: number;
                                clipRectTop: number;
                                clipRectRight: number;
                                clipRectBottom: number;
                                disableDepth: () => void;
                                enableDepth: () => void;
                                popViewportClipping: () => void;
                            };
                            // 858 obf: bootstrap._cmi
                            sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                            // 858 obf: bootstrap._cpr
                            mapOverlayManager: {
                                mainDraw: (
                                    arg0: unknown,
                                    arg1: { method_1421: () => boolean },
                                    arg2: { x: number; y: number; w: number; h: number },
                                    arg3: number,
                                    arg4: number
                                ) => void;
                            };
                            // 858 obf: bootstrap._cmj
                            field_2011: {
                                mainDraw: (
                                    arg0: { getFirst: () => unknown; getNext: () => unknown },
                                    arg1: { getFirst: () => unknown; getNext: () => unknown },
                                    arg2: { x: number; y: number; w: number; h: number }
                                ) => void;
                            };
                            // 858 obf: bootstrap._cod
                            playerList: { getFirst: () => unknown; getNext: () => unknown };
                            // 858 obf: bootstrap._od
                            npcList: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;

                    // 858 obf: bootstrap._bw
                    method_1463: () => boolean;

                    // 858 obf: bootstrap._hoq
                    updateContent: (
                        arg0: {
                            updateInterface: (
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
                            // 858 obf: bootstrap._cof
                            miniMenu: {
                                isOpen: () => unknown;
                                method_2425: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                method_2426: (arg0: { x: unknown; z: unknown }) => void;
                            };
                            // 858 obf: bootstrap._cpb
                            mainLogicManager: typeof MainLogicManager;
                            // 858 obf: bootstrap._cmi
                            sceneManager: { getActiveWorld: () => { method_1421: () => boolean } };
                            // 858 obf: bootstrap._cpr
                            mapOverlayManager: {
                                method_2427: (arg0: number, arg1: number, arg2: number) => { level: unknown; x: unknown; z: unknown };
                            };

                            // 858 obf: bootstrap._cll
                            getUserDetails: () => { method_1970: () => number };
                            // 858 obf: bootstrap._cpg
                            console: { method_2428: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
                            // 858 obf: bootstrap._cpt
                            interfaceManager: {
                                method_2429: (arg0: { level: unknown; x: unknown; z: unknown } | undefined) => void;
                                method_2430: (arg0: boolean) => void;
                                method_2431: (arg0: boolean) => void;
                                method_2432: () => { x: unknown; z: unknown };
                                method_2433: () => boolean;
                                method_2434: () => boolean;
                                method_2435: (arg0: boolean) => void;
                            };
                            // 858 obf: bootstrap._cod
                            playerList: { getFirst: () => unknown; getNext: () => unknown };
                            // 858 obf: bootstrap._of
                            scriptRunner: {
                                runTriggerPathingEntity: (
                                    arg0: unknown,
                                    arg1: unknown,
                                    arg2: number,
                                    arg3:
                                        | { getSlotID: () => unknown; method_1922: () => unknown; method_1923: () => unknown }
                                        | {
                                              method_2436: () => unknown;
                                              getSlotID: () => unknown;
                                              method_1922: () => unknown;
                                              method_1923: () => unknown;
                                          },
                                    arg4: unknown
                                ) => void;
                            };
                            // 858 obf: bootstrap._od
                            npcList: { getFirst: () => unknown; getNext: () => unknown };
                        },
                        arg2: number,
                        arg3: number,
                        arg4: boolean,
                        arg5: {
                            // 858 obf: bootstrap.x
                            x: number;
                            // 858 obf: bootstrap.y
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
                } & { getClientCode: () => number }
            ).getClientCode() === ComponentClientCode.CLIENTCODE_3DVIEW
        ) {
            const var4 = arg1.sceneManager.getActiveWorld();
            if (var4 !== null && var4.method_1421()) {
                const var5: {
                    // 858 obf: bootstrap.level
                    level: unknown;
                    // 858 obf: bootstrap.x
                    x: unknown;
                    // 858 obf: bootstrap._bnu
                    z: unknown;
                } = arg1.mapOverlayManager.method_2427(arg5.x - arg2, arg5.y - arg3, 0);
                if (arg6) {
                    if (var4 !== null && var4.method_1421()) {
                        if (arg1.getUserDetails().method_1970() > 0 && Keyboard.isLeftControlDown()) {
                            if (var5 !== undefined) {
                                arg1.console.method_2428(var5.level, var5.x, var5.z);
                            }
                        } else {
                            arg1.interfaceManager.method_2429(var5);
                            arg1.interfaceManager.method_2430(true);
                        }
                    }
                    arg1.interfaceManager.method_2431(true);
                    return;
                }
                const var6 = arg1.interfaceManager.method_2432();
                const var7 = arg1.interfaceManager.method_2433();
                const var8 = arg1.interfaceManager.method_2434();
                if (arg7 && (var8 || var7) && var6 !== undefined && var5 !== undefined) {
                    if (var5.x !== var6.x || var5.z !== var6.z) {
                        arg1.interfaceManager.method_2435(true);
                    }
                }
                if (!arg7 && var8 && !var7) {
                    arg1.miniMenu.method_2426(var6);
                }
                if (!arg7) {
                    arg1.interfaceManager.method_2431(false);
                    arg1.interfaceManager.method_2435(false);
                    arg1.interfaceManager.method_2429(undefined);
                }
            }
        }
        for (let var9 = arg1.playerList.getFirst(); var9 !== undefined; var9 = arg1.playerList.getNext()) {
            arg1.scriptRunner.runTriggerPathingEntity(
                ClientTriggerType.PROCESS_PLAYER,
                -1,
                -1,
                var9 as
                    | { getSlotID: () => unknown; method_1922: () => unknown; method_1923: () => unknown }
                    | { method_2436: () => unknown; getSlotID: () => unknown; method_1922: () => unknown; method_1923: () => unknown },
                (var9 as typeof var9 & { getSlotID: () => unknown }).getSlotID()
            );
            if ((var9 as typeof var9 & { method_1922: () => unknown }).method_1922()) {
                const var10: {
                    // 858 obf: bootstrap._lin
                    getTopLevelComponents: () => unknown;
                } = (
                    var9 as typeof var9 & {
                        method_1923: () => InterfaceDefinition;
                    }
                ).method_1923();
                arg0.updateInterface(var10, var10.getTopLevelComponents(), arg8, arg9, arg10, arg11, arg12, arg13, arg5);
            }
        }
        for (let var11 = arg1.npcList.getFirst(); var11 !== undefined; var11 = arg1.npcList.getNext()) {
            arg1.scriptRunner.runTriggerPathingEntity(
                ClientTriggerType.PROCESS_NPC,
                (var11 as typeof var11 & { method_2436: () => unknown }).method_2436(),
                -1,
                var11 as
                    | { getSlotID: () => unknown; method_1922: () => unknown; method_1923: () => unknown }
                    | { method_2436: () => unknown; getSlotID: () => unknown; method_1922: () => unknown; method_1923: () => unknown },
                (var11 as typeof var11 & { getSlotID: () => unknown }).getSlotID()
            );
            if ((var11 as typeof var11 & { method_1922: () => unknown }).method_1922()) {
                const var12: {
                    // 858 obf: bootstrap._lin
                    getTopLevelComponents: () => unknown;
                } = (
                    var11 as typeof var11 & {
                        method_1923: () => InterfaceDefinition;
                    }
                ).method_1923();
                arg0.updateInterface(var12, var12.getTopLevelComponents(), arg8, arg9, arg10, arg11, arg12, arg13, arg5);
            }
        }
    };
};
