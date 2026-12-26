import type { class_9 } from '../../../unidentified/class_9';
import type { SceneManager } from '../../../game/runetek5/scene/SceneManager';
import type { ConnectionManager } from '../ConnectionManager';
import type { DelayedStateChange } from '../../logic/DelayedStateChange';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import type { LoginManager } from '../../login/LoginManager';
import type { WorldSwitcher } from '../../login/WorldSwitcher';
import type { MiniMenu } from '../../minimenu/MiniMenu';
import type { PlayerList } from '../../scene/PlayerList';
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { BuildMode } from '../../../game/runetek5/scene/BuildMode';
import { WorldMapAreas } from '../../../game/runetek5/scene/worldmap/WorldMapAreas';
import { ClientTriggerType } from '../../../game/runetek5/script/ClientTriggerType';
import { HookRequest } from '../../../game/runetek5/script/HookRequest';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { RGBAImage } from '../../../image/RGBAImage';
import { class_137 } from '../../../unidentified/class_137';
import { ClientState } from '../../ClientState';

// 822 obf: bootstrap.by.a
let field_6251: number;
// 822 obf: bootstrap.by.j
let field_6252: number;
// 822 obf: bootstrap.by.c
let field_6253: number;
// 822 obf: bootstrap.by.g
let field_6254: number;

// 822 obf: bootstrap.by.i
let field_6255: {
    // 822 obf: bootstrap.clientParameters
    clientParameters: { field_2564: { value: { id: number } } };
    // 822 obf: bootstrap._cik
    field_2578: typeof LoginManager;
    // 822 obf: bootstrap._clf
    field_3415: typeof WorldSwitcher;

    // 822 obf: bootstrap._ckc
    method_3022: (arg0: number) => void;
    // 822 obf: bootstrap._clv
    field_2356: { method_3374: () => boolean; method_3375: () => void };
    // 822 obf: bootstrap._cnc
    field_1592: typeof PlayerList;
    // 822 obf: bootstrap._coc
    field_1653: typeof MainLogicManager;
    // 822 obf: bootstrap._cla
    sceneManager: {
        method_1810: () => unknown;
        method_3377: (arg0: CoordGrid, arg1: number, arg2: unknown[][][], arg3: unknown, arg4: unknown) => boolean;
        method_3282: (arg0: CoordGrid, arg1: unknown) => boolean;
    };
    // 822 obf: bootstrap._coy
    interfaceManager: { method_2499: () => void };
    // 822 obf: bootstrap._cng
    field_3362: typeof MiniMenu;
    // 822 obf: bootstrap._cmv
    field_3261: typeof DelayedStateChange;
    // 822 obf: bootstrap._og
    field_1654: { method_3313: (arg0: HookRequest) => void; method_3379: (arg0: unknown, arg1: number, arg2: number) => void };

    // 822 obf: bootstrap._ckb
    getMainState: () => number;

    // 822 obf: bootstrap._cko
    method_2314: () => { method_2665: (arg0: number) => void };

    // 822 obf: bootstrap._cke
    method_1809: () =>
        | { method_1911: () => unknown; method_1912: (arg0: number) => void }
        | { method_1913: () => number; method_1914: (arg0: number) => void };
};
// 822 obf: bootstrap.by.h
let field_6256: string;

// 822 obf: bootstrap.by.e
// 822 obf: bootstrap.by
export class ClientStatePackets {
    private constructor() {}

    // 822 obf: bootstrap.by._bg
    static method_1(arg0: {
        // 822 obf: bootstrap.clientParameters
        clientParameters: { field_2564: { value: { id: number } } };
        // 822 obf: bootstrap._cik
        field_2578: typeof LoginManager;
        // 822 obf: bootstrap._clf
        field_3415: typeof WorldSwitcher;

        // 822 obf: bootstrap._ckc
        method_3022: (arg0: number) => void;
        // 822 obf: bootstrap._clv
        field_2356: typeof ConnectionManager;
        // 822 obf: bootstrap._cnc
        field_1592: typeof PlayerList;
        // 822 obf: bootstrap._coc
        field_1653: typeof MainLogicManager;
        // 822 obf: bootstrap._cla
        sceneManager: typeof SceneManager;
        // 822 obf: bootstrap._coy
        interfaceManager: { method_2499: () => void };
        // 822 obf: bootstrap._cng
        field_3362: typeof MiniMenu;
        // 822 obf: bootstrap._cmv
        field_3261: typeof DelayedStateChange;
        // 822 obf: bootstrap._og
        field_1654: { method_3313: (arg0: HookRequest) => void; method_3379: (arg0: unknown, arg1: number, arg2: number) => void };

        // 822 obf: bootstrap._ckb
        getMainState: () => number;

        // 822 obf: bootstrap._cko
        method_2314: () => { method_2665: (arg0: number) => void };

        // 822 obf: bootstrap._cke
        method_1809: () => class_9;
    }): void {
        field_6255 = arg0;
        field_6256 = LocalisedText.field_2493[field_6255.clientParameters.field_2564.value.id];
    }
}

// 822 obf: bootstrap.tk._fqc._bdy
class_137.field_2306.method_2159 = (arg0, arg1): void => {
    field_6255.field_2578.method_3372(field_6255.field_2578.method_3373());
};

// 822 obf: bootstrap.tk._fqe._bdy
class_137.field_2307.method_2159 = (arg0, arg1): void => {
    field_6255.field_2578.method_3372(false);
};

// 822 obf: bootstrap.tk._fqq._bdy
class_137.field_2313.method_2159 = (arg0, arg1): void => {
    const var1 = arg0.method_116();
    const var2 = arg0.method_841();
    const var3 = arg0.g1() === 1;
    field_6255.field_3415.method_2111(var3);
    field_6255.field_3415.method_2109();
    field_6255.field_3415.method_2100(var1, var2);
    field_6255.method_3022(ClientState.field_3253);
};
{
    field_6251 = 1;
    field_6252 = 2;
    field_6253 = 3;
    field_6254 = 4;
    class_137.field_2308.method_2159 = (arg0: Packet, arg1) => {
        if (field_6255.field_2356.method_3374()) {
            field_6255.field_1592.method_3376(arg0, arg1);
        }
        let var1: unknown;
        const var2 = arg0.method_865();
        const var3 = arg0.g1();
        const var4 = arg0.method_857();
        if (var4 === field_6251) {
            var1 = BuildMode.field_2177;
        } else if (var4 === field_6252) {
            var1 = BuildMode.field_2178;
        } else if (var4 === field_6253) {
            var1 = BuildMode.field_2179;
        } else if (var4 === field_6254) {
            var1 = BuildMode.field_2180;
        }

        const var5 = arg0.method_116();
        const var6 = arg0.method_857();
        const var7 = (var6 & 1) !== 0;
        if (var3 !== 3) {
            throw new Error('1484 ' + var3);
        }
        const var8 = Math.floor(field_6255.field_1653.method_2353() / MapConstants.field_1132);
        const var9 = {
            x: (var5 - Math.floor(var8 / 2)) * 8,
            field_1519: (var2 - Math.floor(var8 / 2)) * 8
        };
        const var10 = new CoordGrid(
            0,
            var9.x + field_6255.field_1653.method_2353() / 2,
            var9.field_1519 + field_6255.field_1653.method_2353() / 2
        );
        arg0.method_847();
        const var11 = new Array<number[][]>(MapConstants.field_387);
        for (let var12 = 0; var12 < MapConstants.field_387; var12++) {
            var11[var12] = new Array<number[]>(var8);
            for (let var13 = 0; var13 < var8; var13++) {
                var11[var12][var13] = new Array<number>(var8);
                for (let var14 = 0; var14 < var8; var14++) {
                    const var15 = arg0.method_848(1);
                    if (var15 === 1) {
                        var11[var12][var13][var14] = arg0.method_848(26);
                    } else {
                        var11[var12][var13][var14] = -1;
                    }
                }
            }
        }
        arg0.method_850();
        const var16 = field_6255.sceneManager.method_1810();
        if (var1 === BuildMode.field_2177 || var1 === BuildMode.field_2179 || var16 === null) {
            if (!field_6255.sceneManager.method_3377(var10, var8, var11, field_6255.field_1653.method_2354(), var1)) {
                return true;
            }
        } else {
            (field_6255.sceneManager.method_1810() as { method_3380: (arg0: number[][][], arg1: unknown) => void }).method_3380(
                var11,
                var1
            );
            field_6255.interfaceManager.method_2499();
        }
        RGBAImage.method_565();
        field_6255.field_1653.method_3021().setPosition(new Float32Array([var9.x * 512 + 26624, 5e3, var9.field_1519 * 512 + 26624]));
        field_6255.field_1653.method_3294(var1, var9);
        if (field_6255.field_2356.method_3374()) {
            field_6255.field_2356.method_3375();
        }
    };

    class_137.field_2309.method_2159 = (arg0: Packet, arg1) => {
        if (field_6255.field_2356.method_3374()) {
            field_6255.field_1592.method_3376(arg0, arg1);
        }
        const var1 = arg0.method_865();
        const var2 = arg0.method_858() === 1;
        const var3 = arg0.method_865();
        const var4 = arg0.method_856();
        const var5 = arg0.method_858();
        if (var5 !== 3) {
            throw new Error('1485 ' + var5);
        }
        const var6 = {
            x: (var3 - (field_6255.field_1653.method_2353() >> 4)) * 8,
            field_1519: (var1 - (field_6255.field_1653.method_2353() >> 4)) * 8
        };
        const var7 = new CoordGrid(
            0,
            var6.x + field_6255.field_1653.method_2353() / 2,
            var6.field_1519 + field_6255.field_1653.method_2353() / 2
        );
        const var8 = field_6255.sceneManager.method_1810();
        const var9 = (
            WorldMapAreas.method_2310 as ((arg0: typeof var7) => ReturnType<typeof WorldMapAreas.method_2310>) &
                typeof WorldMapAreas.method_2310
        )(var7);
        if (var8 === null || (var8 as typeof var8 & { method_3303: () => unknown }).method_3303() !== var9) {
            if (!field_6255.sceneManager.method_3282(var7, field_6255.field_1653.method_2354())) {
                return true;
            }
            RGBAImage.method_565();
            field_6255.field_1653
                .method_3021()
                .setPosition(
                    new Float32Array([
                        var6.x * 512 + (field_6255.field_1653.method_2353() / 2) * 512,
                        5e3,
                        var6.field_1519 * 512 + (field_6255.field_1653.method_2353() / 2) * 512
                    ])
                );
        }
        field_6255.field_1653.method_3294(BuildMode.field_52, var6);
        if (field_6255.field_2356.method_3374()) {
            field_6255.field_2356.method_3375();
        }
    };

    class_137.field_2240.method_2159 = (arg0, arg1: number): void => {
        const var1 = arg1 > 2 ? arg0.method_841() : field_6256;
        let var2 = arg1 > 0 ? arg0.method_116() : -1;
        if (var2 === 65535) {
            var2 = -1;
        }
        field_6255.field_3362.method_3378(var1, var2);
    };

    class_137.field_2209.method_2159 = (arg0: Packet, arg1): void => {
        const var1 = arg0.g1();
        const var2 = arg0.method_858();
        let var3: number;
        let var4: number;
        if (var2 === 255) {
            var3 = -1;
            var4 = -1;
        } else {
            const var5 = field_6255.field_1653.method_2352();
            var3 = (var5.x + var2) * MapConstants.field_1133;
            var4 = (var5.field_1519 + var1) * MapConstants.field_1133;
        }
        field_6255.field_3261.method_2970(true, var3, var4);
    };
}
// 822 obf: bootstrap.by.d
let field_6258 = 0;

// 822 obf: bootstrap.tk._fnq._bdy
class_137.field_2264.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_841();

    const var2 = {
        field_3181: new Array<{ isObject: boolean; isInteger: boolean; value: number }>(var1.length)
    } as {
        // 822 obf: bootstrap._hnu
        field_3181: { isObject: boolean; isInteger: boolean; value: number }[];
        // 822 obf: bootstrap.scriptID
        scriptID: number;
    };

    field_6255.field_3261.method_3242();
    for (let var3 = var2.field_3181.length - 1; var3 >= 0; var3--) {
        if (var1.charAt(var3) === 's') {
            (var2.field_3181[var3] as
                { isObject: boolean; isInteger: boolean; value: number } | { isObject: true; isInteger: false; value: string | number }) = {
                isObject: true,
                isInteger: false,
                value: arg0.method_841()
            };
        } else {
            var2.field_3181[var3] = {
                isObject: false,
                isInteger: true,
                value: arg0.g4s()
            };
        }
    }
    var2.scriptID = arg0.g4();
    const var4 = new HookRequest(var2, field_6258++);
    field_6255.field_1654.method_3313(var4);
};

// 822 obf: bootstrap.tk._fqb._bdy
class_137.field_2305.method_2159 = (arg0, arg1): void => {
    let var1 = arg0.method_116();
    if (field_6255.getMainState() === ClientState.field_3248) {
        var1 *= 2.5;
    } else {
        var1 *= 30;
    }
    field_6255.method_2314().method_2665(var1);
};

// 822 obf: bootstrap.tk._frp._bdy
class_137.field_2327.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_888();
    const var2 = field_6255.method_1809();
    if (var2 !== undefined) {
        if ((var2 as typeof var2 & { method_1911: () => unknown }).method_1911() !== var1) {
            (var2 as typeof var2 & { method_1912: (arg0: unknown) => void }).method_1912(var1);
            field_6255.field_1654.method_3379(ClientTriggerType.field_3339, -1, -1);
        }
    }
};

// 822 obf: bootstrap.tk._frq._bdy
class_137.field_2328.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_886();
    const var2 = field_6255.method_1809();
    if (var2 !== undefined) {
        if ((var2 as typeof var2 & { method_1913: () => unknown }).method_1913() !== var1) {
            (var2 as typeof var2 & { method_1914: (arg0: unknown) => void }).method_1914(var1);
            field_6255.field_1654.method_3379(ClientTriggerType.field_3341, -1, -1);
        }
    }
};
