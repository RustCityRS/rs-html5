import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import { ModeWhere } from '../../../constants/ModeWhere';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../graphics/runetek7/fonts/TextAlignment';
import { HardCodedSprites } from '../../draw/HardCodedSprites';

// 854 obf: bootstrap.bqq.c
// 854 obf: bootstrap.bqq
export class ClientDebugOverlay {
    // Candidate method: _bg = init
    // Candidate method: _rz = mainLogic
    // 854 obf: bootstrap.bqq.j
    static #field_6793: {
        // 854 obf: bootstrap.clientParameters
        clientParameters: { field_2584: { value: unknown } };
        // 854 obf: bootstrap._clm
        field_2343: { method_1336: (arg0: number) => { method_1320: () => { method_99: unknown } | { method_100: unknown } } };
        // 854 obf: bootstrap._bj
        js5ResourceProvider: { method_1021: () => string };
        // 854 obf: bootstrap._cqi
        field_3211: { method_1021: () => string };
        // 854 obf: bootstrap._coq
        field_2582: typeof MainLogicManager;
    };

    // 854 obf: bootstrap.bqq.o
    static #field_6794 = false;

    // 854 obf: bootstrap.bqq.k
    static #field_6795 = 0;

    // 854 obf: bootstrap.bqq.g
    static #field_6796 = 0;

    // 854 obf: bootstrap.bqq.i
    static #field_6797 = 0;

    // 854 obf: bootstrap.bqq.n
    static #field_6798 = 0;

    // 854 obf: bootstrap.bqq.m
    static #field_6799 = 'Disconnected';

    // 854 obf: bootstrap.bqq.h
    static #field_6800 = 'Disconnected';

    // 854 obf: bootstrap.bqq.e
    static #field_6801 = 'Disconnected';

    // 854 obf: bootstrap.bqq.d
    static #field_6802 = 'Disconnected';

    // 854 obf: bootstrap.bqq.b
    static #field_6803 = '100%';

    // 854 obf: bootstrap.bqq.q
    static #field_6804 = 0;

    // 854 obf: bootstrap.bqq.a
    static #field_6805 = 0;

    private constructor() {}

    // 854 obf: bootstrap.bqq._oay
    static method_3971(arg0: boolean): void {
        ClientDebugOverlay.#field_6794 = arg0;
    }

    // 854 obf: bootstrap.bqq._oaz
    static method_2914(): void {
        ClientDebugOverlay.#field_6794 = !ClientDebugOverlay.#field_6794;
    }

    // 854 obf: bootstrap.bqq._oba
    static method_2915(): boolean {
        return ClientDebugOverlay.#field_6794;
    }

    // 854 obf: bootstrap.bqq._obd
    static setWorldActivity(arg0: string): void {
        ClientDebugOverlay.#field_6799 = arg0;
    }

    // 854 obf: bootstrap.bqq._obe
    static setLobbyActivity(arg0: string): void {
        ClientDebugOverlay.#field_6800 = arg0;
    }

    // 854 obf: bootstrap.bqq._obg
    static method_3972(arg0: string): void {
        ClientDebugOverlay.#field_6801 = arg0;
    }

    // 854 obf: bootstrap.bqq._bg
    static method_1(arg0: {
        // 854 obf: bootstrap.clientParameters
        clientParameters: { field_2584: { value: unknown } };
        // 854 obf: bootstrap._clm
        field_2343: { method_1336: (arg0: number) => { method_1320: () => { method_99: unknown } | { method_100: unknown } } };
        // 854 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 854 obf: bootstrap._cqi
        field_3211: { method_1021: () => string };
        // 854 obf: bootstrap._coq
        field_2582: typeof MainLogicManager;
    }): void {
        ClientDebugOverlay.#field_6793 = arg0;
        ClientDebugOverlay.#field_6794 =
            ClientDebugOverlay.#field_6793.clientParameters.field_2584.value !== ModeWhere.field_1063 &&
            ClientDebugOverlay.#field_6793.clientParameters.field_2584.value !== ModeWhere.field_1064;
    }

    // 854 obf: bootstrap.bqq._jda
    static setPos(arg0: number, arg1: number): void {
        ClientDebugOverlay.#field_6804 = arg0;
        ClientDebugOverlay.#field_6805 = arg1 + 15;
    }

    // 854 obf: bootstrap.bqq._jg
    static mainDraw(): undefined {
        if (!ClientDebugOverlay.#field_6794) {
            return;
        }
        const var1 = 2;
        const var2 = HardCodedSprites.field_2330.field_2332.field_587;
        if (var2 === -1) {
            return;
        }
        const var3 = ClientDebugOverlay.#field_6793.field_2343.method_1336(var2);
        if (var3 === null) {
            return;
        }
        const var4 =
            (var3.method_1320() as ({ method_99: unknown } | { method_100: unknown }) & { method_99: () => number }).method_99() +
            (var3.method_1320() as ({ method_99: unknown } | { method_100: unknown }) & { method_100: () => number }).method_100();
        let var5 = ClientDebugOverlay.#field_6805;
        let var6 = 'FPS : ' + ClientDebugOverlay.#field_6795;
        (
            FontRenderer.method_1325 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_1320: () => { method_99: () => unknown };
                    method_1321: () => unknown;
                    method_1322: (arg0: number) => unknown;
                    method_1323: (
                        arg0: number,
                        arg1: number
                    ) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
                    method_1324: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_1325
        )(
            var6,
            ClientDebugOverlay.#field_6804,
            var5,
            var3 as {
                method_1320: () => { method_99: () => unknown };
                method_1321: () => unknown;
                method_1322: (arg0: number) => unknown;
                method_1323: (
                    arg0: number,
                    arg1: number
                ) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
                method_1324: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_1328 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_1328)(var6, var3),
            TextAlignment.field_1372,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        if (GameShell.method_1211() > 0) {
            var6 =
                (GameShell.method_1210() ? 'Filtered FPS' : 'FPS') +
                ' over ' +
                GameShell.method_1211() +
                ' seconds: Min: ' +
                ClientDebugOverlay.#field_6796 +
                ', Max: ' +
                ClientDebugOverlay.#field_6797 +
                ', Mean: ' +
                ClientDebugOverlay.#field_6798;
            (
                FontRenderer.method_1325 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: {
                        method_1320: () => { method_99: () => unknown };
                        method_1321: () => unknown;
                        method_1322: (arg0: number) => unknown;
                        method_1323: (
                            arg0: number,
                            arg1: number
                        ) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
                        method_1324: (arg0: number) => { left: number; top: number };
                    },
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number
                ) => void) &
                    typeof FontRenderer.method_1325
            )(
                var6,
                ClientDebugOverlay.#field_6804,
                var5,
                var3 as {
                    method_1320: () => { method_99: () => unknown };
                    method_1321: () => unknown;
                    method_1322: (arg0: number) => unknown;
                    method_1323: (
                        arg0: number,
                        arg1: number
                    ) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
                    method_1324: (arg0: number) => { left: number; top: number };
                },
                (FontRenderer.method_1328 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_1328)(var6, var3),
                TextAlignment.field_1372,
                0xffff00ff,
                255
            );
            var5 += var4 + var1;
        }
        var6 = 'Game : ' + ClientDebugOverlay.#field_6799;
        (
            FontRenderer.method_1325 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_1320: () => { method_99: () => unknown };
                    method_1321: () => unknown;
                    method_1322: (arg0: number) => unknown;
                    method_1323: (
                        arg0: number,
                        arg1: number
                    ) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
                    method_1324: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_1325
        )(
            var6,
            ClientDebugOverlay.#field_6804,
            var5,
            var3 as {
                method_1320: () => { method_99: () => unknown };
                method_1321: () => unknown;
                method_1322: (arg0: number) => unknown;
                method_1323: (
                    arg0: number,
                    arg1: number
                ) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
                method_1324: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_1328 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_1328)(var6, var3),
            TextAlignment.field_1372,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Lobby : ' + ClientDebugOverlay.#field_6800;
        (
            FontRenderer.method_1325 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_1320: () => { method_99: () => unknown };
                    method_1321: () => unknown;
                    method_1322: (arg0: number) => unknown;
                    method_1323: (
                        arg0: number,
                        arg1: number
                    ) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
                    method_1324: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_1325
        )(
            var6,
            ClientDebugOverlay.#field_6804,
            var5,
            var3 as {
                method_1320: () => { method_99: () => unknown };
                method_1321: () => unknown;
                method_1322: (arg0: number) => unknown;
                method_1323: (
                    arg0: number,
                    arg1: number
                ) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
                method_1324: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_1328 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_1328)(var6, var3),
            TextAlignment.field_1372,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Cache : ' + ClientDebugOverlay.#field_6801;
        (
            FontRenderer.method_1325 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_1320: () => { method_99: () => unknown };
                    method_1321: () => unknown;
                    method_1322: (arg0: number) => unknown;
                    method_1323: (
                        arg0: number,
                        arg1: number
                    ) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
                    method_1324: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_1325
        )(
            var6,
            ClientDebugOverlay.#field_6804,
            var5,
            var3 as {
                method_1320: () => { method_99: () => unknown };
                method_1321: () => unknown;
                method_1322: (arg0: number) => unknown;
                method_1323: (
                    arg0: number,
                    arg1: number
                ) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
                method_1324: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_1328 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_1328)(var6, var3),
            TextAlignment.field_1372,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Preload : ' + ClientDebugOverlay.#field_6802;
        (
            FontRenderer.method_1325 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_1320: () => { method_99: () => unknown };
                    method_1321: () => unknown;
                    method_1322: (arg0: number) => unknown;
                    method_1323: (
                        arg0: number,
                        arg1: number
                    ) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
                    method_1324: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_1325
        )(
            var6,
            ClientDebugOverlay.#field_6804,
            var5,
            var3 as {
                method_1320: () => { method_99: () => unknown };
                method_1321: () => unknown;
                method_1322: (arg0: number) => unknown;
                method_1323: (
                    arg0: number,
                    arg1: number
                ) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
                method_1324: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_1328 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_1328)(var6, var3),
            TextAlignment.field_1372,
            0xffff00ff,
            255
        );
        var5 += var4 + var1;
        var6 = 'Build state : ' + ClientDebugOverlay.#field_6803;
        let var7 = 0xffff00ff;
        if (ClientDebugOverlay.#field_6803 !== '100%') {
            var7 = 0xff0000ff;
        }
        (
            FontRenderer.method_1325 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_1320: () => { method_99: () => unknown };
                    method_1321: () => unknown;
                    method_1322: (arg0: number) => unknown;
                    method_1323: (
                        arg0: number,
                        arg1: number
                    ) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
                    method_1324: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number
            ) => void) &
                typeof FontRenderer.method_1325
        )(
            var6,
            ClientDebugOverlay.#field_6804,
            var5,
            var3 as {
                method_1320: () => { method_99: () => unknown };
                method_1321: () => unknown;
                method_1322: (arg0: number) => unknown;
                method_1323: (
                    arg0: number,
                    arg1: number
                ) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
                method_1324: (arg0: number) => { left: number; top: number };
            },
            (FontRenderer.method_1328 as ((arg0: string, arg1: typeof var3) => number) & typeof FontRenderer.method_1328)(var6, var3),
            TextAlignment.field_1372,
            var7,
            255
        );
    }

    // 854 obf: bootstrap.bqq._rz
    static method_291(): undefined {
        if (!ClientDebugOverlay.#field_6794) {
            return;
        }
        ClientDebugOverlay.#field_6795 = Math.floor(GameShell.method_1208());
        ClientDebugOverlay.#field_6798 = Math.floor(GameShell.method_1215()!);
        ClientDebugOverlay.#field_6796 = Math.floor(GameShell.method_1213()!);
        ClientDebugOverlay.#field_6797 = Math.floor(GameShell.method_1214()!);
        ClientDebugOverlay.#field_6801 = ClientDebugOverlay.#field_6793.js5ResourceProvider.method_1021();
        ClientDebugOverlay.#field_6802 = ClientDebugOverlay.#field_6793.field_3211.method_1021();
        ClientDebugOverlay.#field_6803 = ClientDebugOverlay.#field_6793.field_2582.method_3432() + '%';
    }
}
