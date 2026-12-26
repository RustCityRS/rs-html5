import type { SceneManager } from '../../../game/runetek5/scene/SceneManager';
import type { ConnectionManager } from '../ConnectionManager';
import type { DelayedStateChange } from '../../logic/DelayedStateChange';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import type { LoginManager } from '../../login/LoginManager';
import type { WorldSwitcher } from '../../login/WorldSwitcher';
import type { MiniMenu } from '../../minimenu/MiniMenu';
import type { PlayerList } from '../../scene/PlayerList';
import type { class_1 } from '../../../unidentified/class_1';
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { BuildMode } from '../../../game/runetek5/scene/BuildMode';
import { WorldMapAreas } from '../../../game/runetek5/scene/worldmap/WorldMapAreas';
import { ClientTriggerType } from '../../../game/runetek5/script/ClientTriggerType';
import { HookRequest } from '../../../game/runetek5/script/HookRequest';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { RGBAImage } from '../../../image/RGBAImage';
import { class_110 } from '../../../unidentified/class_110';
import { ClientState } from '../../ClientState';

// 783 obf: bootstrap.jd.h
let field_6569: {
    // 783 obf: bootstrap.clientParameters
    clientParameters: { field_2271: { value: { id: number } } };
    // 783 obf: bootstrap._chp
    field_2675: typeof LoginManager;
    // 783 obf: bootstrap._ckm
    field_3224: typeof WorldSwitcher;

    // 783 obf: bootstrap._cjc
    method_2668: (arg0: number) => void;
    // 783 obf: bootstrap._clb
    field_2649: { method_3854: () => boolean; method_3855: () => void };
    // 783 obf: bootstrap._clx
    field_2702: typeof PlayerList;
    // 783 obf: bootstrap._cmu
    field_1691: typeof MainLogicManager;
    // 783 obf: bootstrap._cjz
    sceneManager: {
        method_1745: () => unknown;
        method_3672: (arg0: CoordGrid, arg1: number, arg2: unknown[][][], arg3: unknown, arg4: unknown) => boolean;
        method_3548: (arg0: CoordGrid, arg1: unknown) => boolean;
    };
    // 783 obf: bootstrap._ckj
    field_1694: { method_3313: () => void };
    // 783 obf: bootstrap._ckf
    field_2703: typeof MiniMenu;
    // 783 obf: bootstrap._cmp
    field_2236: typeof DelayedStateChange;
    // 783 obf: bootstrap._of
    field_2840: { method_2750: (arg0: HookRequest) => void; method_3856: (arg0: unknown, arg1: number, arg2: number) => void };

    // 783 obf: bootstrap._cjb
    getMainState: () => number;

    // 783 obf: bootstrap._cji
    method_2649: () => { method_2710: (arg0: number) => void };

    // 783 obf: bootstrap._cjd
    method_1744: () => { method_2780: () => number; method_2781: (arg0: number) => void } | class_1;
};
// 783 obf: bootstrap.jd.i
let field_6570: string;

// 783 obf: bootstrap.jd.e
// 783 obf: bootstrap.jd
export class ClientStatePackets {
    private constructor() {}

    // 783 obf: bootstrap.jd._bg
    static method_1(arg0: {
        // 783 obf: bootstrap.clientParameters
        clientParameters: { field_2271: { value: { id: number } } };
        // 783 obf: bootstrap._chp
        field_2675: typeof LoginManager;
        // 783 obf: bootstrap._ckm
        field_3224: typeof WorldSwitcher;

        // 783 obf: bootstrap._cjc
        method_2668: (arg0: number) => void;
        // 783 obf: bootstrap._clb
        field_2649: typeof ConnectionManager;
        // 783 obf: bootstrap._clx
        field_2702: typeof PlayerList;
        // 783 obf: bootstrap._cmu
        field_1691: typeof MainLogicManager;
        // 783 obf: bootstrap._cjz
        sceneManager: typeof SceneManager;
        // 783 obf: bootstrap._ckj
        field_1694: { method_3313: () => void };
        // 783 obf: bootstrap._ckf
        field_2703: typeof MiniMenu;
        // 783 obf: bootstrap._cmp
        field_2236: typeof DelayedStateChange;
        // 783 obf: bootstrap._of
        field_2840: { method_2750: (arg0: HookRequest) => void; method_3856: (arg0: unknown, arg1: number, arg2: number) => void };

        // 783 obf: bootstrap._cjb
        getMainState: () => number;

        // 783 obf: bootstrap._cji
        method_2649: () => { method_2710: (arg0: number) => void };

        // 783 obf: bootstrap._cjd
        method_1744: () => { method_2780: () => number; method_2781: (arg0: number) => void } | class_1;
    }): void {
        field_6569 = arg0;
        field_6570 = LocalisedText.field_2009[field_6569.clientParameters.field_2271.value.id];
    }
}

// 783 obf: bootstrap.gn._fkl._bdr
class_110.field_2194.method_1925 = (arg0, arg1): void => {
    field_6569.field_2675.method_2886(field_6569.field_2675.method_2870());
};

// 783 obf: bootstrap.gn._fkm._bdr
class_110.field_2195.method_1925 = (arg0, arg1): void => {
    field_6569.field_2675.method_2886(false);
};

// 783 obf: bootstrap.gn._flb._bdr
class_110.field_2206.method_1925 = (arg0, arg1): void => {
    const var1 = arg0.method_171();
    const var2 = arg0.method_190();
    const var3 = arg0.g1() === 1;
    field_6569.field_3224.method_2196(var3);
    field_6569.field_3224.method_2194();
    field_6569.field_3224.method_2185(var1, var2);
    field_6569.method_2668(ClientState.field_3070);
};
// 783 obf: bootstrap.jd.a
const field_6572 = 1;
// 783 obf: bootstrap.jd.g
const field_6573 = 2;
// 783 obf: bootstrap.jd.c
const field_6574 = 3;
// 783 obf: bootstrap.jd.f
const field_6575 = 4;

// 783 obf: bootstrap.gn._fko._bdr
class_110.field_2196.method_1925 = (arg0: Packet, arg1) => {
    if (field_6569.field_2649.method_3854()) {
        field_6569.field_2702.method_2505(arg0, arg1);
    }
    let var1: unknown;
    const var2 = arg0.method_509();
    const var3 = arg0.method_500();
    const var4 = arg0.method_509();
    const var5 = arg0.g1();
    const var6 = (var5 & 1) !== 0;
    const var7 = arg0.method_498();
    if (var7 === field_6572) {
        var1 = BuildMode.field_2653;
    } else if (var7 === field_6573) {
        var1 = BuildMode.field_2654;
    } else if (var7 === field_6574) {
        var1 = BuildMode.field_2655;
    } else if (var7 === field_6575) {
        var1 = BuildMode.field_2656;
    }

    if (var3 !== 3) {
        throw new Error('1626 ' + var3);
    }
    const var8 = Math.floor(field_6569.field_1691.method_3553() / MapConstants.field_1585);
    const var9 = {
        x: (var4 - Math.floor(var8 / 2)) * 8,
        field_1784: (var2 - Math.floor(var8 / 2)) * 8
    };
    const var10 = new CoordGrid(
        0,
        var9.x + field_6569.field_1691.method_3553() / 2,
        var9.field_1784 + field_6569.field_1691.method_3553() / 2
    );
    arg0.method_489();
    const var11 = new Array<number[][]>(MapConstants.field_373);
    for (let var12 = 0; var12 < MapConstants.field_373; var12++) {
        var11[var12] = new Array<number[]>(var8);
        for (let var13 = 0; var13 < var8; var13++) {
            var11[var12][var13] = new Array<number>(var8);
            for (let var14 = 0; var14 < var8; var14++) {
                const var15 = arg0.method_490(1);
                if (var15 === 1) {
                    var11[var12][var13][var14] = arg0.method_490(26);
                } else {
                    var11[var12][var13][var14] = -1;
                }
            }
        }
    }
    arg0.method_492();
    const var16 = field_6569.sceneManager.method_1745();
    if (var1 === BuildMode.field_2653 || var1 === BuildMode.field_2655 || var16 === null) {
        if (!field_6569.sceneManager.method_3672(var10, var8, var11, field_6569.field_1691.method_2665(), var1)) {
            return true;
        }
    } else {
        (field_6569.sceneManager.method_1745() as { method_3661: (arg0: number[][][], arg1: unknown) => void }).method_3661(var11, var1);
        field_6569.field_1694.method_3313();
    }
    RGBAImage.method_917();
    field_6569.field_1691.method_2667().setPosition(new Float32Array([var9.x * 512 + 26624, 5e3, var9.field_1784 * 512 + 26624]));
    field_6569.field_1691.method_3556(var1, var9);
    if (field_6569.field_2649.method_3854()) {
        field_6569.field_2649.method_3855();
    }
};

// 783 obf: bootstrap.gn._fkp._bdr
class_110.field_2197.method_1925 = (arg0: Packet, arg1) => {
    if (field_6569.field_2649.method_3854()) {
        field_6569.field_2702.method_2505(arg0, arg1);
    }
    const var1 = arg0.method_171();
    const var2 = arg0.method_498();
    const var3 = arg0.method_507();
    const var4 = arg0.method_498() === 1;
    const var5 = arg0.method_498();
    if (var5 !== 3) {
        throw new Error('1627 ' + var5);
    }
    const var6 = {
        x: (var3 - (field_6569.field_1691.method_3553() >> 4)) * 8,
        field_1784: (var1 - (field_6569.field_1691.method_3553() >> 4)) * 8
    };
    const var7 = new CoordGrid(
        0,
        var6.x + field_6569.field_1691.method_3553() / 2,
        var6.field_1784 + field_6569.field_1691.method_3553() / 2
    );
    const var8 = field_6569.sceneManager.method_1745();
    const var9 = (
        WorldMapAreas.method_3356 as ((arg0: typeof var7) => ReturnType<typeof WorldMapAreas.method_3356>) &
            typeof WorldMapAreas.method_3356
    )(var7);
    if (var8 === null || (var8 as typeof var8 & { method_3140: () => unknown }).method_3140() !== var9) {
        if (!field_6569.sceneManager.method_3548(var7, field_6569.field_1691.method_2665())) {
            return true;
        }
        RGBAImage.method_917();
        field_6569.field_1691
            .method_2667()
            .setPosition(
                new Float32Array([
                    var6.x * 512 + (field_6569.field_1691.method_3553() / 2) * 512,
                    5e3,
                    var6.field_1784 * 512 + (field_6569.field_1691.method_3553() / 2) * 512
                ])
            );
    }
    field_6569.field_1691.method_3556(BuildMode.field_1038, var6);
    if (field_6569.field_2649.method_3854()) {
        field_6569.field_2649.method_3855();
    }
};

// 783 obf: bootstrap.gn._fgz._bdr
class_110.field_2128.method_1925 = (arg0, arg1: number): void => {
    const var1 = arg1 > 2 ? arg0.method_190() : field_6570;
    let var2 = arg1 > 0 ? arg0.method_171() : -1;
    if (var2 === 65535) {
        var2 = -1;
    }
    field_6569.field_2703.method_3770(var1, var2);
};

// 783 obf: bootstrap.gn._ffd._bdr
class_110.field_2096.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_500();
    let var3: number;
    let var4: number;
    if (var2 === 255) {
        var3 = -1;
        var4 = -1;
    } else {
        const var5 = field_6569.field_1691.method_1702();
        var3 = (var5.x + var2) * MapConstants.field_1586;
        var4 = (var5.field_1784 + var1) * MapConstants.field_1586;
    }
    field_6569.field_2236.method_2597(true, var3, var4);
};
// 783 obf: bootstrap.jd.d
let field_6576 = 0;

// 783 obf: bootstrap.gn._fih._bdr
class_110.field_2152.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_190();

    const var2 = {
        field_168: new Array<{ isObject: boolean; isInteger: boolean; value: number }>(var1.length)
    } as {
        // 783 obf: bootstrap._hho
        field_168: { isObject: boolean; isInteger: boolean; value: number }[];
        // 783 obf: bootstrap.scriptID
        scriptID: number;
    };

    field_6569.field_2236.method_1909();
    for (let var3 = var2.field_168.length - 1; var3 >= 0; var3--) {
        if (var1.charAt(var3) === 's') {
            (var2.field_168[var3] as
                { isObject: boolean; isInteger: boolean; value: number } | { isObject: true; isInteger: false; value: string | number }) = {
                isObject: true,
                isInteger: false,
                value: arg0.method_190()
            };
        } else {
            var2.field_168[var3] = {
                isObject: false,
                isInteger: true,
                value: arg0.g4s()
            };
        }
    }
    var2.scriptID = arg0.g4();
    const var4 = new HookRequest(var2, field_6576++);
    field_6569.field_2840.method_2750(var4);
};

// 783 obf: bootstrap.gn._fkk._bdr
class_110.field_2193.method_1925 = (arg0, arg1): void => {
    let var1 = arg0.method_171();
    if (field_6569.getMainState() === ClientState.field_3065) {
        var1 *= 2.5;
    } else {
        var1 *= 30;
    }
    field_6569.method_2649().method_2710(var1);
};

// 783 obf: bootstrap.gn._fly._bdr
class_110.field_2219.method_1925 = (arg0, arg1): void => {
    const var1 = arg0.g4s();
    const var2 = field_6569.method_1744();
    if (var2 !== undefined) {
        if (var2.method_2780() !== var1) {
            var2.method_2781(var1);
            field_6569.field_2840.method_3856(ClientTriggerType.field_3028, -1, -1);
        }
    }
};

// 783 obf: bootstrap.gn._flz._bdr
class_110.field_2220.method_1925 = (arg0, arg1): void => {
    const var1 = arg0.g4s();
    const var2 = field_6569.method_1744();
    if (var2 !== undefined) {
        if ((var2 as typeof var2 & { method_2782: () => number }).method_2782() !== var1) {
            (var2 as typeof var2 & { method_2783: (arg0: number) => void }).method_2783(var1);
            field_6569.field_2840.method_3856(ClientTriggerType.field_3030, -1, -1);
        }
    }
};
