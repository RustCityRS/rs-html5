import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import { ModeWhere } from '../../../constants/ModeWhere';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../graphics/runetek7/fonts/TextAlignment';
import { HardCodedSprites } from '../../draw/HardCodedSprites';

// 858 obf: bootstrap.bce.c
// 858 obf: bootstrap.bce
export class ClientDebugOverlay {
    // Candidate method: _bf = init
    // 858 obf: bootstrap.bce.a
    static #field_5055: {
        // 858 obf: bootstrap.clientParameters
        clientParameters: { MODEWHERE: { value: unknown } };
        // 858 obf: bootstrap._cmh
        field_1582: { method_904: (arg0: number) => { method_883: () => { method_884: unknown } | { method_890: unknown } } };
        // 858 obf: bootstrap._bi
        js5ResourceProvider: { method_709: () => string };
        // 858 obf: bootstrap._cqp
        field_2144: { method_709: () => string };
        // 858 obf: bootstrap._cpb
        mainLogicManager: typeof MainLogicManager;
    };

    // 858 obf: bootstrap.bce.q
    static #field_5056 = false;

    // 858 obf: bootstrap.bce.k
    static #field_5057 = 0;

    // 858 obf: bootstrap.bce.g
    static #field_5058 = 0;

    // 858 obf: bootstrap.bce.i
    static #field_5059 = 0;

    // 858 obf: bootstrap.bce.o
    static #field_5060 = 0;

    // 858 obf: bootstrap.bce.n
    static #field_5061 = 'Disconnected';

    // 858 obf: bootstrap.bce.m
    static #field_5062 = 'Disconnected';

    // 858 obf: bootstrap.bce.j
    static #field_5063 = 'Disconnected';

    // 858 obf: bootstrap.bce.h
    static #field_5064 = 'Disconnected';

    // 858 obf: bootstrap.bce.e
    static #field_5065 = '100%';

    // 858 obf: bootstrap.bce.d
    static #field_5066 = 0;

    // 858 obf: bootstrap.bce.b
    static #field_5067 = 0;

    private constructor() {}

    // 858 obf: bootstrap.bce._oax
    static setOpen(arg0: boolean): void {
        ClientDebugOverlay.#field_5056 = arg0;
    }

    // 858 obf: bootstrap.bce._oay
    static toggleOpen(): void {
        ClientDebugOverlay.#field_5056 = !ClientDebugOverlay.#field_5056;
    }

    // 858 obf: bootstrap.bce._oaz
    static method_2438(): boolean {
        return ClientDebugOverlay.#field_5056;
    }

    // 858 obf: bootstrap.bce._obc
    static setWorldActivity(arg0: string): void {
        ClientDebugOverlay.#field_5061 = arg0;
    }

    // 858 obf: bootstrap.bce._obd
    static setLobbyActivity(arg0: string): void {
        ClientDebugOverlay.#field_5062 = arg0;
    }

    // 858 obf: bootstrap.bce._obe
    static method_2804(arg0: string): void {
        ClientDebugOverlay.#field_5063 = arg0;
    }

    // 858 obf: bootstrap.bce._bf
    static method_7(arg0: {
        // 858 obf: bootstrap.clientParameters
        clientParameters: { MODEWHERE: { value: unknown } };
        // 858 obf: bootstrap._cmh
        field_1582: { method_904: (arg0: number) => { method_883: () => { method_884: unknown } | { method_890: unknown } } };
        // 858 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 858 obf: bootstrap._cqp
        field_2144: { method_709: () => string };
        // 858 obf: bootstrap._cpb
        mainLogicManager: typeof MainLogicManager;
    }): void {
        ClientDebugOverlay.#field_5055 = arg0;
        ClientDebugOverlay.#field_5056 =
            ClientDebugOverlay.#field_5055.clientParameters.MODEWHERE.value !== ModeWhere.LIVE &&
            ClientDebugOverlay.#field_5055.clientParameters.MODEWHERE.value !== ModeWhere.DEMO;
    }

    // 858 obf: bootstrap.bce._jdc
    static setPos(arg0: number, arg1: number): void {
        ClientDebugOverlay.#field_5066 = arg0;
        ClientDebugOverlay.#field_5067 = arg1 + 15;
    }

    // 858 obf: bootstrap.bce._il
    static mainDraw(): undefined {
        if (!ClientDebugOverlay.#field_5056) {
            return;
        }
        const var1 = 2;
        const var2 = HardCodedSprites.field_1435.field_1437.groupId;
        if (var2 === -1) {
            return;
        }
        const var3 = ClientDebugOverlay.#field_5055.field_1582.method_904(var2);
        if (var3 === null) {
            return;
        }
        const var4 =
            (var3.method_883() as ({ method_884: unknown } | { method_890: unknown }) & { method_884: () => number }).method_884() +
            (var3.method_883() as ({ method_884: unknown } | { method_890: unknown }) & { method_890: () => number }).method_890();
        let var5 = ClientDebugOverlay.#field_5067;
        let var6 = 'FPS : ' + ClientDebugOverlay.#field_5057;
        (
            FontRenderer.method_893 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_883: () => { method_884: () => unknown };
                    method_885: () => unknown;
                    method_886: (arg0: number) => unknown;
                    method_887: (
                        arg0: number,
                        arg1: number
                    ) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };
                    method_888: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_893
        )(
            var6,
            ClientDebugOverlay.#field_5066,
            var5,
            var3 as {
                method_883: () => { method_884: () => unknown };
                method_885: () => unknown;
                method_886: (arg0: number) => unknown;
                method_887: (
                    arg0: number,
                    arg1: number
                ) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };
                method_888: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_896 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_896)(var6, var3),
            TextAlignment.field_921,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        if (GameShell.method_869() > 0) {
            var6 =
                (GameShell.method_868() ? 'Filtered FPS' : 'FPS') +
                ' over ' +
                GameShell.method_869() +
                ' seconds: Min: ' +
                ClientDebugOverlay.#field_5058 +
                ', Max: ' +
                ClientDebugOverlay.#field_5059 +
                ', Mean: ' +
                ClientDebugOverlay.#field_5060;
            (
                FontRenderer.method_893 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: {
                        method_883: () => { method_884: () => unknown };
                        method_885: () => unknown;
                        method_886: (arg0: number) => unknown;
                        method_887: (
                            arg0: number,
                            arg1: number
                        ) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };
                        method_888: (arg0: number) => { left: number; top: number };
                    },
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number
                ) => void) &
                    typeof FontRenderer.method_893
            )(
                var6,
                ClientDebugOverlay.#field_5066,
                var5,
                var3 as {
                    method_883: () => { method_884: () => unknown };
                    method_885: () => unknown;
                    method_886: (arg0: number) => unknown;
                    method_887: (
                        arg0: number,
                        arg1: number
                    ) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };
                    method_888: (arg0: number) => { left: number; top: number };
                },
                (FontRenderer.method_896 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_896)(var6, var3),
                TextAlignment.field_921,
                0xffff00ff,
                255
            );
            var5 += var4 + var1;
        }
        var6 = 'Game : ' + ClientDebugOverlay.#field_5061;
        (
            FontRenderer.method_893 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_883: () => { method_884: () => unknown };
                    method_885: () => unknown;
                    method_886: (arg0: number) => unknown;
                    method_887: (
                        arg0: number,
                        arg1: number
                    ) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };
                    method_888: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_893
        )(
            var6,
            ClientDebugOverlay.#field_5066,
            var5,
            var3 as {
                method_883: () => { method_884: () => unknown };
                method_885: () => unknown;
                method_886: (arg0: number) => unknown;
                method_887: (
                    arg0: number,
                    arg1: number
                ) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };
                method_888: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_896 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_896)(var6, var3),
            TextAlignment.field_921,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Lobby : ' + ClientDebugOverlay.#field_5062;
        (
            FontRenderer.method_893 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_883: () => { method_884: () => unknown };
                    method_885: () => unknown;
                    method_886: (arg0: number) => unknown;
                    method_887: (
                        arg0: number,
                        arg1: number
                    ) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };
                    method_888: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_893
        )(
            var6,
            ClientDebugOverlay.#field_5066,
            var5,
            var3 as {
                method_883: () => { method_884: () => unknown };
                method_885: () => unknown;
                method_886: (arg0: number) => unknown;
                method_887: (
                    arg0: number,
                    arg1: number
                ) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };
                method_888: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_896 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_896)(var6, var3),
            TextAlignment.field_921,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Cache : ' + ClientDebugOverlay.#field_5063;
        (
            FontRenderer.method_893 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_883: () => { method_884: () => unknown };
                    method_885: () => unknown;
                    method_886: (arg0: number) => unknown;
                    method_887: (
                        arg0: number,
                        arg1: number
                    ) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };
                    method_888: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_893
        )(
            var6,
            ClientDebugOverlay.#field_5066,
            var5,
            var3 as {
                method_883: () => { method_884: () => unknown };
                method_885: () => unknown;
                method_886: (arg0: number) => unknown;
                method_887: (
                    arg0: number,
                    arg1: number
                ) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };
                method_888: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_896 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_896)(var6, var3),
            TextAlignment.field_921,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Preload : ' + ClientDebugOverlay.#field_5064;
        (
            FontRenderer.method_893 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_883: () => { method_884: () => unknown };
                    method_885: () => unknown;
                    method_886: (arg0: number) => unknown;
                    method_887: (
                        arg0: number,
                        arg1: number
                    ) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };
                    method_888: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_893
        )(
            var6,
            ClientDebugOverlay.#field_5066,
            var5,
            var3 as {
                method_883: () => { method_884: () => unknown };
                method_885: () => unknown;
                method_886: (arg0: number) => unknown;
                method_887: (
                    arg0: number,
                    arg1: number
                ) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };
                method_888: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_896 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_896)(var6, var3),
            TextAlignment.field_921,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Build state : ' + ClientDebugOverlay.#field_5065;
        let var7 = 0xffff00ff;
        if (ClientDebugOverlay.#field_5065 !== '100%') {
            var7 = 0xff0000ff;
        }
        (
            FontRenderer.method_893 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_883: () => { method_884: () => unknown };
                    method_885: () => unknown;
                    method_886: (arg0: number) => unknown;
                    method_887: (
                        arg0: number,
                        arg1: number
                    ) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };
                    method_888: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_893
        )(
            var6,
            ClientDebugOverlay.#field_5066,
            var5,
            var3 as {
                method_883: () => { method_884: () => unknown };
                method_885: () => unknown;
                method_886: (arg0: number) => unknown;
                method_887: (
                    arg0: number,
                    arg1: number
                ) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };
                method_888: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_896 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_896)(var6, var3),
            TextAlignment.field_921,
            var7,
            255
        );
    }

    // 858 obf: bootstrap.bce._rv
    static mainLogic(): undefined {
        if (!ClientDebugOverlay.#field_5056) {
            return;
        }
        ClientDebugOverlay.#field_5057 = Math.floor(GameShell.getFPS());
        ClientDebugOverlay.#field_5060 = Math.floor(GameShell.getMeanFPS()!);
        ClientDebugOverlay.#field_5058 = Math.floor(GameShell.getMinFPS()!);
        ClientDebugOverlay.#field_5059 = Math.floor(GameShell.getMaxFPS()!);
        ClientDebugOverlay.#field_5063 = ClientDebugOverlay.#field_5055.js5ResourceProvider.method_709();
        ClientDebugOverlay.#field_5064 = ClientDebugOverlay.#field_5055.field_2144.method_709();
        ClientDebugOverlay.#field_5065 = ClientDebugOverlay.#field_5055.mainLogicManager.method_2188() + '%';
    }
}
