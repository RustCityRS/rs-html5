import type { UserDetails } from '../../login/UserDetails';
import type { SceneManager } from '../../../game/runetek5/scene/SceneManager';
import type { ConnectionManager } from '../ConnectionManager';
import type { DelayedStateChange } from '../../logic/DelayedStateChange';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import type { LoginManager } from '../../login/LoginManager';
import type { WorldSwitcher_ } from '../../login/WorldSwitcher';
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

// 855 obf: bootstrap.blt.a
let field_6306: number;
// 855 obf: bootstrap.blt.i
let field_6307: number;
// 855 obf: bootstrap.blt.c
let field_6308: number;
// 855 obf: bootstrap.blt.g
let field_6309: number;

// 855 obf: bootstrap.blt.h
let field_6310: {
    // 855 obf: bootstrap.clientParameters
    clientParameters: { field_1633: { value: { id: number } } };
    // 855 obf: bootstrap._cie
    field_3329: typeof LoginManager;
    // 855 obf: bootstrap._cle
    field_2463: typeof WorldSwitcher_;

    // 855 obf: bootstrap._cjz
    method_3122: (arg0: number) => void;
    // 855 obf: bootstrap._clt
    field_1579: { method_3625: () => boolean; method_3626: () => void };
    // 855 obf: bootstrap._cmw
    field_1583: typeof PlayerList;
    // 855 obf: bootstrap._ol
    field_2318: typeof NPCList;
    // 855 obf: bootstrap._cnr
    field_2774: typeof MainLogicManager;
    // 855 obf: bootstrap._ckv
    sceneManager: {
        method_1323: () => unknown;
        method_3628: (arg0: CoordGrid, arg1: number, arg2: number, arg3: unknown[][][], arg4: unknown, arg5: unknown) => boolean;
        method_2374: (arg0: CoordGrid, arg1: unknown) => boolean;
    };
    // 855 obf: bootstrap._coj
    interfaceManager: { method_3313: () => void };
    // 855 obf: bootstrap._cmy
    field_1582: typeof MiniMenu;
    // 855 obf: bootstrap._cmp
    field_1581: typeof DelayedStateChange;
    // 855 obf: bootstrap._om
    field_1584: { method_1255: (arg0: HookRequest) => void; method_3629: (arg0: unknown, arg1: number, arg2: number) => void };

    // 855 obf: bootstrap._cjx
    getMainState: () => number;

    // 855 obf: bootstrap._ckj
    method_2481: () => { method_3630: (arg0: number) => void };

    // 855 obf: bootstrap._cka
    method_1149: () =>
        | { method_2506: () => unknown; method_3106: (arg0: number) => void }
        | { method_2507: () => number; method_3107: (arg0: number) => void };
};
// 855 obf: bootstrap.blt.j
let field_6311: string;

// 855 obf: bootstrap.blt.e
// 855 obf: bootstrap.blt
export class ClientStatePackets {
    private constructor() {}

    // 855 obf: bootstrap.blt._bg
    static method_1(arg0: {
        // 855 obf: bootstrap.clientParameters
        clientParameters: { field_1633: { value: { id: number } } };
        // 855 obf: bootstrap._cie
        field_3329: typeof LoginManager;
        // 855 obf: bootstrap._cle
        field_2463: typeof WorldSwitcher_;

        // 855 obf: bootstrap._cjz
        method_3122: (arg0: number) => void;
        // 855 obf: bootstrap._clt
        field_1579: typeof ConnectionManager;
        // 855 obf: bootstrap._cmw
        field_1583: typeof PlayerList;
        // 855 obf: bootstrap._ol
        field_2318: typeof NPCList;
        // 855 obf: bootstrap._cnr
        field_2774: typeof MainLogicManager;
        // 855 obf: bootstrap._ckv
        sceneManager: typeof SceneManager;
        // 855 obf: bootstrap._coj
        interfaceManager: { method_3313: () => void };
        // 855 obf: bootstrap._cmy
        field_1582: typeof MiniMenu;
        // 855 obf: bootstrap._cmp
        field_1581: typeof DelayedStateChange;
        // 855 obf: bootstrap._om
        field_1584: { method_1255: (arg0: HookRequest) => void; method_3629: (arg0: unknown, arg1: number, arg2: number) => void };

        // 855 obf: bootstrap._cjx
        getMainState: () => number;

        // 855 obf: bootstrap._ckj
        method_2481: () => { method_3630: (arg0: number) => void };

        // 855 obf: bootstrap._cka
        method_1149: () => UserDetails;
    }): void {
        field_6310 = arg0;
        field_6311 = LocalisedText.field_1268[field_6310.clientParameters.field_1633.value.id];
    }
}

// 855 obf: bootstrap.zs._fmz._bdo
ServerProt.field_2625.handler = (arg0, arg1): void => {
    field_6310.field_3329.method_3620(field_6310.field_3329.method_3621());
};

// 855 obf: bootstrap.zs._fna._bdo
ServerProt.field_2626.handler = (arg0, arg1): void => {
    field_6310.field_3329.method_3620(false);
};

// 855 obf: bootstrap.zs._fno._bdo
ServerProt.field_2632.handler = (arg0, arg1): void => {
    const var1 = arg0.method_142();
    const var2 = arg0.method_661();
    const var3 = arg0.method_142();
    const var4 = arg0.method_142();
    const var5 = arg0.g1() === 1;
    field_6310.field_2463.method_3622(var5);
    field_6310.field_2463.method_3623();
    field_6310.field_2463.method_3624(var1, var2, var3, var4);
    field_6310.method_3122(ClientState.field_790);
};
{
    field_6306 = 1;
    field_6307 = 2;
    field_6308 = 3;
    field_6309 = 4;
    ServerProt.field_2627.handler = (arg0: Packet, arg1) => {
        if (field_6310.field_1579.method_3625()) {
            field_6310.field_1583.method_3627(arg0, arg1);
        }
        let var1: unknown;
        const var2 = arg0.method_686();
        const var3 = arg0.method_678();
        if (var3 === field_6306) {
            var1 = BuildMode.field_2467;
        } else if (var3 === field_6307) {
            var1 = BuildMode.field_2468;
        } else if (var3 === field_6308) {
            var1 = BuildMode.field_2469;
        } else if (var3 === field_6309) {
            var1 = BuildMode.field_2470;
        }

        const var4 = arg0.method_142();
        const var5 = arg0.method_679();
        const var6 = (var5 & 1) !== 0;
        const var7 = arg0.method_678();
        const var8 = arg0.g1();
        if (var8 !== 3) {
            throw new Error('1542 ' + var8);
        }
        field_6310.field_2318.method_3421(var7);
        const var9 = Math.floor(field_6310.field_2774.method_2401() / MapConstants.field_1417);
        const var10 = {
            x: (var4 - Math.floor(var9 / 2)) * 8,
            field_1636: (var2 - Math.floor(var9 / 2)) * 8
        };
        const var11 = arg0.method_142();
        const var12 = arg0.method_142();
        const var13 = arg0.g1();
        const var14 = arg0.g1();
        const var15 = new CoordGrid(0, var11 << 3, var12 << 3);
        arg0.method_668();
        const var16 = new Array<number[][]>(MapConstants.field_722);
        for (let var17 = 0; var17 < MapConstants.field_722; var17++) {
            var16[var17] = new Array<number[]>(var13);
            for (let var18 = 0; var18 < var13; var18++) {
                var16[var17][var18] = new Array<number>(var14);
                for (let var19 = 0; var19 < var14; var19++) {
                    const var20 = arg0.method_669(1);
                    if (var20 === 1) {
                        var16[var17][var18][var19] = arg0.method_669(26);
                    } else {
                        var16[var17][var18][var19] = -1;
                    }
                }
            }
        }
        arg0.method_671();
        const var21 = field_6310.sceneManager.method_1323();
        if (var1 === BuildMode.field_2467 || var1 === BuildMode.field_2469 || var21 === null) {
            if (!field_6310.sceneManager.method_3628(var15, var13, var14, var16, field_6310.field_2774.method_2387(), var1)) {
                return true;
            }
        } else {
            (field_6310.sceneManager.method_1323() as { method_3631: (arg0: number[][][], arg1: unknown) => void }).method_3631(
                var16,
                var1
            );
            field_6310.interfaceManager.method_3313();
        }
        RGBAImage.method_216();
        field_6310.field_2774.method_2390().setPosition(new Float32Array([var10.x * 512 + 26624, 5e3, var10.field_1636 * 512 + 26624]));
        field_6310.field_2774.method_2407(var1, var10);
        if (field_6310.field_1579.method_3625()) {
            field_6310.field_1579.method_3626();
        }
    };

    ServerProt.field_2628.handler = (arg0: Packet, arg1) => {
        if (field_6310.field_1579.method_3625()) {
            field_6310.field_1583.method_3627(arg0, arg1);
        }
        const var1 = arg0.method_678();
        const var2 = arg0.method_687();
        const var3 = arg0.method_142();
        const var4 = arg0.method_678() === 1;
        const var5 = arg0.method_677();
        const var6 = arg0.method_679();
        if (var1 !== 3) {
            throw new Error('1543 ' + var1);
        }
        field_6310.field_2318.method_3421(var6);
        const var7 = {
            x: (var2 - (field_6310.field_2774.method_2401() >> 4)) * 8,
            field_1636: (var3 - (field_6310.field_2774.method_2401() >> 4)) * 8
        };
        const var8 = new CoordGrid(
            0,
            var7.x + field_6310.field_2774.method_2401() / 2,
            var7.field_1636 + field_6310.field_2774.method_2401() / 2
        );
        const var9 = field_6310.sceneManager.method_1323();
        const var10 = (
            WorldMapAreas.method_3586 as ((arg0: typeof var8) => ReturnType<typeof WorldMapAreas.method_3586>) &
                typeof WorldMapAreas.method_3586
        )(var8);
        if (var9 === null || (var9 as typeof var9 & { method_2577: () => unknown }).method_2577() !== var10) {
            if (!field_6310.sceneManager.method_2374(var8, field_6310.field_2774.method_2387())) {
                return true;
            }
            RGBAImage.method_216();
            field_6310.field_2774
                .method_2390()
                .setPosition(
                    new Float32Array([
                        var7.x * 512 + (field_6310.field_2774.method_2401() / 2) * 512,
                        5e3,
                        var7.field_1636 * 512 + (field_6310.field_2774.method_2401() / 2) * 512
                    ])
                );
        }
        field_6310.field_2774.method_2407(BuildMode.field_49, var7);
        if (field_6310.field_1579.method_3625()) {
            field_6310.field_1579.method_3626();
        }
    };

    ServerProt.field_2559.handler = (arg0, arg1: number): void => {
        const var1 = arg1 > 2 ? arg0.method_661() : field_6311;
        let var2 = arg1 > 0 ? arg0.method_142() : -1;
        if (var2 === 65535) {
            var2 = -1;
        }
        field_6310.field_1582.method_1368(var1, var2);
    };

    ServerProt.field_2528.handler = (arg0: Packet, arg1): void => {
        const var1 = arg0.method_679();
        const var2 = arg0.method_679();
        let var3: number;
        let var4: number;
        if (var1 === 255) {
            var3 = -1;
            var4 = -1;
        } else {
            const var5 = field_6310.field_2774.method_2400();
            var3 = (var5.x + var1) * MapConstants.field_1418;
            var4 = (var5.field_1636 + var2) * MapConstants.field_1418;
        }
        field_6310.field_1581.method_1159(true, var3, var4);
    };
}
// 855 obf: bootstrap.blt.d
let field_6313 = 0;

// 855 obf: bootstrap.zs._fkk._bdo
ServerProt.field_2583.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_661();

    const var2 = {
        field_2371: new Array<{ isObject: boolean; isInteger: boolean; value: number }>(var1.length)
    } as {
        // 855 obf: bootstrap._hoq
        field_2371: { isObject: boolean; isInteger: boolean; value: number }[];
        // 855 obf: bootstrap.scriptID
        scriptID: number;
    };

    field_6310.field_1581.method_3349();
    for (let var3 = var2.field_2371.length - 1; var3 >= 0; var3--) {
        if (var1.charAt(var3) === 's') {
            (var2.field_2371[var3] as
                { isObject: boolean; isInteger: boolean; value: number } | { isObject: true; isInteger: false; value: string | number }) = {
                isObject: true,
                isInteger: false,
                value: arg0.method_661()
            };
        } else {
            var2.field_2371[var3] = {
                isObject: false,
                isInteger: true,
                value: arg0.g4s()
            };
        }
    }
    var2.scriptID = arg0.g4();
    const var4 = HookRequest(var2, field_6313++);
    field_6310.field_1584.method_1255(var4);
};

// 855 obf: bootstrap.zs._fmx._bdo
ServerProt.field_2624.handler = (arg0, arg1): void => {
    let var1 = arg0.method_142();
    if (field_6310.getMainState() === ClientState.field_785) {
        var1 *= 2.5;
    } else {
        var1 *= 30;
    }
    field_6310.method_2481().method_3630(var1);
};

// 855 obf: bootstrap.zs._foj._bdo
ServerProt.field_2645.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_707();
    const var2 = field_6310.method_1149();
    if (var2 !== undefined) {
        if ((var2 as typeof var2 & { method_2506: () => unknown }).method_2506() !== var1) {
            (var2 as typeof var2 & { method_3106: (arg0: unknown) => void }).method_3106(var1);
            field_6310.field_1584.method_3629(ClientTriggerType.field_1567, -1, -1);
        }
    }
};

// 855 obf: bootstrap.zs._fok._bdo
ServerProt.field_2646.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_709();
    const var2 = field_6310.method_1149();
    if (var2 !== undefined) {
        if ((var2 as typeof var2 & { method_2507: () => unknown }).method_2507() !== var1) {
            (var2 as typeof var2 & { method_3107: (arg0: unknown) => void }).method_3107(var1);
            field_6310.field_1584.method_3629(ClientTriggerType.field_1569, -1, -1);
        }
    }
};
