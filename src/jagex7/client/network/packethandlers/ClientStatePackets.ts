import type { class_64 } from '../../../unidentified/class_64';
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
import { class_50 } from '../../../unidentified/class_50';
import { ClientState } from '../../ClientState';

// 780 obf: bootstrap.bwf.b
let field_6103: {
    // 780 obf: bootstrap.clientParameters
    clientParameters: { field_2010: { value: { id: number } } };
    // 780 obf: bootstrap._cia
    field_3755: typeof LoginManager;
    // 780 obf: bootstrap._ckw
    field_3667: typeof WorldSwitcher;

    // 780 obf: bootstrap._cjo
    method_3327: (arg0: number) => void;
    // 780 obf: bootstrap._clm
    field_2013: { method_3438: () => boolean; method_3439: () => void };
    // 780 obf: bootstrap._cmm
    field_1460: typeof PlayerList;
    // 780 obf: bootstrap._cnh
    field_1689: typeof MainLogicManager;
    // 780 obf: bootstrap._ckk
    sceneManager: {
        method_1518: () => unknown;
        method_3440: (arg0: CoordGrid, arg1: number, arg2: unknown[][][], arg3: unknown, arg4: unknown) => boolean;
        method_2627: (arg0: CoordGrid, arg1: unknown) => boolean;
    };
    // 780 obf: bootstrap._cku
    field_3094: { method_2713: () => void };
    // 780 obf: bootstrap._ckq
    field_3047: typeof MiniMenu;
    // 780 obf: bootstrap._cnc
    field_3142: typeof DelayedStateChange;
    // 780 obf: bootstrap._ob
    field_3124: { method_2779: (arg0: HookRequest) => void; method_3442: (arg0: unknown, arg1: number, arg2: number) => void };

    // 780 obf: bootstrap._cjm
    getMainState: () => number;

    // 780 obf: bootstrap._cju
    method_3169: () => { method_3315: (arg0: number) => void };

    // 780 obf: bootstrap._cjq
    method_1523: () =>
        | { method_3285: () => unknown; method_3286: (arg0: number) => void }
        | { method_3287: () => number; method_3288: (arg0: number) => void };
};
// 780 obf: bootstrap.bwf.f
let field_6104: string;

// 780 obf: bootstrap.bwf.e
// 780 obf: bootstrap.bwf
export class ClientStatePackets {
    private constructor() {}

    // 780 obf: bootstrap.bwf._bi
    static method_7(arg0: {
        // 780 obf: bootstrap.clientParameters
        clientParameters: { field_2010: { value: { id: number } } };
        // 780 obf: bootstrap._cia
        field_3755: typeof LoginManager;
        // 780 obf: bootstrap._ckw
        field_3667: typeof WorldSwitcher;

        // 780 obf: bootstrap._cjo
        method_3327: (arg0: number) => void;
        // 780 obf: bootstrap._clm
        field_2013: typeof ConnectionManager;
        // 780 obf: bootstrap._cmm
        field_1460: typeof PlayerList;
        // 780 obf: bootstrap._cnh
        field_1689: typeof MainLogicManager;
        // 780 obf: bootstrap._ckk
        sceneManager: typeof SceneManager;
        // 780 obf: bootstrap._cku
        field_3094: { method_2713: () => void };
        // 780 obf: bootstrap._ckq
        field_3047: typeof MiniMenu;
        // 780 obf: bootstrap._cnc
        field_3142: typeof DelayedStateChange;
        // 780 obf: bootstrap._ob
        field_3124: { method_2779: (arg0: HookRequest) => void; method_3442: (arg0: unknown, arg1: number, arg2: number) => void };

        // 780 obf: bootstrap._cjm
        getMainState: () => number;

        // 780 obf: bootstrap._cju
        method_3169: () => { method_3315: (arg0: number) => void };

        // 780 obf: bootstrap._cjq
        method_1523: () => class_64;
    }): void {
        field_6103 = arg0;
        field_6104 = LocalisedText.field_2489[field_6103.clientParameters.field_2010.value.id];
    }
}

// 780 obf: bootstrap.blh._fkl._beb
class_50.field_1647.method_1526 = (arg0, arg1): void => {
    field_6103.field_3755.method_3359(field_6103.field_3755.method_3342());
};

// 780 obf: bootstrap.blh._fkm._beb
class_50.field_1648.method_1526 = (arg0, arg1): void => {
    field_6103.field_3755.method_3359(false);
};

// 780 obf: bootstrap.blh._flc._beb
class_50.field_1659.method_1526 = (arg0, arg1): void => {
    const var1 = arg0.method_69();
    const var2 = arg0.method_315();
    const var3 = arg0.g1() === 1;
    field_6103.field_3667.method_3435(var3);
    field_6103.field_3667.method_3436();
    field_6103.field_3667.method_3437(var1, var2);
    field_6103.method_3327(ClientState.field_3081);
};
// 780 obf: bootstrap.bwf.a
const field_6106 = 1;
// 780 obf: bootstrap.bwf.h
const field_6107 = 2;
// 780 obf: bootstrap.bwf.c
const field_6108 = 3;
// 780 obf: bootstrap.bwf.g
const field_6109 = 4;

// 780 obf: bootstrap.blh._fkn._beb
class_50.field_1649.method_1526 = (arg0: Packet, arg1) => {
    if (field_6103.field_2013.method_3438()) {
        field_6103.field_1460.method_3230(arg0, arg1);
    }
    let var1: unknown;
    const var2 = arg0.method_331();
    if (var2 === field_6106) {
        var1 = BuildMode.field_2995;
    } else if (var2 === field_6107) {
        var1 = BuildMode.field_2996;
    } else if (var2 === field_6108) {
        var1 = BuildMode.field_2997;
    } else if (var2 === field_6109) {
        var1 = BuildMode.field_2998;
    }

    const var3 = arg0.method_69();
    const var4 = arg0.g1();
    const var5 = (var4 & 1) !== 0;
    const var6 = arg0.method_340();
    const var7 = arg0.g1();
    if (var7 !== 3) {
        throw new Error('1342 ' + var7);
    }
    const var8 = Math.floor(field_6103.field_1689.method_2649() / MapConstants.field_936);
    const var9 = {
        x: (var3 - Math.floor(var8 / 2)) * 8,
        field_954: (var6 - Math.floor(var8 / 2)) * 8
    };
    const var10 = new CoordGrid(
        0,
        var9.x + field_6103.field_1689.method_2649() / 2,
        var9.field_954 + field_6103.field_1689.method_2649() / 2
    );
    arg0.method_322();
    const var11 = new Array<number[][]>(MapConstants.field_389);
    for (let var12 = 0; var12 < MapConstants.field_389; var12++) {
        var11[var12] = new Array<number[]>(var8);
        for (let var13 = 0; var13 < var8; var13++) {
            var11[var12][var13] = new Array<number>(var8);
            for (let var14 = 0; var14 < var8; var14++) {
                const var15 = arg0.method_323(1);
                if (var15 === 1) {
                    var11[var12][var13][var14] = arg0.method_323(26);
                } else {
                    var11[var12][var13][var14] = -1;
                }
            }
        }
    }
    arg0.method_325();
    const var16 = field_6103.sceneManager.method_1518();
    if (var1 === BuildMode.field_2995 || var1 === BuildMode.field_2997 || var16 === null) {
        if (!field_6103.sceneManager.method_3440(var10, var8, var11, field_6103.field_1689.method_2637(), var1)) {
            return true;
        }
    } else {
        (field_6103.sceneManager.method_1518() as { method_3443: (arg0: number[][][], arg1: unknown) => void }).method_3443(var11, var1);
        field_6103.field_3094.method_2713();
    }
    RGBAImage.method_928();
    field_6103.field_1689.method_2640().setPosition(new Float32Array([var9.x * 512 + 26624, 5e3, var9.field_954 * 512 + 26624]));
    field_6103.field_1689.method_2655(var1, var9);
    if (field_6103.field_2013.method_3438()) {
        field_6103.field_2013.method_3439();
    }
};

// 780 obf: bootstrap.blh._fkp._beb
class_50.field_1650.method_1526 = (arg0: Packet, arg1) => {
    if (field_6103.field_2013.method_3438()) {
        field_6103.field_1460.method_3230(arg0, arg1);
    }
    const var1 = arg0.method_342();
    const var2 = arg0.method_332();
    const var3 = arg0.method_331();
    const var4 = arg0.method_69();
    const var5 = arg0.method_332() === 1;
    if (var2 !== 3) {
        throw new Error('1343 ' + var2);
    }
    const var6 = {
        x: (var4 - (field_6103.field_1689.method_2649() >> 4)) * 8,
        field_954: (var1 - (field_6103.field_1689.method_2649() >> 4)) * 8
    };
    const var7 = new CoordGrid(
        0,
        var6.x + field_6103.field_1689.method_2649() / 2,
        var6.field_954 + field_6103.field_1689.method_2649() / 2
    );
    const var8 = field_6103.sceneManager.method_1518();
    const var9 = (
        WorldMapAreas.method_2879 as ((arg0: typeof var7) => ReturnType<typeof WorldMapAreas.method_2879>) &
            typeof WorldMapAreas.method_2879
    )(var7);
    if (var8 === null || (var8 as typeof var8 & { method_2424: () => unknown }).method_2424() !== var9) {
        if (!field_6103.sceneManager.method_2627(var7, field_6103.field_1689.method_2637())) {
            return true;
        }
        RGBAImage.method_928();
        field_6103.field_1689
            .method_2640()
            .setPosition(
                new Float32Array([
                    var6.x * 512 + (field_6103.field_1689.method_2649() / 2) * 512,
                    5e3,
                    var6.field_954 * 512 + (field_6103.field_1689.method_2649() / 2) * 512
                ])
            );
    }
    field_6103.field_1689.method_2655(BuildMode.field_959, var6);
    if (field_6103.field_2013.method_3438()) {
        field_6103.field_2013.method_3439();
    }
};

// 780 obf: bootstrap.blh._fgv._beb
class_50.field_1595.method_1526 = (arg0, arg1: number): void => {
    const var1 = arg1 > 2 ? arg0.method_315() : field_6104;
    let var2 = arg1 > 0 ? arg0.method_69() : -1;
    if (var2 === 65535) {
        var2 = -1;
    }
    field_6103.field_3047.method_3441(var1, var2);
};

// 780 obf: bootstrap.blh._few._beb
class_50.field_1564.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_332();
    const var2 = arg0.method_331();
    let var3: number;
    let var4: number;
    if (var1 === 255) {
        var3 = -1;
        var4 = -1;
    } else {
        const var5 = field_6103.field_1689.method_1511();
        var3 = (var5.x + var1) * MapConstants.field_937;
        var4 = (var5.field_954 + var2) * MapConstants.field_937;
    }
    field_6103.field_3142.method_2795(true, var3, var4);
};
// 780 obf: bootstrap.bwf.d
let field_6110 = 0;

// 780 obf: bootstrap.blh._fib._beb
class_50.field_1619.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_315();

    const var2 = {
        field_2126: new Array<{ isObject: boolean; isInteger: boolean; value: number }>(var1.length)
    } as {
        // 780 obf: bootstrap._hif
        field_2126: { isObject: boolean; isInteger: boolean; value: number }[];
        // 780 obf: bootstrap.scriptID
        scriptID: number;
    };

    field_6103.field_3142.method_3234();
    for (let var3 = var2.field_2126.length - 1; var3 >= 0; var3--) {
        if (var1.charAt(var3) === 's') {
            (var2.field_2126[var3] as
                { isObject: boolean; isInteger: boolean; value: number } | { isObject: true; isInteger: false; value: string | number }) = {
                isObject: true,
                isInteger: false,
                value: arg0.method_315()
            };
        } else {
            var2.field_2126[var3] = {
                isObject: false,
                isInteger: true,
                value: arg0.g4s()
            };
        }
    }
    var2.scriptID = arg0.g4();
    const var4 = new HookRequest(var2, field_6110++);
    field_6103.field_3124.method_2779(var4);
};

// 780 obf: bootstrap.blh._fkk._beb
class_50.field_1646.method_1526 = (arg0, arg1): void => {
    let var1 = arg0.method_69();
    if (field_6103.getMainState() === ClientState.field_3076) {
        var1 *= 2.5;
    } else {
        var1 *= 30;
    }
    field_6103.method_3169().method_3315(var1);
};

// 780 obf: bootstrap.blh._fma._beb
class_50.field_1673.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_362();
    const var2 = field_6103.method_1523();
    if (var2 !== undefined) {
        if ((var2 as typeof var2 & { method_3285: () => unknown }).method_3285() !== var1) {
            (var2 as typeof var2 & { method_3286: (arg0: unknown) => void }).method_3286(var1);
            field_6103.field_3124.method_3442(ClientTriggerType.field_3110, -1, -1);
        }
    }
};

// 780 obf: bootstrap.blh._fmc._beb
class_50.field_1674.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_363();
    const var2 = field_6103.method_1523();
    if (var2 !== undefined) {
        if ((var2 as typeof var2 & { method_3287: () => unknown }).method_3287() !== var1) {
            (var2 as typeof var2 & { method_3288: (arg0: unknown) => void }).method_3288(var1);
            field_6103.field_3124.method_3442(ClientTriggerType.field_3112, -1, -1);
        }
    }
};
