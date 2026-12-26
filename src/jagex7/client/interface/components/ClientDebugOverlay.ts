import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import { ModeWhere } from '../../../constants/ModeWhere';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../graphics/runetek7/fonts/TextAlignment';
import { HardCodedSprites } from '../../draw/HardCodedSprites';

// 822 obf: bootstrap.buz.c
// 822 obf: bootstrap.buz
export class ClientDebugOverlay {
    // Candidate method: _bg = init
    // Candidate method: _rt = mainLogic
    // 822 obf: bootstrap.buz.j
    static #field_6611: {
        // 822 obf: bootstrap.clientParameters
        clientParameters: { field_1821: { value: unknown } };
        // 822 obf: bootstrap._ckz
        field_2579: { method_783: (arg0: number) => { method_763: () => { method_764: unknown } | { method_770: unknown } } };
        // 822 obf: bootstrap._bj
        js5ResourceProvider: { method_35: () => string };
        // 822 obf: bootstrap._cpy
        field_3361: { method_35: () => string };
        // 822 obf: bootstrap._coc
        field_1653: typeof MainLogicManager;
    };

    // 822 obf: bootstrap.buz.o
    static #field_6612 = false;

    // 822 obf: bootstrap.buz.h
    static #field_6613 = 0;

    // 822 obf: bootstrap.buz.d
    static #field_6614 = 0;

    // 822 obf: bootstrap.buz.g
    static #field_6615 = 0;

    // 822 obf: bootstrap.buz.q
    static #field_6616 = 0;

    // 822 obf: bootstrap.buz.n
    static #field_6617 = 'Disconnected';

    // 822 obf: bootstrap.buz.m
    static #field_6618 = 'Disconnected';

    // 822 obf: bootstrap.buz.k
    static #field_6619 = 'Disconnected';

    // 822 obf: bootstrap.buz.i
    static #field_6620 = 'Disconnected';

    // 822 obf: bootstrap.buz.e
    static #field_6621 = '100%';

    // 822 obf: bootstrap.buz.b
    static #field_6622 = 0;

    // 822 obf: bootstrap.buz.a
    static #field_6623 = 0;

    private constructor() {}

    // 822 obf: bootstrap.buz._nwe
    static method_3868(arg0: boolean): void {
        ClientDebugOverlay.#field_6612 = arg0;
    }

    // 822 obf: bootstrap.buz._nwf
    static method_2168(): void {
        ClientDebugOverlay.#field_6612 = !ClientDebugOverlay.#field_6612;
    }

    // 822 obf: bootstrap.buz._nwh
    static method_2169(): boolean {
        return ClientDebugOverlay.#field_6612;
    }

    // 822 obf: bootstrap.buz._nwj
    static setWorldActivity(arg0: string): void {
        ClientDebugOverlay.#field_6617 = arg0;
    }

    // 822 obf: bootstrap.buz._nwl
    static setLobbyActivity(arg0: string): void {
        ClientDebugOverlay.#field_6618 = arg0;
    }

    // 822 obf: bootstrap.buz._nwm
    static method_3869(arg0: string): void {
        ClientDebugOverlay.#field_6619 = arg0;
    }

    // 822 obf: bootstrap.buz._bg
    static method_1(arg0: {
        // 822 obf: bootstrap.clientParameters
        clientParameters: { field_1821: { value: unknown } };
        // 822 obf: bootstrap._ckz
        field_2579: { method_783: (arg0: number) => { method_763: () => { method_764: unknown } | { method_770: unknown } } };
        // 822 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 822 obf: bootstrap._cpy
        field_3361: { method_35: () => string };
        // 822 obf: bootstrap._coc
        field_1653: typeof MainLogicManager;
    }): void {
        ClientDebugOverlay.#field_6611 = arg0;
        ClientDebugOverlay.#field_6612 =
            ClientDebugOverlay.#field_6611.clientParameters.field_1821.value !== ModeWhere.field_1298 &&
            ClientDebugOverlay.#field_6611.clientParameters.field_1821.value !== ModeWhere.field_1299;
    }

    // 822 obf: bootstrap.buz._izn
    static setPos(arg0: number, arg1: number): void {
        ClientDebugOverlay.#field_6622 = arg0;
        ClientDebugOverlay.#field_6623 = arg1 + 15;
    }

    // 822 obf: bootstrap.buz._jf
    static mainDraw(): undefined {
        if (!ClientDebugOverlay.#field_6612) {
            return;
        }
        const var1 = 2;
        const var2 = (HardCodedSprites.field_1746.field_1748 as { field_614: number }).field_614;
        if (var2 === -1) {
            return;
        }
        const var3 = ClientDebugOverlay.#field_6611.field_2579.method_783(var2);
        if (var3 === null) {
            return;
        }
        const var4 =
            (var3.method_763() as ({ method_764: unknown } | { method_770: unknown }) & { method_764: () => number }).method_764() +
            (var3.method_763() as ({ method_764: unknown } | { method_770: unknown }) & { method_770: () => number }).method_770();
        let var5 = ClientDebugOverlay.#field_6623;
        let var6 = 'FPS : ' + ClientDebugOverlay.#field_6613;
        (
            FontRenderer.method_773 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_763: () => { method_764: () => unknown };
                    method_765: () => unknown;
                    method_766: (arg0: number) => unknown;
                    method_767: (
                        arg0: number,
                        arg1: number
                    ) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
                    method_768: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_773
        )(
            var6,
            ClientDebugOverlay.#field_6622,
            var5,
            var3 as {
                method_763: () => { method_764: () => unknown };
                method_765: () => unknown;
                method_766: (arg0: number) => unknown;
                method_767: (
                    arg0: number,
                    arg1: number
                ) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
                method_768: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_776 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_776)(var6, var3),
            TextAlignment.field_530,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        if (GameShell.method_1005() > 0) {
            var6 =
                (GameShell.method_1004() ? 'Filtered FPS' : 'FPS') +
                ' over ' +
                GameShell.method_1005() +
                ' seconds: Min: ' +
                ClientDebugOverlay.#field_6614 +
                ', Max: ' +
                ClientDebugOverlay.#field_6615 +
                ', Mean: ' +
                ClientDebugOverlay.#field_6616;
            (
                FontRenderer.method_773 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: {
                        method_763: () => { method_764: () => unknown };
                        method_765: () => unknown;
                        method_766: (arg0: number) => unknown;
                        method_767: (
                            arg0: number,
                            arg1: number
                        ) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
                        method_768: (arg0: number) => { left: number; top: number };
                    },
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number
                ) => void) &
                    typeof FontRenderer.method_773
            )(
                var6,
                ClientDebugOverlay.#field_6622,
                var5,
                var3 as {
                    method_763: () => { method_764: () => unknown };
                    method_765: () => unknown;
                    method_766: (arg0: number) => unknown;
                    method_767: (
                        arg0: number,
                        arg1: number
                    ) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
                    method_768: (arg0: number) => { left: number; top: number };
                },
                (FontRenderer.method_776 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_776)(var6, var3),
                TextAlignment.field_530,
                0xffff00ff,
                255
            );
            var5 += var4 + var1;
        }
        var6 = 'Game : ' + ClientDebugOverlay.#field_6617;
        (
            FontRenderer.method_773 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_763: () => { method_764: () => unknown };
                    method_765: () => unknown;
                    method_766: (arg0: number) => unknown;
                    method_767: (
                        arg0: number,
                        arg1: number
                    ) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
                    method_768: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_773
        )(
            var6,
            ClientDebugOverlay.#field_6622,
            var5,
            var3 as {
                method_763: () => { method_764: () => unknown };
                method_765: () => unknown;
                method_766: (arg0: number) => unknown;
                method_767: (
                    arg0: number,
                    arg1: number
                ) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
                method_768: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_776 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_776)(var6, var3),
            TextAlignment.field_530,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Lobby : ' + ClientDebugOverlay.#field_6618;
        (
            FontRenderer.method_773 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_763: () => { method_764: () => unknown };
                    method_765: () => unknown;
                    method_766: (arg0: number) => unknown;
                    method_767: (
                        arg0: number,
                        arg1: number
                    ) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
                    method_768: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_773
        )(
            var6,
            ClientDebugOverlay.#field_6622,
            var5,
            var3 as {
                method_763: () => { method_764: () => unknown };
                method_765: () => unknown;
                method_766: (arg0: number) => unknown;
                method_767: (
                    arg0: number,
                    arg1: number
                ) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
                method_768: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_776 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_776)(var6, var3),
            TextAlignment.field_530,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Cache : ' + ClientDebugOverlay.#field_6619;
        (
            FontRenderer.method_773 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_763: () => { method_764: () => unknown };
                    method_765: () => unknown;
                    method_766: (arg0: number) => unknown;
                    method_767: (
                        arg0: number,
                        arg1: number
                    ) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
                    method_768: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_773
        )(
            var6,
            ClientDebugOverlay.#field_6622,
            var5,
            var3 as {
                method_763: () => { method_764: () => unknown };
                method_765: () => unknown;
                method_766: (arg0: number) => unknown;
                method_767: (
                    arg0: number,
                    arg1: number
                ) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
                method_768: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_776 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_776)(var6, var3),
            TextAlignment.field_530,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Preload : ' + ClientDebugOverlay.#field_6620;
        (
            FontRenderer.method_773 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_763: () => { method_764: () => unknown };
                    method_765: () => unknown;
                    method_766: (arg0: number) => unknown;
                    method_767: (
                        arg0: number,
                        arg1: number
                    ) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
                    method_768: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_773
        )(
            var6,
            ClientDebugOverlay.#field_6622,
            var5,
            var3 as {
                method_763: () => { method_764: () => unknown };
                method_765: () => unknown;
                method_766: (arg0: number) => unknown;
                method_767: (
                    arg0: number,
                    arg1: number
                ) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
                method_768: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_776 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_776)(var6, var3),
            TextAlignment.field_530,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Build state : ' + ClientDebugOverlay.#field_6621;
        let var7 = 0xffff00ff;
        if (ClientDebugOverlay.#field_6621 !== '100%') {
            var7 = 0xff0000ff;
        }
        (
            FontRenderer.method_773 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_763: () => { method_764: () => unknown };
                    method_765: () => unknown;
                    method_766: (arg0: number) => unknown;
                    method_767: (
                        arg0: number,
                        arg1: number
                    ) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
                    method_768: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_773
        )(
            var6,
            ClientDebugOverlay.#field_6622,
            var5,
            var3 as {
                method_763: () => { method_764: () => unknown };
                method_765: () => unknown;
                method_766: (arg0: number) => unknown;
                method_767: (
                    arg0: number,
                    arg1: number
                ) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
                method_768: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_776 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_776)(var6, var3),
            TextAlignment.field_530,
            var7,
            255
        );
    }

    // 822 obf: bootstrap.buz._rt
    static method_196(): undefined {
        if (!ClientDebugOverlay.#field_6612) {
            return;
        }
        ClientDebugOverlay.#field_6613 = Math.floor(GameShell.method_1002());
        ClientDebugOverlay.#field_6616 = Math.floor(GameShell.method_1009()!);
        ClientDebugOverlay.#field_6614 = Math.floor(GameShell.method_1007()!);
        ClientDebugOverlay.#field_6615 = Math.floor(GameShell.method_1008()!);
        ClientDebugOverlay.#field_6619 = ClientDebugOverlay.#field_6611.js5ResourceProvider.method_35();
        ClientDebugOverlay.#field_6620 = ClientDebugOverlay.#field_6611.field_3361.method_35();
        ClientDebugOverlay.#field_6621 = ClientDebugOverlay.#field_6611.field_1653.method_3293() + '%';
    }
}
