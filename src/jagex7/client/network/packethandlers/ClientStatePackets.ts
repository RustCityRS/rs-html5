import type { class_118 } from '../../../unidentified/class_118';
import type { SceneManager } from '../../../game/runetek5/scene/SceneManager';
import type { ConnectionManager } from '../ConnectionManager';
import type { DelayedStateChange } from '../../logic/DelayedStateChange';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import type { LoginManager } from '../../login/LoginManager';
import type { WorldSwitcher_ } from '../../login/WorldSwitcher';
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
import { class_139 } from '../../../unidentified/class_139';
import { ClientState } from '../../ClientState';

// 789 obf: bootstrap.pl.a
let field_6749: number;
// 789 obf: bootstrap.pl.g
let field_6750: number;
// 789 obf: bootstrap.pl.b
let field_6751: number;
// 789 obf: bootstrap.pl.f
let field_6752: number;

// 789 obf: bootstrap.pl.h
let field_6753: {
    // 789 obf: bootstrap.clientParameters
    clientParameters: { field_2498: { value: { id: number } } };
    // 789 obf: bootstrap._cig
    field_3255: typeof LoginManager;
    // 789 obf: bootstrap._ckz
    field_2510: typeof WorldSwitcher_;

    // 789 obf: bootstrap._cka
    method_2229: (arg0: number) => void;
    // 789 obf: bootstrap._clq
    field_2370: { method_3937: () => boolean; method_3938: () => void };
    // 789 obf: bootstrap._cms
    field_1663: typeof PlayerList;
    // 789 obf: bootstrap._cnp
    field_1706: typeof MainLogicManager;
    // 789 obf: bootstrap._ckr
    sceneManager: {
        method_1785: () => unknown;
        method_3939: (arg0: CoordGrid, arg1: number, arg2: unknown[][][], arg3: unknown, arg4: unknown) => boolean;
        method_1996: (arg0: CoordGrid, arg1: unknown) => boolean;
    };
    // 789 obf: bootstrap._coj
    interfaceManager: { method_2306: () => void };
    // 789 obf: bootstrap._cmv
    field_3076: typeof MiniMenu;
    // 789 obf: bootstrap._cmm
    field_3250: typeof DelayedStateChange;
    // 789 obf: bootstrap._oe
    field_1707: { method_3194: (arg0: HookRequest) => void; method_3879: (arg0: unknown, arg1: number, arg2: number) => void };

    // 789 obf: bootstrap._cjz
    getMainState: () => number;

    // 789 obf: bootstrap._ckg
    method_2755: () => { method_2202: (arg0: number) => void };

    // 789 obf: bootstrap._ckb
    method_1784: () =>
        | { method_2174: () => number; method_2175: (arg0: number) => void }
        | { method_2176: () => number; method_2177: (arg0: number) => void };
};
// 789 obf: bootstrap.pl.e
let field_6754: string;

// 789 obf: bootstrap.pl.d
// 789 obf: bootstrap.pl
export class ClientStatePackets {
    private constructor() {}

    // 789 obf: bootstrap.pl._bi
    static method_27(arg0: {
        // 789 obf: bootstrap.clientParameters
        clientParameters: { field_2498: { value: { id: number } } };
        // 789 obf: bootstrap._cig
        field_3255: typeof LoginManager;
        // 789 obf: bootstrap._ckz
        field_2510: typeof WorldSwitcher_;

        // 789 obf: bootstrap._cka
        method_2229: (arg0: number) => void;
        // 789 obf: bootstrap._clq
        field_2370: typeof ConnectionManager;
        // 789 obf: bootstrap._cms
        field_1663: typeof PlayerList;
        // 789 obf: bootstrap._cnp
        field_1706: typeof MainLogicManager;
        // 789 obf: bootstrap._ckr
        sceneManager: typeof SceneManager;
        // 789 obf: bootstrap._coj
        interfaceManager: { method_2306: () => void };
        // 789 obf: bootstrap._cmv
        field_3076: typeof MiniMenu;
        // 789 obf: bootstrap._cmm
        field_3250: typeof DelayedStateChange;
        // 789 obf: bootstrap._oe
        field_1707: { method_3194: (arg0: HookRequest) => void; method_3879: (arg0: unknown, arg1: number, arg2: number) => void };

        // 789 obf: bootstrap._cjz
        getMainState: () => number;

        // 789 obf: bootstrap._ckg
        method_2755: () => { method_2202: (arg0: number) => void };

        // 789 obf: bootstrap._ckb
        method_1784: () => { method_2174: () => number; method_2175: (arg0: number) => void } | class_118;
    }): void {
        field_6753 = arg0;
        field_6754 = LocalisedText.field_2895[field_6753.clientParameters.field_2498.value.id];
    }
}

// 789 obf: bootstrap.ia._fms._bdk
class_139.field_2648.method_2309 = (arg0, arg1): void => {
    field_6753.field_3255.method_2280(field_6753.field_3255.method_2263());
};

// 789 obf: bootstrap.ia._fmu._bdk
class_139.field_2649.method_2309 = (arg0, arg1): void => {
    field_6753.field_3255.method_2280(false);
};

// 789 obf: bootstrap.ia._fnm._bdk
class_139.field_2659.method_2309 = (arg0, arg1): void => {
    const var1 = arg0.method_46();
    const var2 = arg0.method_305();
    const var3 = arg0.g1() === 1;
    field_6753.field_2510.method_3930(var3);
    field_6753.field_2510.method_3929();
    field_6753.field_2510.method_3858(var1, var2);
    field_6753.method_2229(ClientState.field_2244);
};
{
    field_6749 = 1;
    field_6750 = 2;
    field_6751 = 3;
    field_6752 = 4;
    class_139.field_2650.method_2309 = (arg0: Packet, arg1) => {
        if (field_6753.field_2370.method_3937()) {
            field_6753.field_1663.method_2241(arg0, arg1);
        }
        let var1: unknown;
        const var2 = arg0.method_321();
        const var3 = arg0.method_46();
        const var4 = arg0.method_46();
        const var5 = arg0.g1();
        if (var5 === field_6749) {
            var1 = BuildMode.field_3347;
        } else if (var5 === field_6750) {
            var1 = BuildMode.field_3348;
        } else if (var5 === field_6751) {
            var1 = BuildMode.field_3349;
        } else if (var5 === field_6752) {
            var1 = BuildMode.field_3350;
        }

        const var6 = arg0.g1();
        const var7 = (var6 & 1) !== 0;
        if (var2 !== 3) {
            throw new Error('1167 ' + var2);
        }
        const var8 = Math.floor(field_6753.field_1706.method_3049() / MapConstants.field_100);
        const var9 = {
            x: (var3 - Math.floor(var8 / 2)) * 8,
            field_118: (var4 - Math.floor(var8 / 2)) * 8
        };
        const var10 = new CoordGrid(
            0,
            var9.x + field_6753.field_1706.method_3049() / 2,
            var9.field_118 + field_6753.field_1706.method_3049() / 2
        );
        arg0.method_312();
        const var11 = new Array<number[][]>(MapConstants.field_98);
        for (let var12 = 0; var12 < MapConstants.field_98; var12++) {
            var11[var12] = new Array<number[]>(var8);
            for (let var13 = 0; var13 < var8; var13++) {
                var11[var12][var13] = new Array<number>(var8);
                for (let var14 = 0; var14 < var8; var14++) {
                    const var15 = arg0.method_313(1);
                    if (var15 === 1) {
                        var11[var12][var13][var14] = arg0.method_313(26);
                    } else {
                        var11[var12][var13][var14] = -1;
                    }
                }
            }
        }
        arg0.method_315();
        const var16 = field_6753.sceneManager.method_1785();
        if (var1 === BuildMode.field_3347 || var1 === BuildMode.field_3349 || var16 === null) {
            if (!field_6753.sceneManager.method_3939(var10, var8, var11, field_6753.field_1706.method_1998(), var1)) {
                return true;
            }
        } else {
            (field_6753.sceneManager.method_1785() as { method_3710: (arg0: number[][][], arg1: unknown) => void }).method_3710(
                var11,
                var1
            );
            field_6753.interfaceManager.method_2306();
        }
        RGBAImage.method_261();
        field_6753.field_1706.method_2814().setPosition(new Float32Array([var9.x * 512 + 26624, 5e3, var9.field_118 * 512 + 26624]));
        field_6753.field_1706.method_3053(var1, var9);
        if (field_6753.field_2370.method_3937()) {
            field_6753.field_2370.method_3938();
        }
    };

    class_139.field_2651.method_2309 = (arg0: Packet, arg1) => {
        if (field_6753.field_2370.method_3937()) {
            field_6753.field_1663.method_2241(arg0, arg1);
        }
        const var1 = arg0.method_322();
        const var2 = arg0.method_323();
        const var3 = arg0.method_46();
        const var4 = arg0.method_321() === 1;
        const var5 = arg0.method_332();
        if (var2 !== 3) {
            throw new Error('1168 ' + var2);
        }
        const var6 = {
            x: (var3 - (field_6753.field_1706.method_3049() >> 4)) * 8,
            field_118: (var5 - (field_6753.field_1706.method_3049() >> 4)) * 8
        };
        const var7 = new CoordGrid(
            0,
            var6.x + field_6753.field_1706.method_3049() / 2,
            var6.field_118 + field_6753.field_1706.method_3049() / 2
        );
        const var8 = field_6753.sceneManager.method_1785();
        const var9 = (
            WorldMapAreas.method_1964 as ((arg0: typeof var7) => ReturnType<typeof WorldMapAreas.method_1964>) &
                typeof WorldMapAreas.method_1964
        )(var7);
        if (var8 === null || (var8 as typeof var8 & { method_1903: () => unknown }).method_1903() !== var9) {
            if (!field_6753.sceneManager.method_1996(var7, field_6753.field_1706.method_1998())) {
                return true;
            }
            RGBAImage.method_261();
            field_6753.field_1706
                .method_2814()
                .setPosition(
                    new Float32Array([
                        var6.x * 512 + (field_6753.field_1706.method_3049() / 2) * 512,
                        5e3,
                        var6.field_118 * 512 + (field_6753.field_1706.method_3049() / 2) * 512
                    ])
                );
        }
        field_6753.field_1706.method_3053(BuildMode.field_189, var6);
        if (field_6753.field_2370.method_3937()) {
            field_6753.field_2370.method_3938();
        }
    };

    class_139.field_2596.method_2309 = (arg0, arg1: number): void => {
        const var1 = arg1 > 2 ? arg0.method_305() : field_6754;
        let var2 = arg1 > 0 ? arg0.method_46() : -1;
        if (var2 === 65535) {
            var2 = -1;
        }
        field_6753.field_3076.method_3940(var1, var2);
    };

    class_139.field_2565.method_2309 = (arg0: Packet, arg1): void => {
        const var1 = arg0.method_322();
        const var2 = arg0.method_323();
        let var3: number;
        let var4: number;
        if (var1 === 255) {
            var3 = -1;
            var4 = -1;
        } else {
            const var5 = field_6753.field_1706.method_2298();
            var3 = (var5.x + var1) * MapConstants.field_101;
            var4 = (var5.field_118 + var2) * MapConstants.field_101;
        }
        field_6753.field_3250.method_2097(true, var3, var4);
    };
}
// 789 obf: bootstrap.pl.c
let field_6756 = 0;

// 789 obf: bootstrap.ia._fkf._bdk
class_139.field_2620.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_305();

    const var2 = {
        field_3014: new Array<{ isObject: boolean; isInteger: boolean; value: number }>(var1.length)
    } as {
        // 789 obf: bootstrap._hki
        field_3014: { isObject: boolean; isInteger: boolean; value: number }[];
        // 789 obf: bootstrap.scriptID
        scriptID: number;
    };

    field_6753.field_3250.method_2089();
    for (let var3 = var2.field_3014.length - 1; var3 >= 0; var3--) {
        if (var1.charAt(var3) === 's') {
            (var2.field_3014[var3] as
                { isObject: boolean; isInteger: boolean; value: number } | { isObject: true; isInteger: false; value: string | number }) = {
                isObject: true,
                isInteger: false,
                value: arg0.method_305()
            };
        } else {
            var2.field_3014[var3] = {
                isObject: false,
                isInteger: true,
                value: arg0.g4s()
            };
        }
    }
    var2.scriptID = arg0.g4();
    const var4 = new HookRequest(var2, field_6756++);
    field_6753.field_1707.method_3194(var4);
};

// 789 obf: bootstrap.ia._fmq._bdk
class_139.field_2647.method_2309 = (arg0, arg1): void => {
    let var1 = arg0.method_46();
    if (field_6753.getMainState() === ClientState.field_2239) {
        var1 *= 2.5;
    } else {
        var1 *= 30;
    }
    field_6753.method_2755().method_2202(var1);
};

// 789 obf: bootstrap.ia._fom._bdk
class_139.field_2671.method_2309 = (arg0, arg1): void => {
    const var1 = arg0.g4s();
    const var2 = field_6753.method_1784();
    if (var2 !== undefined) {
        if ((var2 as typeof var2 & { method_2174: () => number }).method_2174() !== var1) {
            (var2 as typeof var2 & { method_2175: (arg0: number) => void }).method_2175(var1);
            field_6753.field_1707.method_3879(ClientTriggerType.field_1888, -1, -1);
        }
    }
};

// 789 obf: bootstrap.ia._fon._bdk
class_139.field_2672.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_351();
    const var2 = field_6753.method_1784();
    if (var2 !== undefined) {
        if ((var2 as typeof var2 & { method_2176: () => unknown }).method_2176() !== var1) {
            (var2 as typeof var2 & { method_2177: (arg0: unknown) => void }).method_2177(var1);
            field_6753.field_1707.method_3879(ClientTriggerType.field_1890, -1, -1);
        }
    }
};
