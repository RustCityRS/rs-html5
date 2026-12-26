import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import { ModeWhere } from '../../../constants/ModeWhere';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../graphics/runetek7/fonts/TextAlignment';
import { HardCodedSprites } from '../../draw/HardCodedSprites';

// 855 obf: bootstrap.bim.i
// 855 obf: bootstrap.bim
export class ClientDebugOverlay {
    // Candidate method: _bg = init
    // Candidate method: _rw = mainLogic
    // 855 obf: bootstrap.bim.o
    static #field_6976: {
        // 855 obf: bootstrap.clientParameters
        clientParameters: { field_3326: { value: unknown } };
        // 855 obf: bootstrap._cku
        field_1601: { method_1200: (arg0: number) => { method_1177: () => { method_1178: unknown } | { method_1184: unknown } } };
        // 855 obf: bootstrap._bj
        js5ResourceProvider: { method_1542: () => string };
        // 855 obf: bootstrap._cpr
        field_3615: { method_1542: () => string };
        // 855 obf: bootstrap._cnr
        field_2774: typeof MainLogicManager;
    };

    // 855 obf: bootstrap.bim.q
    static #field_6977 = false;

    // 855 obf: bootstrap.bim.n
    static #field_6978 = 0;

    // 855 obf: bootstrap.bim.k
    static #field_6979 = 0;

    // 855 obf: bootstrap.bim.m
    static #field_6980 = 0;

    // 855 obf: bootstrap.bim.j
    static #field_6981 = 0;

    // 855 obf: bootstrap.bim.h
    static #field_6982 = 'Disconnected';

    // 855 obf: bootstrap.bim.g
    static #field_6983 = 'Disconnected';

    // 855 obf: bootstrap.bim.c
    static #field_6984 = 'Disconnected';

    // 855 obf: bootstrap.bim.b
    static #field_6985 = 'Disconnected';

    // 855 obf: bootstrap.bim.a
    static #field_6986 = '100%';

    // 855 obf: bootstrap.bim.e
    static #field_6987 = 0;

    // 855 obf: bootstrap.bim.d
    static #field_6988 = 0;

    private constructor() {}

    // 855 obf: bootstrap.bim._obc
    static method_4010(arg0: boolean): void {
        ClientDebugOverlay.#field_6977 = arg0;
    }

    // 855 obf: bootstrap.bim._obd
    static method_3975(): void {
        ClientDebugOverlay.#field_6977 = !ClientDebugOverlay.#field_6977;
    }

    // 855 obf: bootstrap.bim._obf
    static method_3302(): boolean {
        return ClientDebugOverlay.#field_6977;
    }

    // 855 obf: bootstrap.bim._obh
    static setWorldActivity(arg0: string): void {
        ClientDebugOverlay.#field_6982 = arg0;
    }

    // 855 obf: bootstrap.bim._obl
    static setLobbyActivity(arg0: string): void {
        ClientDebugOverlay.#field_6983 = arg0;
    }

    // 855 obf: bootstrap.bim._obn
    static method_4011(arg0: string): void {
        ClientDebugOverlay.#field_6984 = arg0;
    }

    // 855 obf: bootstrap.bim._bg
    static method_1(arg0: {
        // 855 obf: bootstrap.clientParameters
        clientParameters: { field_3326: { value: unknown } };
        // 855 obf: bootstrap._cku
        field_1601: { method_1200: (arg0: number) => { method_1177: () => { method_1178: unknown } | { method_1184: unknown } } };
        // 855 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 855 obf: bootstrap._cpr
        field_3615: { method_1542: () => string };
        // 855 obf: bootstrap._cnr
        field_2774: typeof MainLogicManager;
    }): void {
        ClientDebugOverlay.#field_6976 = arg0;
        ClientDebugOverlay.#field_6977 =
            ClientDebugOverlay.#field_6976.clientParameters.field_3326.value !== ModeWhere.field_1122 &&
            ClientDebugOverlay.#field_6976.clientParameters.field_3326.value !== ModeWhere.field_1123;
    }

    // 855 obf: bootstrap.bim._jde
    static setPos(arg0: number, arg1: number): void {
        ClientDebugOverlay.#field_6987 = arg0;
        ClientDebugOverlay.#field_6988 = arg1 + 15;
    }

    // 855 obf: bootstrap.bim._iu
    static mainDraw(): undefined {
        if (!ClientDebugOverlay.#field_6977) {
            return;
        }
        const var1 = 2;
        const var2 = HardCodedSprites.field_1324.field_1326.field_330;
        if (var2 === -1) {
            return;
        }
        const var3 = ClientDebugOverlay.#field_6976.field_1601.method_1200(var2);
        if (var3 === null) {
            return;
        }
        const var4 =
            (var3.method_1177() as ({ method_1178: unknown } | { method_1184: unknown }) & { method_1178: () => number }).method_1178() +
            (var3.method_1177() as ({ method_1178: unknown } | { method_1184: unknown }) & { method_1184: () => number }).method_1184();
        let var5 = ClientDebugOverlay.#field_6988;
        let var6 = 'FPS : ' + ClientDebugOverlay.#field_6978;
        (
            FontRenderer.method_1187 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_1177: () => { method_1178: () => unknown };
                    method_1179: () => unknown;
                    method_1180: (arg0: number) => unknown;
                    method_1181: (
                        arg0: number,
                        arg1: number
                    ) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
                    method_1182: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_1187
        )(
            var6,
            ClientDebugOverlay.#field_6987,
            var5,
            var3 as {
                method_1177: () => { method_1178: () => unknown };
                method_1179: () => unknown;
                method_1180: (arg0: number) => unknown;
                method_1181: (
                    arg0: number,
                    arg1: number
                ) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
                method_1182: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_1190 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_1190)(var6, var3),
            TextAlignment.field_1320,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        if (GameShell.method_299() > 0) {
            var6 =
                (GameShell.method_298() ? 'Filtered FPS' : 'FPS') +
                ' over ' +
                GameShell.method_299() +
                ' seconds: Min: ' +
                ClientDebugOverlay.#field_6979 +
                ', Max: ' +
                ClientDebugOverlay.#field_6980 +
                ', Mean: ' +
                ClientDebugOverlay.#field_6981;
            (
                FontRenderer.method_1187 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: {
                        method_1177: () => { method_1178: () => unknown };
                        method_1179: () => unknown;
                        method_1180: (arg0: number) => unknown;
                        method_1181: (
                            arg0: number,
                            arg1: number
                        ) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
                        method_1182: (arg0: number) => { left: number; top: number };
                    },
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number
                ) => void) &
                    typeof FontRenderer.method_1187
            )(
                var6,
                ClientDebugOverlay.#field_6987,
                var5,
                var3 as {
                    method_1177: () => { method_1178: () => unknown };
                    method_1179: () => unknown;
                    method_1180: (arg0: number) => unknown;
                    method_1181: (
                        arg0: number,
                        arg1: number
                    ) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
                    method_1182: (arg0: number) => { left: number; top: number };
                },
                (FontRenderer.method_1190 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_1190)(var6, var3),
                TextAlignment.field_1320,
                0xffff00ff,
                255
            );
            var5 += var4 + var1;
        }
        var6 = 'Game : ' + ClientDebugOverlay.#field_6982;
        (
            FontRenderer.method_1187 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_1177: () => { method_1178: () => unknown };
                    method_1179: () => unknown;
                    method_1180: (arg0: number) => unknown;
                    method_1181: (
                        arg0: number,
                        arg1: number
                    ) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
                    method_1182: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_1187
        )(
            var6,
            ClientDebugOverlay.#field_6987,
            var5,
            var3 as {
                method_1177: () => { method_1178: () => unknown };
                method_1179: () => unknown;
                method_1180: (arg0: number) => unknown;
                method_1181: (
                    arg0: number,
                    arg1: number
                ) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
                method_1182: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_1190 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_1190)(var6, var3),
            TextAlignment.field_1320,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Lobby : ' + ClientDebugOverlay.#field_6983;
        (
            FontRenderer.method_1187 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_1177: () => { method_1178: () => unknown };
                    method_1179: () => unknown;
                    method_1180: (arg0: number) => unknown;
                    method_1181: (
                        arg0: number,
                        arg1: number
                    ) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
                    method_1182: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_1187
        )(
            var6,
            ClientDebugOverlay.#field_6987,
            var5,
            var3 as {
                method_1177: () => { method_1178: () => unknown };
                method_1179: () => unknown;
                method_1180: (arg0: number) => unknown;
                method_1181: (
                    arg0: number,
                    arg1: number
                ) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
                method_1182: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_1190 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_1190)(var6, var3),
            TextAlignment.field_1320,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Cache : ' + ClientDebugOverlay.#field_6984;
        (
            FontRenderer.method_1187 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_1177: () => { method_1178: () => unknown };
                    method_1179: () => unknown;
                    method_1180: (arg0: number) => unknown;
                    method_1181: (
                        arg0: number,
                        arg1: number
                    ) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
                    method_1182: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_1187
        )(
            var6,
            ClientDebugOverlay.#field_6987,
            var5,
            var3 as {
                method_1177: () => { method_1178: () => unknown };
                method_1179: () => unknown;
                method_1180: (arg0: number) => unknown;
                method_1181: (
                    arg0: number,
                    arg1: number
                ) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
                method_1182: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_1190 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_1190)(var6, var3),
            TextAlignment.field_1320,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Preload : ' + ClientDebugOverlay.#field_6985;
        (
            FontRenderer.method_1187 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_1177: () => { method_1178: () => unknown };
                    method_1179: () => unknown;
                    method_1180: (arg0: number) => unknown;
                    method_1181: (
                        arg0: number,
                        arg1: number
                    ) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
                    method_1182: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_1187
        )(
            var6,
            ClientDebugOverlay.#field_6987,
            var5,
            var3 as {
                method_1177: () => { method_1178: () => unknown };
                method_1179: () => unknown;
                method_1180: (arg0: number) => unknown;
                method_1181: (
                    arg0: number,
                    arg1: number
                ) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
                method_1182: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_1190 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_1190)(var6, var3),
            TextAlignment.field_1320,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Build state : ' + ClientDebugOverlay.#field_6986;
        let var7 = 0xffff00ff;
        if (ClientDebugOverlay.#field_6986 !== '100%') {
            var7 = 0xff0000ff;
        }
        (
            FontRenderer.method_1187 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_1177: () => { method_1178: () => unknown };
                    method_1179: () => unknown;
                    method_1180: (arg0: number) => unknown;
                    method_1181: (
                        arg0: number,
                        arg1: number
                    ) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
                    method_1182: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_1187
        )(
            var6,
            ClientDebugOverlay.#field_6987,
            var5,
            var3 as {
                method_1177: () => { method_1178: () => unknown };
                method_1179: () => unknown;
                method_1180: (arg0: number) => unknown;
                method_1181: (
                    arg0: number,
                    arg1: number
                ) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
                method_1182: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_1190 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_1190)(var6, var3),
            TextAlignment.field_1320,
            var7,
            255
        );
    }

    // 855 obf: bootstrap.bim._rw
    static method_124(): undefined {
        if (!ClientDebugOverlay.#field_6977) {
            return;
        }
        ClientDebugOverlay.#field_6978 = Math.floor(GameShell.method_296());
        ClientDebugOverlay.#field_6981 = Math.floor(GameShell.method_303()!);
        ClientDebugOverlay.#field_6979 = Math.floor(GameShell.method_301()!);
        ClientDebugOverlay.#field_6980 = Math.floor(GameShell.method_302()!);
        ClientDebugOverlay.#field_6984 = ClientDebugOverlay.#field_6976.js5ResourceProvider.method_1542();
        ClientDebugOverlay.#field_6985 = ClientDebugOverlay.#field_6976.field_3615.method_1542();
        ClientDebugOverlay.#field_6986 = ClientDebugOverlay.#field_6976.field_2774.method_2406() + '%';
    }
}
