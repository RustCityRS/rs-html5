import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import { ModeWhere } from '../../../constants/ModeWhere';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../graphics/runetek7/fonts/TextAlignment';
import { HardCodedSprites } from '../../draw/HardCodedSprites';

// 780 obf: bootstrap.bdr.e
// 780 obf: bootstrap.bdr
export class ClientDebugOverlay {
    // Candidate method: _bi = init
    // 780 obf: bootstrap.bdr.a
    static #field_6690: {
        // 780 obf: bootstrap.clientParameters
        clientParameters: { field_2006: { value: unknown } };
        // 780 obf: bootstrap._cki
        field_3046: { method_765: (arg0: number) => { method_229: () => { method_230: unknown } | { method_236: unknown } } };
        // 780 obf: bootstrap._bo
        js5ResourceProvider: { method_436: () => string };
        // 780 obf: bootstrap._cor
        field_3876: { method_436: () => string };

        // 780 obf: bootstrap._cke
        method_2624: () => boolean;
        // 780 obf: bootstrap._cnh
        field_1689: typeof MainLogicManager;
    };

    // 780 obf: bootstrap.bdr.n
    static #field_6691 = false;

    // 780 obf: bootstrap.bdr.k
    static #field_6692 = 0;

    // 780 obf: bootstrap.bdr.g
    static #field_6693 = 0;

    // 780 obf: bootstrap.bdr.i
    static #field_6694 = 0;

    // 780 obf: bootstrap.bdr.o
    static #field_6695 = 0;

    // 780 obf: bootstrap.bdr.m
    static #field_6696 = 'Disconnected';

    // 780 obf: bootstrap.bdr.j
    static #field_6697 = 'Disconnected';

    // 780 obf: bootstrap.bdr.h
    static #field_6698 = 'Disconnected';

    // 780 obf: bootstrap.bdr.f
    static #field_6699 = 'Disconnected';

    // 780 obf: bootstrap.bdr.d
    static #field_6700 = '100%';

    // 780 obf: bootstrap.bdr.b
    static #field_6701 = 0;

    // 780 obf: bootstrap.bdr.c
    static #field_6702 = 0;

    private constructor() {}

    // 780 obf: bootstrap.bdr._njp
    static method_3855(arg0: boolean): void {
        ClientDebugOverlay.#field_6691 = arg0;
    }

    // 780 obf: bootstrap.bdr._njq
    static method_3554(): void {
        ClientDebugOverlay.#field_6691 = !ClientDebugOverlay.#field_6691;
    }

    // 780 obf: bootstrap.bdr._njs
    static method_3457(): boolean {
        return ClientDebugOverlay.#field_6691;
    }

    // 780 obf: bootstrap.bdr._nju
    static method_3459(arg0: string): void {
        ClientDebugOverlay.#field_6696 = arg0;
    }

    // 780 obf: bootstrap.bdr._njw
    static method_3458(arg0: string): void {
        ClientDebugOverlay.#field_6697 = arg0;
    }

    // 780 obf: bootstrap.bdr._njx
    static method_3856(arg0: string): void {
        ClientDebugOverlay.#field_6698 = arg0;
    }

    // 780 obf: bootstrap.bdr._bi
    static method_7(arg0: {
        // 780 obf: bootstrap.clientParameters
        clientParameters: { field_2006: { value: unknown } };
        // 780 obf: bootstrap._cki
        field_3046: { method_765: (arg0: number) => { method_229: () => { method_230: unknown } | { method_236: unknown } } };
        // 780 obf: bootstrap._bo
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 780 obf: bootstrap._cor
        field_3876: { method_436: () => string };

        // 780 obf: bootstrap._cke
        method_2624: () => boolean;
        // 780 obf: bootstrap._cnh
        field_1689: typeof MainLogicManager;
    }): void {
        ClientDebugOverlay.#field_6690 = arg0;
        ClientDebugOverlay.#field_6691 =
            ClientDebugOverlay.#field_6690.clientParameters.field_2006.value !== ModeWhere.field_555 &&
            ClientDebugOverlay.#field_6690.clientParameters.field_2006.value !== ModeWhere.field_556;
    }

    // 780 obf: bootstrap.bdr._isi
    static setPos(arg0: number, arg1: number): void {
        ClientDebugOverlay.#field_6701 = arg0;
        ClientDebugOverlay.#field_6702 = arg1 + 15;
    }

    // 780 obf: bootstrap.bdr._ij
    static mainDraw(): undefined {
        if (!ClientDebugOverlay.#field_6691) {
            return;
        }
        const var1 = 2;
        const var2 = (HardCodedSprites.field_3032.field_3034 as { field_327: number }).field_327;
        if (var2 === -1) {
            return;
        }
        const var3 = ClientDebugOverlay.#field_6690.field_3046.method_765(var2);
        if (var3 === null) {
            return;
        }
        const var4 =
            (var3.method_229() as ({ method_230: unknown } | { method_236: unknown }) & { method_230: () => number }).method_230() +
            (var3.method_229() as ({ method_230: unknown } | { method_236: unknown }) & { method_236: () => number }).method_236();
        let var5 = ClientDebugOverlay.#field_6702;
        let var6 = 'FPS : ' + ClientDebugOverlay.#field_6692;
        (
            FontRenderer.method_239 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_229: () => { method_230: () => unknown };
                    method_231: () => unknown;
                    method_232: (arg0: number) => unknown;
                    method_233: (
                        arg0: number,
                        arg1: number
                    ) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };
                    method_234: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_239
        )(
            var6,
            ClientDebugOverlay.#field_6701,
            var5,
            var3 as {
                method_229: () => { method_230: () => unknown };
                method_231: () => unknown;
                method_232: (arg0: number) => unknown;
                method_233: (
                    arg0: number,
                    arg1: number
                ) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };
                method_234: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_246 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_246)(var6, var3),
            TextAlignment.field_459,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        if (GameShell.method_462() > 0) {
            var6 =
                (GameShell.method_461() ? 'Filtered FPS' : 'FPS') +
                ' over ' +
                GameShell.method_462() +
                ' seconds: Min: ' +
                ClientDebugOverlay.#field_6693 +
                ', Max: ' +
                ClientDebugOverlay.#field_6694 +
                ', Mean: ' +
                ClientDebugOverlay.#field_6695;
            (
                FontRenderer.method_239 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: {
                        method_229: () => { method_230: () => unknown };
                        method_231: () => unknown;
                        method_232: (arg0: number) => unknown;
                        method_233: (
                            arg0: number,
                            arg1: number
                        ) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };
                        method_234: (arg0: number) => { left: number; top: number };
                    },
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number
                ) => void) &
                    typeof FontRenderer.method_239
            )(
                var6,
                ClientDebugOverlay.#field_6701,
                var5,
                var3 as {
                    method_229: () => { method_230: () => unknown };
                    method_231: () => unknown;
                    method_232: (arg0: number) => unknown;
                    method_233: (
                        arg0: number,
                        arg1: number
                    ) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };
                    method_234: (arg0: number) => { left: number; top: number };
                },
                (FontRenderer.method_246 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_246)(var6, var3),
                TextAlignment.field_459,
                0xffff00ff,
                255
            );
            var5 += var4 + var1;
        }
        var6 = 'Game : ' + ClientDebugOverlay.#field_6696;
        (
            FontRenderer.method_239 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_229: () => { method_230: () => unknown };
                    method_231: () => unknown;
                    method_232: (arg0: number) => unknown;
                    method_233: (
                        arg0: number,
                        arg1: number
                    ) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };
                    method_234: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_239
        )(
            var6,
            ClientDebugOverlay.#field_6701,
            var5,
            var3 as {
                method_229: () => { method_230: () => unknown };
                method_231: () => unknown;
                method_232: (arg0: number) => unknown;
                method_233: (
                    arg0: number,
                    arg1: number
                ) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };
                method_234: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_246 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_246)(var6, var3),
            TextAlignment.field_459,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Lobby : ' + ClientDebugOverlay.#field_6697;
        (
            FontRenderer.method_239 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_229: () => { method_230: () => unknown };
                    method_231: () => unknown;
                    method_232: (arg0: number) => unknown;
                    method_233: (
                        arg0: number,
                        arg1: number
                    ) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };
                    method_234: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_239
        )(
            var6,
            ClientDebugOverlay.#field_6701,
            var5,
            var3 as {
                method_229: () => { method_230: () => unknown };
                method_231: () => unknown;
                method_232: (arg0: number) => unknown;
                method_233: (
                    arg0: number,
                    arg1: number
                ) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };
                method_234: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_246 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_246)(var6, var3),
            TextAlignment.field_459,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Cache : ' + ClientDebugOverlay.#field_6698;
        (
            FontRenderer.method_239 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_229: () => { method_230: () => unknown };
                    method_231: () => unknown;
                    method_232: (arg0: number) => unknown;
                    method_233: (
                        arg0: number,
                        arg1: number
                    ) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };
                    method_234: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_239
        )(
            var6,
            ClientDebugOverlay.#field_6701,
            var5,
            var3 as {
                method_229: () => { method_230: () => unknown };
                method_231: () => unknown;
                method_232: (arg0: number) => unknown;
                method_233: (
                    arg0: number,
                    arg1: number
                ) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };
                method_234: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_246 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_246)(var6, var3),
            TextAlignment.field_459,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Preload : ' + ClientDebugOverlay.#field_6699;
        (
            FontRenderer.method_239 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_229: () => { method_230: () => unknown };
                    method_231: () => unknown;
                    method_232: (arg0: number) => unknown;
                    method_233: (
                        arg0: number,
                        arg1: number
                    ) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };
                    method_234: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_239
        )(
            var6,
            ClientDebugOverlay.#field_6701,
            var5,
            var3 as {
                method_229: () => { method_230: () => unknown };
                method_231: () => unknown;
                method_232: (arg0: number) => unknown;
                method_233: (
                    arg0: number,
                    arg1: number
                ) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };
                method_234: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_246 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_246)(var6, var3),
            TextAlignment.field_459,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Build state : ' + ClientDebugOverlay.#field_6700;
        let var7 = 0xffff00ff;
        if (ClientDebugOverlay.#field_6700 !== '100%') {
            var7 = 0xff0000ff;
        }
        (
            FontRenderer.method_239 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_229: () => { method_230: () => unknown };
                    method_231: () => unknown;
                    method_232: (arg0: number) => unknown;
                    method_233: (
                        arg0: number,
                        arg1: number
                    ) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };
                    method_234: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_239
        )(
            var6,
            ClientDebugOverlay.#field_6701,
            var5,
            var3 as {
                method_229: () => { method_230: () => unknown };
                method_231: () => unknown;
                method_232: (arg0: number) => unknown;
                method_233: (
                    arg0: number,
                    arg1: number
                ) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };
                method_234: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_246 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_246)(var6, var3),
            TextAlignment.field_459,
            var7,
            255
        );
    }

    // 780 obf: bootstrap.bdr._rn
    static method_567(): undefined {
        if (!ClientDebugOverlay.#field_6691) {
            return;
        }
        ClientDebugOverlay.#field_6692 = Math.floor(GameShell.method_459());
        ClientDebugOverlay.#field_6695 = Math.floor(GameShell.method_466()!);
        ClientDebugOverlay.#field_6693 = Math.floor(GameShell.method_464()!);
        ClientDebugOverlay.#field_6694 = Math.floor(GameShell.method_465()!);
        ClientDebugOverlay.#field_6698 = ClientDebugOverlay.#field_6690.js5ResourceProvider.method_436();
        ClientDebugOverlay.#field_6699 = ClientDebugOverlay.#field_6690.field_3876.method_436();
        ClientDebugOverlay.#field_6700 = ClientDebugOverlay.#field_6690.method_2624()
            ? ClientDebugOverlay.#field_6690.field_1689.method_2654() + '%'
            : '0%';
    }
}
