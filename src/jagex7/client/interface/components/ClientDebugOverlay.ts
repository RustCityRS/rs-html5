import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import { ModeWhere } from '../../../constants/ModeWhere';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../graphics/runetek7/fonts/TextAlignment';
import { HardCodedSprites } from '../../draw/HardCodedSprites';

// 831 obf: bootstrap.rm.h
// 831 obf: bootstrap.rm
export class ClientDebugOverlay {
    // Candidate method: _bg = init
    // Candidate method: _sg = mainLogic
    // 831 obf: bootstrap.rm.m
    static #field_6276: {
        // 831 obf: bootstrap.clientParameters
        clientParameters: { field_2326: { value: unknown } };
        // 831 obf: bootstrap._cls
        field_2884: { method_1406: (arg0: number) => { method_1385: () => { method_1386: unknown } | { method_1392: unknown } } };
        // 831 obf: bootstrap._bi
        js5ResourceProvider: { method_1147: () => string };
        // 831 obf: bootstrap._cqt
        field_3692: { method_1147: () => string };
        // 831 obf: bootstrap._coy
        field_2255: typeof MainLogicManager;
    };

    // 831 obf: bootstrap.rm.o
    static #field_6277 = false;

    // 831 obf: bootstrap.rm.k
    static #field_6278 = 0;

    // 831 obf: bootstrap.rm.i
    static #field_6279 = 0;

    // 831 obf: bootstrap.rm.j
    static #field_6280 = 0;

    // 831 obf: bootstrap.rm.g
    static #field_6281 = 0;

    // 831 obf: bootstrap.rm.d
    static #field_6282 = 'Disconnected';

    // 831 obf: bootstrap.rm.c
    static #field_6283 = 'Disconnected';

    // 831 obf: bootstrap.rm.b
    static #field_6284 = 'Disconnected';

    // 831 obf: bootstrap.rm.a
    static #field_6285 = 'Disconnected';

    // 831 obf: bootstrap.rm.q
    static #field_6286 = '100%';

    // 831 obf: bootstrap.rm.n
    static #field_6287 = 0;

    // 831 obf: bootstrap.rm.e
    static #field_6288 = 0;

    private constructor() {}

    // 831 obf: bootstrap.rm._obx
    static method_3346(arg0: boolean): void {
        ClientDebugOverlay.#field_6277 = arg0;
    }

    // 831 obf: bootstrap.rm._obz
    static method_3347(): void {
        ClientDebugOverlay.#field_6277 = !ClientDebugOverlay.#field_6277;
    }

    // 831 obf: bootstrap.rm._ocb
    static method_3348(): boolean {
        return ClientDebugOverlay.#field_6277;
    }

    // 831 obf: bootstrap.rm._ocd
    static setWorldActivity(arg0: string): void {
        ClientDebugOverlay.#field_6282 = arg0;
    }

    // 831 obf: bootstrap.rm._oce
    static setLobbyActivity(arg0: string): void {
        ClientDebugOverlay.#field_6283 = arg0;
    }

    // 831 obf: bootstrap.rm._ocg
    static method_3349(arg0: string): void {
        ClientDebugOverlay.#field_6284 = arg0;
    }

    // 831 obf: bootstrap.rm._bg
    static method_21(arg0: {
        // 831 obf: bootstrap.clientParameters
        clientParameters: { field_2326: { value: unknown } };
        // 831 obf: bootstrap._cls
        field_2884: { method_1406: (arg0: number) => { method_1385: () => { method_1386: unknown } | { method_1392: unknown } } };
        // 831 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 831 obf: bootstrap._cqt
        field_3692: { method_1147: () => string };
        // 831 obf: bootstrap._coy
        field_2255: typeof MainLogicManager;
    }): void {
        ClientDebugOverlay.#field_6276 = arg0;
        ClientDebugOverlay.#field_6277 =
            ClientDebugOverlay.#field_6276.clientParameters.field_2326.value !== ModeWhere.field_368 &&
            ClientDebugOverlay.#field_6276.clientParameters.field_2326.value !== ModeWhere.field_369;
    }

    // 831 obf: bootstrap.rm._jfk
    static setPos(arg0: number, arg1: number): void {
        ClientDebugOverlay.#field_6287 = arg0;
        ClientDebugOverlay.#field_6288 = arg1 + 15;
    }

    // 831 obf: bootstrap.rm._iv
    static mainDraw(): undefined {
        if (!ClientDebugOverlay.#field_6277) {
            return;
        }
        const var1 = 2;
        const var2 = (HardCodedSprites.field_2179.field_2181 as { field_1267: number }).field_1267;
        if (var2 === -1) {
            return;
        }
        const var3 = ClientDebugOverlay.#field_6276.field_2884.method_1406(var2);
        if (var3 === null) {
            return;
        }
        const var4 =
            (var3.method_1385() as ({ method_1386: unknown } | { method_1392: unknown }) & { method_1386: () => number }).method_1386() +
            (var3.method_1385() as ({ method_1386: unknown } | { method_1392: unknown }) & { method_1392: () => number }).method_1392();
        let var5 = ClientDebugOverlay.#field_6288;
        let var6 = 'FPS : ' + ClientDebugOverlay.#field_6278;
        (
            FontRenderer.method_1395 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_1385: () => { method_1386: () => unknown };
                    method_1387: () => unknown;
                    method_1388: (arg0: number) => unknown;
                    method_1389: (
                        arg0: number,
                        arg1: number
                    ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
                    method_1390: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_1395
        )(
            var6,
            ClientDebugOverlay.#field_6287,
            var5,
            var3 as {
                method_1385: () => { method_1386: () => unknown };
                method_1387: () => unknown;
                method_1388: (arg0: number) => unknown;
                method_1389: (
                    arg0: number,
                    arg1: number
                ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
                method_1390: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_1398 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_1398)(var6, var3),
            TextAlignment.field_874,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        if (GameShell.method_130() > 0) {
            var6 =
                (GameShell.method_129() ? 'Filtered FPS' : 'FPS') +
                ' over ' +
                GameShell.method_130() +
                ' seconds: Min: ' +
                ClientDebugOverlay.#field_6279 +
                ', Max: ' +
                ClientDebugOverlay.#field_6280 +
                ', Mean: ' +
                ClientDebugOverlay.#field_6281;
            (
                FontRenderer.method_1395 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: {
                        method_1385: () => { method_1386: () => unknown };
                        method_1387: () => unknown;
                        method_1388: (arg0: number) => unknown;
                        method_1389: (
                            arg0: number,
                            arg1: number
                        ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
                        method_1390: (arg0: number) => { left: number; top: number };
                    },
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number
                ) => void) &
                    typeof FontRenderer.method_1395
            )(
                var6,
                ClientDebugOverlay.#field_6287,
                var5,
                var3 as {
                    method_1385: () => { method_1386: () => unknown };
                    method_1387: () => unknown;
                    method_1388: (arg0: number) => unknown;
                    method_1389: (
                        arg0: number,
                        arg1: number
                    ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
                    method_1390: (arg0: number) => { left: number; top: number };
                },
                (FontRenderer.method_1398 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_1398)(var6, var3),
                TextAlignment.field_874,
                0xffff00ff,
                255
            );
            var5 += var4 + var1;
        }
        var6 = 'Game : ' + ClientDebugOverlay.#field_6282;
        (
            FontRenderer.method_1395 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_1385: () => { method_1386: () => unknown };
                    method_1387: () => unknown;
                    method_1388: (arg0: number) => unknown;
                    method_1389: (
                        arg0: number,
                        arg1: number
                    ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
                    method_1390: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_1395
        )(
            var6,
            ClientDebugOverlay.#field_6287,
            var5,
            var3 as {
                method_1385: () => { method_1386: () => unknown };
                method_1387: () => unknown;
                method_1388: (arg0: number) => unknown;
                method_1389: (
                    arg0: number,
                    arg1: number
                ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
                method_1390: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_1398 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_1398)(var6, var3),
            TextAlignment.field_874,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Lobby : ' + ClientDebugOverlay.#field_6283;
        (
            FontRenderer.method_1395 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_1385: () => { method_1386: () => unknown };
                    method_1387: () => unknown;
                    method_1388: (arg0: number) => unknown;
                    method_1389: (
                        arg0: number,
                        arg1: number
                    ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
                    method_1390: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_1395
        )(
            var6,
            ClientDebugOverlay.#field_6287,
            var5,
            var3 as {
                method_1385: () => { method_1386: () => unknown };
                method_1387: () => unknown;
                method_1388: (arg0: number) => unknown;
                method_1389: (
                    arg0: number,
                    arg1: number
                ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
                method_1390: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_1398 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_1398)(var6, var3),
            TextAlignment.field_874,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Cache : ' + ClientDebugOverlay.#field_6284;
        (
            FontRenderer.method_1395 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_1385: () => { method_1386: () => unknown };
                    method_1387: () => unknown;
                    method_1388: (arg0: number) => unknown;
                    method_1389: (
                        arg0: number,
                        arg1: number
                    ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
                    method_1390: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_1395
        )(
            var6,
            ClientDebugOverlay.#field_6287,
            var5,
            var3 as {
                method_1385: () => { method_1386: () => unknown };
                method_1387: () => unknown;
                method_1388: (arg0: number) => unknown;
                method_1389: (
                    arg0: number,
                    arg1: number
                ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
                method_1390: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_1398 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_1398)(var6, var3),
            TextAlignment.field_874,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Preload : ' + ClientDebugOverlay.#field_6285;
        (
            FontRenderer.method_1395 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_1385: () => { method_1386: () => unknown };
                    method_1387: () => unknown;
                    method_1388: (arg0: number) => unknown;
                    method_1389: (
                        arg0: number,
                        arg1: number
                    ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
                    method_1390: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_1395
        )(
            var6,
            ClientDebugOverlay.#field_6287,
            var5,
            var3 as {
                method_1385: () => { method_1386: () => unknown };
                method_1387: () => unknown;
                method_1388: (arg0: number) => unknown;
                method_1389: (
                    arg0: number,
                    arg1: number
                ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
                method_1390: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_1398 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_1398)(var6, var3),
            TextAlignment.field_874,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Build state : ' + ClientDebugOverlay.#field_6286;
        let var7 = 0xffff00ff;
        if (ClientDebugOverlay.#field_6286 !== '100%') {
            var7 = 0xff0000ff;
        }
        (
            FontRenderer.method_1395 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_1385: () => { method_1386: () => unknown };
                    method_1387: () => unknown;
                    method_1388: (arg0: number) => unknown;
                    method_1389: (
                        arg0: number,
                        arg1: number
                    ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
                    method_1390: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_1395
        )(
            var6,
            ClientDebugOverlay.#field_6287,
            var5,
            var3 as {
                method_1385: () => { method_1386: () => unknown };
                method_1387: () => unknown;
                method_1388: (arg0: number) => unknown;
                method_1389: (
                    arg0: number,
                    arg1: number
                ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
                method_1390: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_1398 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_1398)(var6, var3),
            TextAlignment.field_874,
            var7,
            255
        );
    }

    // 831 obf: bootstrap.rm._sg
    static method_434(): undefined {
        if (!ClientDebugOverlay.#field_6277) {
            return;
        }
        ClientDebugOverlay.#field_6278 = Math.floor(GameShell.method_127());
        ClientDebugOverlay.#field_6281 = Math.floor(GameShell.method_134()!);
        ClientDebugOverlay.#field_6279 = Math.floor(GameShell.method_132()!);
        ClientDebugOverlay.#field_6280 = Math.floor(GameShell.method_133()!);
        ClientDebugOverlay.#field_6284 = ClientDebugOverlay.#field_6276.js5ResourceProvider.method_1147();
        ClientDebugOverlay.#field_6285 = ClientDebugOverlay.#field_6276.field_3692.method_1147();
        ClientDebugOverlay.#field_6286 = ClientDebugOverlay.#field_6276.field_2255.method_3077() + '%';
    }
}
