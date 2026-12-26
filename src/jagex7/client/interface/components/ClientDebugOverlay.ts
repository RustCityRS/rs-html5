import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import { ModeWhere } from '../../../constants/ModeWhere';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../graphics/runetek7/fonts/TextAlignment';
import { HardCodedSprites } from '../../draw/HardCodedSprites';

// 789 obf: bootstrap.cbp.f
// 789 obf: bootstrap.cbp
export class ClientDebugOverlay {
    // Candidate method: _bi = init
    // Candidate method: _rm = mainLogic
    // 789 obf: bootstrap.cbp.k
    static #field_5854: {
        // 789 obf: bootstrap.clientParameters
        clientParameters: { field_1817: { value: unknown } };
        // 789 obf: bootstrap._ckp
        field_1964: { method_924: (arg0: number) => { method_813: () => { method_814: unknown } | { method_820: unknown } } };
        // 789 obf: bootstrap._bk
        js5ResourceProvider: { method_1126: () => string };
        // 789 obf: bootstrap._cpj
        field_3254: { method_1126: () => string };
        // 789 obf: bootstrap._cnp
        field_1706: typeof MainLogicManager;
    };

    // 789 obf: bootstrap.cbp.m
    static #field_5855 = false;

    // 789 obf: bootstrap.cbp.j
    static #field_5856 = 0;

    // 789 obf: bootstrap.cbp.g
    static #field_5857 = 0;

    // 789 obf: bootstrap.cbp.h
    static #field_5858 = 0;

    // 789 obf: bootstrap.cbp.d
    static #field_5859 = 0;

    // 789 obf: bootstrap.cbp.c
    static #field_5860 = 'Disconnected';

    // 789 obf: bootstrap.cbp.b
    static #field_5861 = 'Disconnected';

    // 789 obf: bootstrap.cbp.a
    static #field_5862 = 'Disconnected';

    // 789 obf: bootstrap.cbp.o
    static #field_5863 = 'Disconnected';

    // 789 obf: bootstrap.cbp.n
    static #field_5864 = '100%';

    // 789 obf: bootstrap.cbp.i
    static #field_5865 = 0;

    // 789 obf: bootstrap.cbp.e
    static #field_5866 = 0;

    private constructor() {}

    // 789 obf: bootstrap.cbp._nqt
    static method_2830(arg0: boolean): void {
        ClientDebugOverlay.#field_5855 = arg0;
    }

    // 789 obf: bootstrap.cbp._nqu
    static method_2831(): void {
        ClientDebugOverlay.#field_5855 = !ClientDebugOverlay.#field_5855;
    }

    // 789 obf: bootstrap.cbp._nqw
    static method_2832(): boolean {
        return ClientDebugOverlay.#field_5855;
    }

    // 789 obf: bootstrap.cbp._nqx
    static setWorldActivity(arg0: string): void {
        ClientDebugOverlay.#field_5860 = arg0;
    }

    // 789 obf: bootstrap.cbp._nqy
    static setLobbyActivity(arg0: string): void {
        ClientDebugOverlay.#field_5861 = arg0;
    }

    // 789 obf: bootstrap.cbp._nqz
    static method_2833(arg0: string): void {
        ClientDebugOverlay.#field_5862 = arg0;
    }

    // 789 obf: bootstrap.cbp._bi
    static method_27(arg0: {
        // 789 obf: bootstrap.clientParameters
        clientParameters: { field_1817: { value: unknown } };
        // 789 obf: bootstrap._ckp
        field_1964: { method_924: (arg0: number) => { method_813: () => { method_814: unknown } | { method_820: unknown } } };
        // 789 obf: bootstrap._bk
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 789 obf: bootstrap._cpj
        field_3254: { method_1126: () => string };
        // 789 obf: bootstrap._cnp
        field_1706: typeof MainLogicManager;
    }): void {
        ClientDebugOverlay.#field_5854 = arg0;
        ClientDebugOverlay.#field_5855 =
            ClientDebugOverlay.#field_5854.clientParameters.field_1817.value !== ModeWhere.field_1174 &&
            ClientDebugOverlay.#field_5854.clientParameters.field_1817.value !== ModeWhere.field_1175;
    }

    // 789 obf: bootstrap.cbp._iun
    static setPos(arg0: number, arg1: number): void {
        ClientDebugOverlay.#field_5865 = arg0;
        ClientDebugOverlay.#field_5866 = arg1 + 15;
    }

    // 789 obf: bootstrap.cbp._it
    static mainDraw(): undefined {
        if (!ClientDebugOverlay.#field_5855) {
            return;
        }
        const var1 = 2;
        const var2 = (HardCodedSprites.field_1498.field_1500 as { field_480: number }).field_480;
        if (var2 === -1) {
            return;
        }
        const var3 = ClientDebugOverlay.#field_5854.field_1964.method_924(var2);
        if (var3 === null) {
            return;
        }
        const var4 =
            (var3.method_813() as ({ method_814: unknown } | { method_820: unknown }) & { method_814: () => number }).method_814() +
            (var3.method_813() as ({ method_814: unknown } | { method_820: unknown }) & { method_820: () => number }).method_820();
        let var5 = ClientDebugOverlay.#field_5866;
        let var6 = 'FPS : ' + ClientDebugOverlay.#field_5856;
        (
            FontRenderer.method_823 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_813: () => { method_814: () => unknown };
                    method_815: () => unknown;
                    method_816: (arg0: number) => unknown;
                    method_817: (
                        arg0: number,
                        arg1: number
                    ) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };
                    method_818: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_823
        )(
            var6,
            ClientDebugOverlay.#field_5865,
            var5,
            var3 as {
                method_813: () => { method_814: () => unknown };
                method_815: () => unknown;
                method_816: (arg0: number) => unknown;
                method_817: (
                    arg0: number,
                    arg1: number
                ) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };
                method_818: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_827 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_827)(var6, var3),
            TextAlignment.field_580,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        if (GameShell.method_954() > 0) {
            var6 =
                (GameShell.method_953() ? 'Filtered FPS' : 'FPS') +
                ' over ' +
                GameShell.method_954() +
                ' seconds: Min: ' +
                ClientDebugOverlay.#field_5857 +
                ', Max: ' +
                ClientDebugOverlay.#field_5858 +
                ', Mean: ' +
                ClientDebugOverlay.#field_5859;
            (
                FontRenderer.method_823 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: {
                        method_813: () => { method_814: () => unknown };
                        method_815: () => unknown;
                        method_816: (arg0: number) => unknown;
                        method_817: (
                            arg0: number,
                            arg1: number
                        ) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };
                        method_818: (arg0: number) => { left: number; top: number };
                    },
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number
                ) => void) &
                    typeof FontRenderer.method_823
            )(
                var6,
                ClientDebugOverlay.#field_5865,
                var5,
                var3 as {
                    method_813: () => { method_814: () => unknown };
                    method_815: () => unknown;
                    method_816: (arg0: number) => unknown;
                    method_817: (
                        arg0: number,
                        arg1: number
                    ) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };
                    method_818: (arg0: number) => { left: number; top: number };
                },
                (FontRenderer.method_827 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_827)(var6, var3),
                TextAlignment.field_580,
                0xffff00ff,
                255
            );
            var5 += var4 + var1;
        }
        var6 = 'Game : ' + ClientDebugOverlay.#field_5860;
        (
            FontRenderer.method_823 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_813: () => { method_814: () => unknown };
                    method_815: () => unknown;
                    method_816: (arg0: number) => unknown;
                    method_817: (
                        arg0: number,
                        arg1: number
                    ) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };
                    method_818: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_823
        )(
            var6,
            ClientDebugOverlay.#field_5865,
            var5,
            var3 as {
                method_813: () => { method_814: () => unknown };
                method_815: () => unknown;
                method_816: (arg0: number) => unknown;
                method_817: (
                    arg0: number,
                    arg1: number
                ) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };
                method_818: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_827 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_827)(var6, var3),
            TextAlignment.field_580,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Lobby : ' + ClientDebugOverlay.#field_5861;
        (
            FontRenderer.method_823 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_813: () => { method_814: () => unknown };
                    method_815: () => unknown;
                    method_816: (arg0: number) => unknown;
                    method_817: (
                        arg0: number,
                        arg1: number
                    ) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };
                    method_818: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_823
        )(
            var6,
            ClientDebugOverlay.#field_5865,
            var5,
            var3 as {
                method_813: () => { method_814: () => unknown };
                method_815: () => unknown;
                method_816: (arg0: number) => unknown;
                method_817: (
                    arg0: number,
                    arg1: number
                ) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };
                method_818: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_827 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_827)(var6, var3),
            TextAlignment.field_580,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Cache : ' + ClientDebugOverlay.#field_5862;
        (
            FontRenderer.method_823 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_813: () => { method_814: () => unknown };
                    method_815: () => unknown;
                    method_816: (arg0: number) => unknown;
                    method_817: (
                        arg0: number,
                        arg1: number
                    ) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };
                    method_818: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_823
        )(
            var6,
            ClientDebugOverlay.#field_5865,
            var5,
            var3 as {
                method_813: () => { method_814: () => unknown };
                method_815: () => unknown;
                method_816: (arg0: number) => unknown;
                method_817: (
                    arg0: number,
                    arg1: number
                ) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };
                method_818: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_827 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_827)(var6, var3),
            TextAlignment.field_580,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Preload : ' + ClientDebugOverlay.#field_5863;
        (
            FontRenderer.method_823 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_813: () => { method_814: () => unknown };
                    method_815: () => unknown;
                    method_816: (arg0: number) => unknown;
                    method_817: (
                        arg0: number,
                        arg1: number
                    ) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };
                    method_818: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_823
        )(
            var6,
            ClientDebugOverlay.#field_5865,
            var5,
            var3 as {
                method_813: () => { method_814: () => unknown };
                method_815: () => unknown;
                method_816: (arg0: number) => unknown;
                method_817: (
                    arg0: number,
                    arg1: number
                ) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };
                method_818: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_827 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_827)(var6, var3),
            TextAlignment.field_580,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Build state : ' + ClientDebugOverlay.#field_5864;
        let var7 = 0xffff00ff;
        if (ClientDebugOverlay.#field_5864 !== '100%') {
            var7 = 0xff0000ff;
        }
        (
            FontRenderer.method_823 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_813: () => { method_814: () => unknown };
                    method_815: () => unknown;
                    method_816: (arg0: number) => unknown;
                    method_817: (
                        arg0: number,
                        arg1: number
                    ) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };
                    method_818: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_823
        )(
            var6,
            ClientDebugOverlay.#field_5865,
            var5,
            var3 as {
                method_813: () => { method_814: () => unknown };
                method_815: () => unknown;
                method_816: (arg0: number) => unknown;
                method_817: (
                    arg0: number,
                    arg1: number
                ) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };
                method_818: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_827 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_827)(var6, var3),
            TextAlignment.field_580,
            var7,
            255
        );
    }

    // 789 obf: bootstrap.cbp._rm
    static method_142(): undefined {
        if (!ClientDebugOverlay.#field_5855) {
            return;
        }
        ClientDebugOverlay.#field_5856 = Math.floor(GameShell.method_951());
        ClientDebugOverlay.#field_5859 = Math.floor(GameShell.method_958()!);
        ClientDebugOverlay.#field_5857 = Math.floor(GameShell.method_956()!);
        ClientDebugOverlay.#field_5858 = Math.floor(GameShell.method_957()!);
        ClientDebugOverlay.#field_5862 = ClientDebugOverlay.#field_5854.js5ResourceProvider.method_1126();
        ClientDebugOverlay.#field_5863 = ClientDebugOverlay.#field_5854.field_3254.method_1126();
        ClientDebugOverlay.#field_5864 = ClientDebugOverlay.#field_5854.field_1706.method_2829() + '%';
    }
}
