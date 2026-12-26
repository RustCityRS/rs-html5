import type { UserDetails } from '../../login/UserDetails';
import type { SceneManager } from '../../../game/runetek5/scene/SceneManager';
import type { ConnectionManager } from '../ConnectionManager';
import type { DelayedStateChange } from '../../logic/DelayedStateChange';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import type { LoginManager } from '../../login/LoginManager';
import type { WorldSwitcher } from '../../login/WorldSwitcher';
import type { MiniMenu } from '../../minimenu/MiniMenu';
import type { NPCList } from '../../scene/NPCList';
import type { PlayerList } from '../../scene/PlayerList';
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { BuildMode } from '../../../game/runetek5/scene/BuildMode';
import { WorldMapAreas } from '../../../game/runetek5/scene/worldmap/WorldMapAreas';
import { ClientTriggerType } from '../../../game/runetek5/script/ClientTriggerType';
import { HookRequest } from '../../../game/runetek5/script/HookRequest';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { RGBAImage } from '../../../image/RGBAImage';
import { ClientState } from '../../ClientState';

// 854 obf: bootstrap.kw.a
let field_6349: number;
// 854 obf: bootstrap.kw.i
let field_6350: number;
// 854 obf: bootstrap.kw.c
let field_6351: number;
// 854 obf: bootstrap.kw.h
let field_6352: number;

// 854 obf: bootstrap.kw.g
let field_6353: {
    // 854 obf: bootstrap.clientParameters
    clientParameters: { field_2597: { value: { id: number } } };
    // 854 obf: bootstrap._civ
    field_3393: typeof LoginManager;
    // 854 obf: bootstrap._clx
    field_3697: typeof WorldSwitcher;

    // 854 obf: bootstrap._ckp
    method_2985: (arg0: number) => void;
    // 854 obf: bootstrap._cmn
    field_3052: { method_3452: () => boolean; method_3453: () => void };
    // 854 obf: bootstrap._cns
    field_2342: typeof PlayerList;
    // 854 obf: bootstrap._oi
    field_2341: typeof NPCList;
    // 854 obf: bootstrap._coq
    field_2582: typeof MainLogicManager;
    // 854 obf: bootstrap._clo
    sceneManager: {
        method_2308: () => unknown;
        method_3456: (arg0: CoordGrid, arg1: number, arg2: number, arg3: unknown[][][], arg4: unknown, arg5: unknown) => boolean;
        method_2518: (arg0: CoordGrid, arg1: unknown) => boolean;
    };
    // 854 obf: bootstrap._cpi
    interfaceManager: { method_2309: () => void };
    // 854 obf: bootstrap._cnw
    field_2344: typeof MiniMenu;
    // 854 obf: bootstrap._cnm
    field_3216: typeof DelayedStateChange;
    // 854 obf: bootstrap._om
    field_3123: { method_3458: (arg0: HookRequest) => void; method_3459: (arg0: unknown, arg1: number, arg2: number) => void };

    // 854 obf: bootstrap._ckn
    getMainState: () => number;

    // 854 obf: bootstrap._ckz
    method_2336: () => { method_3460: (arg0: number) => void };

    // 854 obf: bootstrap._ckq
    method_2311: () =>
        | { method_3461: () => unknown; method_3462: (arg0: number) => void }
        | { method_3463: () => number; method_3464: (arg0: number) => void };
};
// 854 obf: bootstrap.kw.j
let field_6354: string;

// 854 obf: bootstrap.kw.e
// 854 obf: bootstrap.kw
export class ClientStatePackets {
    private constructor() {}

    // 854 obf: bootstrap.kw._bg
    static method_1(arg0: {
        // 854 obf: bootstrap.clientParameters
        clientParameters: { field_2597: { value: { id: number } } };
        // 854 obf: bootstrap._civ
        field_3393: typeof LoginManager;
        // 854 obf: bootstrap._clx
        field_3697: typeof WorldSwitcher;

        // 854 obf: bootstrap._ckp
        method_2985: (arg0: number) => void;
        // 854 obf: bootstrap._cmn
        field_3052: typeof ConnectionManager;
        // 854 obf: bootstrap._cns
        field_2342: typeof PlayerList;
        // 854 obf: bootstrap._oi
        field_2341: typeof NPCList;
        // 854 obf: bootstrap._coq
        field_2582: typeof MainLogicManager;
        // 854 obf: bootstrap._clo
        sceneManager: typeof SceneManager;
        // 854 obf: bootstrap._cpi
        interfaceManager: { method_2309: () => void };
        // 854 obf: bootstrap._cnw
        field_2344: typeof MiniMenu;
        // 854 obf: bootstrap._cnm
        field_3216: typeof DelayedStateChange;
        // 854 obf: bootstrap._om
        field_3123: { method_3458: (arg0: HookRequest) => void; method_3459: (arg0: unknown, arg1: number, arg2: number) => void };

        // 854 obf: bootstrap._ckn
        getMainState: () => number;

        // 854 obf: bootstrap._ckz
        method_2336: () => { method_3460: (arg0: number) => void };

        // 854 obf: bootstrap._ckq
        method_2311: () => UserDetails;
    }): void {
        field_6353 = arg0;
        field_6354 = LocalisedText.field_2148[field_6353.clientParameters.field_2597.value.id];
    }
}

// 854 obf: bootstrap.vu._fnh._bds
ServerProt.field_2517.handler = (arg0, arg1): void => {
    field_6353.field_3393.method_3450(field_6353.field_3393.method_3451());
};

// 854 obf: bootstrap.vu._fni._bds
ServerProt.field_2518.handler = (arg0, arg1): void => {
    field_6353.field_3393.method_3450(false);
};

// 854 obf: bootstrap.vu._fnu._bds
ServerProt.field_2525.handler = (arg0, arg1): void => {
    const var1 = arg0.method_112();
    const var2 = arg0.method_111();
    const var3 = arg0.method_112();
    const var4 = arg0.method_112();
    const var5 = arg0.g1() === 1;
    field_6353.field_3697.method_2903(var5);
    field_6353.field_3697.method_2901();
    field_6353.field_3697.method_2893(var1, var2, var3, var4);
    field_6353.method_2985(ClientState.field_3414);
};
{
    field_6349 = 1;
    field_6350 = 2;
    field_6351 = 3;
    field_6352 = 4;
    ServerProt.field_2519.handler = (arg0: Packet, arg1) => {
        if (field_6353.field_3052.method_3452()) {
            field_6353.field_2342.method_3454(arg0, arg1);
        }
        let var1: unknown;
        const var2 = arg0.method_192();
        const var3 = arg0.method_190();
        const var4 = arg0.g1();
        if (var4 === field_6349) {
            var1 = BuildMode.field_1816;
        } else if (var4 === field_6350) {
            var1 = BuildMode.field_1817;
        } else if (var4 === field_6351) {
            var1 = BuildMode.field_1818;
        } else if (var4 === field_6352) {
            var1 = BuildMode.field_1819;
        }

        const var5 = arg0.method_190();
        const var6 = (var5 & 1) !== 0;
        const var7 = arg0.method_200();
        const var8 = arg0.method_201();
        if (var3 !== 3) {
            throw new Error('1751 ' + var3);
        }
        field_6353.field_2341.method_3455(var2);
        const var9 = Math.floor(field_6353.field_2582.method_3427() / MapConstants.field_981);
        const var10 = {
            x: (var7 - Math.floor(var9 / 2)) * 8,
            field_948: (var8 - Math.floor(var9 / 2)) * 8
        };
        const var11 = arg0.method_112();
        const var12 = arg0.method_112();
        const var13 = arg0.g1();
        const var14 = arg0.g1();
        const var15 = new CoordGrid(0, var11 << 3, var12 << 3);
        arg0.method_181();
        const var16 = new Array<number[][]>(MapConstants.field_91);
        for (let var17 = 0; var17 < MapConstants.field_91; var17++) {
            var16[var17] = new Array<number[]>(var13);
            for (let var18 = 0; var18 < var13; var18++) {
                var16[var17][var18] = new Array<number>(var14);
                for (let var19 = 0; var19 < var14; var19++) {
                    const var20 = arg0.method_182(1);
                    if (var20 === 1) {
                        var16[var17][var18][var19] = arg0.method_182(26);
                    } else {
                        var16[var17][var18][var19] = -1;
                    }
                }
            }
        }
        arg0.method_184();
        const var21 = field_6353.sceneManager.method_2308();
        if (var1 === BuildMode.field_1816 || var1 === BuildMode.field_1818 || var21 === null) {
            if (!field_6353.sceneManager.method_3456(var15, var13, var14, var16, field_6353.field_2582.method_2194(), var1)) {
                return true;
            }
        } else {
            (field_6353.sceneManager.method_2308() as { method_2216: (arg0: number[][][], arg1: unknown) => void }).method_2216(
                var16,
                var1
            );
            field_6353.interfaceManager.method_2309();
        }
        RGBAImage.method_582();
        field_6353.field_2582.method_2984().setPosition(new Float32Array([var10.x * 512 + 26624, 5e3, var10.field_948 * 512 + 26624]));
        field_6353.field_2582.method_3433(var1, var10);
        if (field_6353.field_3052.method_3452()) {
            field_6353.field_3052.method_3453();
        }
    };

    ServerProt.field_2520.handler = (arg0: Packet, arg1) => {
        if (field_6353.field_3052.method_3452()) {
            field_6353.field_2342.method_3454(arg0, arg1);
        }
        const var1 = arg0.method_192() === 1;
        const var2 = arg0.g1();
        const var3 = arg0.method_199();
        const var4 = arg0.method_199();
        const var5 = arg0.method_191();
        const var6 = arg0.method_191();
        if (var5 !== 3) {
            throw new Error('1752 ' + var5);
        }
        field_6353.field_2341.method_3455(var6);
        const var7 = {
            x: (var4 - (field_6353.field_2582.method_3427() >> 4)) * 8,
            field_948: (var3 - (field_6353.field_2582.method_3427() >> 4)) * 8
        };
        const var8 = new CoordGrid(
            0,
            var7.x + field_6353.field_2582.method_3427() / 2,
            var7.field_948 + field_6353.field_2582.method_3427() / 2
        );
        const var9 = field_6353.sceneManager.method_2308();
        const var10 = (
            WorldMapAreas.getAreaByCoord as ((arg0: typeof var8) => ReturnType<typeof WorldMapAreas.getAreaByCoord>) &
                typeof WorldMapAreas.getAreaByCoord
        )(var8);
        if (var9 === null || (var9 as typeof var9 & { method_1498: () => unknown }).method_1498() !== var10) {
            if (!field_6353.sceneManager.method_2518(var8, field_6353.field_2582.method_2194())) {
                return true;
            }
            RGBAImage.method_582();
            field_6353.field_2582
                .method_2984()
                .setPosition(
                    new Float32Array([
                        var7.x * 512 + (field_6353.field_2582.method_3427() / 2) * 512,
                        5e3,
                        var7.field_948 * 512 + (field_6353.field_2582.method_3427() / 2) * 512
                    ])
                );
        }
        field_6353.field_2582.method_3433(BuildMode.field_501, var7);
        if (field_6353.field_3052.method_3452()) {
            field_6353.field_3052.method_3453();
        }
    };

    ServerProt.field_2451.handler = (arg0, arg1: number): void => {
        const var1 = arg1 > 2 ? arg0.method_111() : field_6354;
        let var2 = arg1 > 0 ? arg0.method_112() : -1;
        if (var2 === 65535) {
            var2 = -1;
        }
        field_6353.field_2344.method_3457(var1, var2);
    };

    ServerProt.field_2419.handler = (arg0: Packet, arg1): void => {
        const var1 = arg0.method_191();
        const var2 = arg0.g1();
        let var3: number;
        let var4: number;
        if (var1 === 255) {
            var3 = -1;
            var4 = -1;
        } else {
            const var5 = field_6353.field_2582.method_2302();
            var3 = (var5.x + var1) * MapConstants.field_982;
            var4 = (var5.field_948 + var2) * MapConstants.field_982;
        }
        field_6353.field_3216.method_2548(true, var3, var4);
    };
}
// 854 obf: bootstrap.kw.d
let field_6356 = 0;

// 854 obf: bootstrap.vu._fkw._bds
ServerProt.field_2475.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_111();

    const var2 = {
        field_3240: new Array<{ isObject: boolean; isInteger: boolean; value: number }>(var1.length)
    } as {
        // 854 obf: bootstrap._hoe
        field_3240: { isObject: boolean; isInteger: boolean; value: number }[];
        // 854 obf: bootstrap.scriptID
        scriptID: number;
    };

    field_6353.field_3216.method_3188();
    for (let var3 = var2.field_3240.length - 1; var3 >= 0; var3--) {
        if (var1.charAt(var3) === 's') {
            (var2.field_3240[var3] as
                { isObject: boolean; isInteger: boolean; value: number } | { isObject: true; isInteger: false; value: string | number }) = {
                isObject: true,
                isInteger: false,
                value: arg0.method_111()
            };
        } else {
            var2.field_3240[var3] = {
                isObject: false,
                isInteger: true,
                value: arg0.g4s()
            };
        }
    }
    var2.scriptID = arg0.g4();
    const var4 = HookRequest(var2, field_6356++);
    field_6353.field_3123.method_3458(var4);
};

// 854 obf: bootstrap.vu._fng._bds
ServerProt.field_2516.handler = (arg0, arg1): void => {
    let var1 = arg0.method_112();
    if (field_6353.getMainState() === ClientState.field_3397) {
        var1 *= 2.5;
    } else {
        var1 *= 30;
    }
    field_6353.method_2336().method_3460(var1);
};

// 854 obf: bootstrap.vu._fou._bds
ServerProt.field_2539.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_221();
    const var2 = field_6353.method_2311();
    if (var2 !== undefined) {
        if ((var2 as typeof var2 & { method_3461: () => unknown }).method_3461() !== var1) {
            (var2 as typeof var2 & { method_3462: (arg0: unknown) => void }).method_3462(var1);
            field_6353.field_3123.method_3459(ClientTriggerType.field_3112, -1, -1);
        }
    }
};

// 854 obf: bootstrap.vu._fow._bds
ServerProt.field_2540.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_222();
    const var2 = field_6353.method_2311();
    if (var2 !== undefined) {
        if ((var2 as typeof var2 & { method_3463: () => unknown }).method_3463() !== var1) {
            (var2 as typeof var2 & { method_3464: (arg0: unknown) => void }).method_3464(var1);
            field_6353.field_3123.method_3459(ClientTriggerType.field_3114, -1, -1);
        }
    }
};
