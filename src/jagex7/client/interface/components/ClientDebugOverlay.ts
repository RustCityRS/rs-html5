import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import { ModeWhere } from '../../../constants/ModeWhere';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../graphics/runetek7/fonts/TextAlignment';
import { HardCodedSprites } from '../../draw/HardCodedSprites';

// 783 obf: bootstrap.bbs.f
// 783 obf: bootstrap.bbs
export class ClientDebugOverlay {
    // Candidate method: _bg = init
    // 783 obf: bootstrap.bbs.m
    static #field_6580: {
        // 783 obf: bootstrap.clientParameters
        clientParameters: { field_2268: { value: unknown } };
        // 783 obf: bootstrap._cjx
        field_2677: { method_1144: (arg0: number) => { method_772: () => { method_773: unknown } | { method_779: unknown } } };
        // 783 obf: bootstrap._bi
        js5ResourceProvider: { method_391: () => string };
        // 783 obf: bootstrap._cod
        field_3072: { method_391: () => string };

        // 783 obf: bootstrap._cjs
        method_2660: () => boolean;
        // 783 obf: bootstrap._cmu
        field_1691: typeof MainLogicManager;
    };

    // 783 obf: bootstrap.bbs.n
    static #field_6581 = false;

    // 783 obf: bootstrap.bbs.i
    static #field_6582 = 0;

    // 783 obf: bootstrap.bbs.g
    static #field_6583 = 0;

    // 783 obf: bootstrap.bbs.h
    static #field_6584 = 0;

    // 783 obf: bootstrap.bbs.e
    static #field_6585 = 0;

    // 783 obf: bootstrap.bbs.c
    static #field_6586 = 'Disconnected';

    // 783 obf: bootstrap.bbs.b
    static #field_6587 = 'Disconnected';

    // 783 obf: bootstrap.bbs.a
    static #field_6588 = 'Disconnected';

    // 783 obf: bootstrap.bbs.o
    static #field_6589 = 'Disconnected';

    // 783 obf: bootstrap.bbs.j
    static #field_6590 = '100%';

    // 783 obf: bootstrap.bbs.k
    static #field_6591 = 0;

    // 783 obf: bootstrap.bbs.d
    static #field_6592 = 0;

    private constructor() {}

    // 783 obf: bootstrap.bbs._njh
    static method_3857(arg0: boolean): void {
        ClientDebugOverlay.#field_6581 = arg0;
    }

    // 783 obf: bootstrap.bbs._nji
    static method_2252(): void {
        ClientDebugOverlay.#field_6581 = !ClientDebugOverlay.#field_6581;
    }

    // 783 obf: bootstrap.bbs._njk
    static method_2253(): boolean {
        return ClientDebugOverlay.#field_6581;
    }

    // 783 obf: bootstrap.bbs._njm
    static method_3858(arg0: string): void {
        ClientDebugOverlay.#field_6586 = arg0;
    }

    // 783 obf: bootstrap.bbs._njn
    static method_3859(arg0: string): void {
        ClientDebugOverlay.#field_6587 = arg0;
    }

    // 783 obf: bootstrap.bbs._njp
    static method_3860(arg0: string): void {
        ClientDebugOverlay.#field_6588 = arg0;
    }

    // 783 obf: bootstrap.bbs._bg
    static method_1(arg0: {
        // 783 obf: bootstrap.clientParameters
        clientParameters: { field_2268: { value: unknown } };
        // 783 obf: bootstrap._cjx
        field_2677: { method_1144: (arg0: number) => { method_772: () => { method_773: unknown } | { method_779: unknown } } };
        // 783 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 783 obf: bootstrap._cod
        field_3072: { method_391: () => string };

        // 783 obf: bootstrap._cjs
        method_2660: () => boolean;
        // 783 obf: bootstrap._cmu
        field_1691: typeof MainLogicManager;
    }): void {
        ClientDebugOverlay.#field_6580 = arg0;
        ClientDebugOverlay.#field_6581 =
            ClientDebugOverlay.#field_6580.clientParameters.field_2268.value !== ModeWhere.field_552 &&
            ClientDebugOverlay.#field_6580.clientParameters.field_2268.value !== ModeWhere.field_553;
    }

    // 783 obf: bootstrap.bbs._isb
    static setPos(arg0: number, arg1: number): void {
        ClientDebugOverlay.#field_6591 = arg0;
        ClientDebugOverlay.#field_6592 = arg1 + 15;
    }

    // 783 obf: bootstrap.bbs._io
    static mainDraw(): undefined {
        if (!ClientDebugOverlay.#field_6581) {
            return;
        }
        const var1 = 2;
        const var2 = (HardCodedSprites.field_2635.field_2637 as { field_634: number }).field_634;
        if (var2 === -1) {
            return;
        }
        const var3 = ClientDebugOverlay.#field_6580.field_2677.method_1144(var2);
        if (var3 === null) {
            return;
        }
        const var4 =
            (var3.method_772() as ({ method_773: unknown } | { method_779: unknown }) & { method_773: () => number }).method_773() +
            (var3.method_772() as ({ method_773: unknown } | { method_779: unknown }) & { method_779: () => number }).method_779();
        let var5 = ClientDebugOverlay.#field_6592;
        let var6 = 'FPS : ' + ClientDebugOverlay.#field_6582;
        (
            FontRenderer.method_782 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_772: () => { method_773: () => unknown };
                    method_774: () => unknown;
                    method_775: (arg0: number) => unknown;
                    method_776: (
                        arg0: number,
                        arg1: number
                    ) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };
                    method_777: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_782
        )(
            var6,
            ClientDebugOverlay.#field_6591,
            var5,
            var3 as {
                method_772: () => { method_773: () => unknown };
                method_774: () => unknown;
                method_775: (arg0: number) => unknown;
                method_776: (
                    arg0: number,
                    arg1: number
                ) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };
                method_777: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_787 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_787)(var6, var3),
            TextAlignment.field_968,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        if (GameShell.method_374() > 0) {
            var6 =
                (GameShell.method_373() ? 'Filtered FPS' : 'FPS') +
                ' over ' +
                GameShell.method_374() +
                ' seconds: Min: ' +
                ClientDebugOverlay.#field_6583 +
                ', Max: ' +
                ClientDebugOverlay.#field_6584 +
                ', Mean: ' +
                ClientDebugOverlay.#field_6585;
            (
                FontRenderer.method_782 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: {
                        method_772: () => { method_773: () => unknown };
                        method_774: () => unknown;
                        method_775: (arg0: number) => unknown;
                        method_776: (
                            arg0: number,
                            arg1: number
                        ) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };
                        method_777: (arg0: number) => { left: number; top: number };
                    },
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number
                ) => void) &
                    typeof FontRenderer.method_782
            )(
                var6,
                ClientDebugOverlay.#field_6591,
                var5,
                var3 as {
                    method_772: () => { method_773: () => unknown };
                    method_774: () => unknown;
                    method_775: (arg0: number) => unknown;
                    method_776: (
                        arg0: number,
                        arg1: number
                    ) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };
                    method_777: (arg0: number) => { left: number; top: number };
                },
                (FontRenderer.method_787 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_787)(var6, var3),
                TextAlignment.field_968,
                0xffff00ff,
                255
            );
            var5 += var4 + var1;
        }
        var6 = 'Game : ' + ClientDebugOverlay.#field_6586;
        (
            FontRenderer.method_782 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_772: () => { method_773: () => unknown };
                    method_774: () => unknown;
                    method_775: (arg0: number) => unknown;
                    method_776: (
                        arg0: number,
                        arg1: number
                    ) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };
                    method_777: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_782
        )(
            var6,
            ClientDebugOverlay.#field_6591,
            var5,
            var3 as {
                method_772: () => { method_773: () => unknown };
                method_774: () => unknown;
                method_775: (arg0: number) => unknown;
                method_776: (
                    arg0: number,
                    arg1: number
                ) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };
                method_777: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_787 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_787)(var6, var3),
            TextAlignment.field_968,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Lobby : ' + ClientDebugOverlay.#field_6587;
        (
            FontRenderer.method_782 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_772: () => { method_773: () => unknown };
                    method_774: () => unknown;
                    method_775: (arg0: number) => unknown;
                    method_776: (
                        arg0: number,
                        arg1: number
                    ) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };
                    method_777: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_782
        )(
            var6,
            ClientDebugOverlay.#field_6591,
            var5,
            var3 as {
                method_772: () => { method_773: () => unknown };
                method_774: () => unknown;
                method_775: (arg0: number) => unknown;
                method_776: (
                    arg0: number,
                    arg1: number
                ) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };
                method_777: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_787 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_787)(var6, var3),
            TextAlignment.field_968,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Cache : ' + ClientDebugOverlay.#field_6588;
        (
            FontRenderer.method_782 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_772: () => { method_773: () => unknown };
                    method_774: () => unknown;
                    method_775: (arg0: number) => unknown;
                    method_776: (
                        arg0: number,
                        arg1: number
                    ) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };
                    method_777: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_782
        )(
            var6,
            ClientDebugOverlay.#field_6591,
            var5,
            var3 as {
                method_772: () => { method_773: () => unknown };
                method_774: () => unknown;
                method_775: (arg0: number) => unknown;
                method_776: (
                    arg0: number,
                    arg1: number
                ) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };
                method_777: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_787 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_787)(var6, var3),
            TextAlignment.field_968,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Preload : ' + ClientDebugOverlay.#field_6589;
        (
            FontRenderer.method_782 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_772: () => { method_773: () => unknown };
                    method_774: () => unknown;
                    method_775: (arg0: number) => unknown;
                    method_776: (
                        arg0: number,
                        arg1: number
                    ) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };
                    method_777: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_782
        )(
            var6,
            ClientDebugOverlay.#field_6591,
            var5,
            var3 as {
                method_772: () => { method_773: () => unknown };
                method_774: () => unknown;
                method_775: (arg0: number) => unknown;
                method_776: (
                    arg0: number,
                    arg1: number
                ) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };
                method_777: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_787 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_787)(var6, var3),
            TextAlignment.field_968,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Build state : ' + ClientDebugOverlay.#field_6590;
        let var7 = 0xffff00ff;
        if (ClientDebugOverlay.#field_6590 !== '100%') {
            var7 = 0xff0000ff;
        }
        (
            FontRenderer.method_782 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_772: () => { method_773: () => unknown };
                    method_774: () => unknown;
                    method_775: (arg0: number) => unknown;
                    method_776: (
                        arg0: number,
                        arg1: number
                    ) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };
                    method_777: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_782
        )(
            var6,
            ClientDebugOverlay.#field_6591,
            var5,
            var3 as {
                method_772: () => { method_773: () => unknown };
                method_774: () => unknown;
                method_775: (arg0: number) => unknown;
                method_776: (
                    arg0: number,
                    arg1: number
                ) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };
                method_777: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_787 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_787)(var6, var3),
            TextAlignment.field_968,
            var7,
            255
        );
    }

    // 783 obf: bootstrap.bbs._rq
    static method_698(): undefined {
        if (!ClientDebugOverlay.#field_6581) {
            return;
        }
        ClientDebugOverlay.#field_6582 = Math.floor(GameShell.method_371());
        ClientDebugOverlay.#field_6585 = Math.floor(GameShell.method_378()!);
        ClientDebugOverlay.#field_6583 = Math.floor(GameShell.method_376()!);
        ClientDebugOverlay.#field_6584 = Math.floor(GameShell.method_377()!);
        ClientDebugOverlay.#field_6588 = ClientDebugOverlay.#field_6580.js5ResourceProvider.method_391();
        ClientDebugOverlay.#field_6589 = ClientDebugOverlay.#field_6580.field_3072.method_391();
        ClientDebugOverlay.#field_6590 = ClientDebugOverlay.#field_6580.method_2660()
            ? ClientDebugOverlay.#field_6580.field_1691.method_3399() + '%'
            : '0%';
    }
}
