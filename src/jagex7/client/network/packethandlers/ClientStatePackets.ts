import type { SceneManager } from '../../../game/runetek5/scene/SceneManager';
import type { WorldSwitcher_ } from '../../login/WorldSwitcher';
import type { ConnectionManager } from '../ConnectionManager';
import type { DelayedStateChange } from '../../logic/DelayedStateChange';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import type { LoginManager } from '../../login/LoginManager';
import type { MiniMenu } from '../../minimenu/MiniMenu';
import type { NPCList } from '../../scene/NPCList';
import type { PlayerList } from '../../scene/PlayerList';
import type { UserDetails } from '../../login/UserDetails';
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

// 858 obf: bootstrap.gm.a
let field_4966: number;
// 858 obf: bootstrap.gm.j
let field_4967: number;
// 858 obf: bootstrap.gm.d
let field_4968: number;
// 858 obf: bootstrap.gm.i
let field_4969: number;

// 858 obf: bootstrap.gm.b
let field_4970: {
    // 858 obf: bootstrap.clientParameters
    clientParameters: { LANG: { value: { id: number } } };
    // 858 obf: bootstrap._cju
    loginManager$0: typeof LoginManager;
    // 858 obf: bootstrap._cmp
    worldSwitcher: {
        method_2742: (arg0: boolean) => void;
        method_2740: () => void;
        setGWCWorld: (arg0: number, arg1: string, arg2: number, arg3: number) => void;
    };

    // 858 obf: bootstrap._clj
    setMainState: (arg0: number) => void;
    // 858 obf: bootstrap._cnd
    connectionManager: { isReceivePlayerAbsolutePositions: () => boolean; markReceivedPlayerAbsolutePositions: () => void };
    // 858 obf: bootstrap._cod
    playerList: typeof PlayerList;
    // 858 obf: bootstrap._od
    npcList: typeof NPCList;
    // 858 obf: bootstrap._cpb
    mainLogicManager: typeof MainLogicManager;
    // 858 obf: bootstrap._cmi
    sceneManager: {
        getActiveWorld: () => unknown;
        rebuildRegion: (arg0: CoordGrid, arg1: number, arg2: number, arg3: unknown[][][], arg4: unknown, arg5: unknown) => boolean;
        createWorldFromWorldArea: (arg0: CoordGrid, arg1: unknown) => boolean;
    };
    // 858 obf: bootstrap._cpt
    interfaceManager: { method_2451: () => void };
    // 858 obf: bootstrap._cof
    miniMenu: typeof MiniMenu;
    // 858 obf: bootstrap._cny
    delayedStateChange: typeof DelayedStateChange;
    // 858 obf: bootstrap._of
    scriptRunner: { method_2440: (arg0: HookRequest) => void; method_2614: (arg0: unknown, arg1: number, arg2: number) => void };

    // 858 obf: bootstrap._cli
    getMainState: () => number;

    // 858 obf: bootstrap._clu
    method_2186: () => { setRebootTimer: (arg0: number) => void };

    // 858 obf: bootstrap._cll
    getUserDetails: () => { method_1987: () => number; setLobbyJCoinsBalance: (arg0: number) => void } | UserDetails;
};
// 858 obf: bootstrap.gm.h
let field_4971: string;

// 858 obf: bootstrap.gm.g
// 858 obf: bootstrap.gm
export class ClientStatePackets {
    private constructor() {}

    // 858 obf: bootstrap.gm._bf
    static method_7(arg0: {
        // 858 obf: bootstrap.clientParameters
        clientParameters: { LANG: { value: { id: number } } };
        // 858 obf: bootstrap._cju
        loginManager$0: typeof LoginManager;
        // 858 obf: bootstrap._cmp
        worldSwitcher: typeof WorldSwitcher_;

        // 858 obf: bootstrap._clj
        setMainState: (arg0: number) => void;
        // 858 obf: bootstrap._cnd
        connectionManager: typeof ConnectionManager;
        // 858 obf: bootstrap._cod
        playerList: typeof PlayerList;
        // 858 obf: bootstrap._od
        npcList: typeof NPCList;
        // 858 obf: bootstrap._cpb
        mainLogicManager: typeof MainLogicManager;
        // 858 obf: bootstrap._cmi
        sceneManager: typeof SceneManager;
        // 858 obf: bootstrap._cpt
        interfaceManager: { method_2451: () => void };
        // 858 obf: bootstrap._cof
        miniMenu: typeof MiniMenu;
        // 858 obf: bootstrap._cny
        delayedStateChange: typeof DelayedStateChange;
        // 858 obf: bootstrap._of
        scriptRunner: { method_2440: (arg0: HookRequest) => void; method_2614: (arg0: unknown, arg1: number, arg2: number) => void };

        // 858 obf: bootstrap._cli
        getMainState: () => number;

        // 858 obf: bootstrap._clu
        method_2186: () => { setRebootTimer: (arg0: number) => void };

        // 858 obf: bootstrap._cll
        getUserDetails: () => { method_1987: () => number; setLobbyJCoinsBalance: (arg0: number) => void } | UserDetails;
    }): void {
        field_4970 = arg0;
        field_4971 = LocalisedText.WALK_HERE[field_4970.clientParameters.LANG.value.id];
    }
}

// 858 obf: bootstrap.bih._fmr._bec
ServerProt.LOGOUT.handler = (arg0, arg1): void => {
    field_4970.loginManager$0.logout(field_4970.loginManager$0.method_2782());
};

// 858 obf: bootstrap.bih._fms._bec
ServerProt.LOGOUT_FULL.handler = (arg0, arg1): void => {
    field_4970.loginManager$0.logout(false);
};

// 858 obf: bootstrap.bih._fne._bec
ServerProt.LOGOUT_TRANSFER.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g2();
    const var2 = arg0.gjstr();
    const var3 = arg0.g2();
    const var4 = arg0.g2();
    const var5 = arg0.g1() === 1;
    field_4970.worldSwitcher.method_2742(var5);
    field_4970.worldSwitcher.method_2740();
    field_4970.worldSwitcher.setGWCWorld(var1, var2, var3, var4);
    field_4970.setMainState(ClientState.SWITCHWORLD);
};
{
    field_4966 = 1;
    field_4967 = 2;
    field_4968 = 3;
    field_4969 = 4;
    ServerProt.REBUILD_REGION.handler = (arg0: Packet, arg1) => {
        if (field_4970.connectionManager.isReceivePlayerAbsolutePositions()) {
            field_4970.playerList.handleAbsolutePlayerPositions(arg0, arg1);
        }
        let var1: unknown;
        const var2 = arg0.g1();
        const var3 = (var2 & 1) !== 0;
        const var4 = arg0.g1_alt2();
        const var5 = arg0.g2_alt3();
        const var6 = arg0.g1_alt2();
        const var7 = arg0.g1_alt3();
        if (var7 === field_4966) {
            var1 = BuildMode.field_1302;
        } else if (var7 === field_4967) {
            var1 = BuildMode.field_1303;
        } else if (var7 === field_4968) {
            var1 = BuildMode.field_1304;
        } else if (var7 === field_4969) {
            var1 = BuildMode.field_1305;
        }

        const var8 = arg0.g2();
        if (var6 !== 3) {
            throw new Error('1615 ' + var6);
        }
        field_4970.npcList.method_2783(var4);
        const var9 = Math.floor(field_4970.mainLogicManager.getMapSize() / MapConstants.TILES_PER_ZONE);
        const var10 = {
            x: (var5 - Math.floor(var9 / 2)) * 8,
            z: (var8 - Math.floor(var9 / 2)) * 8
        };
        const var11 = arg0.g2();
        const var12 = arg0.g2();
        const var13 = arg0.g1();
        const var14 = arg0.g1();
        const var15 = new CoordGrid(0, var11 << 3, var12 << 3);
        arg0.enterBitMode();
        const var16 = new Array<number[][]>(MapConstants.LEVELS);
        for (let var17 = 0; var17 < MapConstants.LEVELS; var17++) {
            var16[var17] = new Array<number[]>(var13);
            for (let var18 = 0; var18 < var13; var18++) {
                var16[var17][var18] = new Array<number>(var14);
                for (let var19 = 0; var19 < var14; var19++) {
                    const var20 = arg0.gBit(1);
                    if (var20 === 1) {
                        var16[var17][var18][var19] = arg0.gBit(26);
                    } else {
                        var16[var17][var18][var19] = -1;
                    }
                }
            }
        }
        arg0.leaveBitMode();
        const var21 = field_4970.sceneManager.getActiveWorld();
        if (var1 === BuildMode.field_1302 || var1 === BuildMode.field_1304 || var21 === null) {
            if (!field_4970.sceneManager.rebuildRegion(var15, var13, var14, var16, field_4970.mainLogicManager.method_1433(), var1)) {
                return true;
            }
        } else {
            (field_4970.sceneManager.getActiveWorld() as { method_2054: (arg0: number[][][], arg1: unknown) => void }).method_2054(
                var16,
                var1
            );
            field_4970.interfaceManager.method_2451();
        }
        RGBAImage.method_405();
        field_4970.mainLogicManager.method_2339().setPosition(new Float32Array([var10.x * 512 + 26624, 5e3, var10.z * 512 + 26624]));
        field_4970.mainLogicManager.setWorldBuild(var1, var10);
        if (field_4970.connectionManager.isReceivePlayerAbsolutePositions()) {
            field_4970.connectionManager.markReceivedPlayerAbsolutePositions();
        }
    };

    ServerProt.REBUILD_NORMAL.handler = (arg0: Packet, arg1) => {
        if (field_4970.connectionManager.isReceivePlayerAbsolutePositions()) {
            field_4970.playerList.handleAbsolutePlayerPositions(arg0, arg1);
        }
        const var1 = arg0.g2_alt3();
        const var2 = arg0.g1_alt2();
        const var3 = arg0.g2_alt3();
        const var4 = arg0.g1_alt2();
        const var5 = arg0.g1_alt2() === 1;
        const var6 = arg0.g1();
        if (var6 !== 3) {
            throw new Error('1616 ' + var6);
        }
        field_4970.npcList.method_2783(var2);
        const var7 = {
            x: (var1 - (field_4970.mainLogicManager.getMapSize() >> 4)) * 8,
            z: (var3 - (field_4970.mainLogicManager.getMapSize() >> 4)) * 8
        };
        const var8 = new CoordGrid(
            0,
            var7.x + field_4970.mainLogicManager.getMapSize() / 2,
            var7.z + field_4970.mainLogicManager.getMapSize() / 2
        );
        const var9 = field_4970.sceneManager.getActiveWorld();
        const var10 = (
            WorldMapAreas.getAreaByCoord as ((arg0: typeof var8) => ReturnType<typeof WorldMapAreas.getAreaByCoord>) &
                typeof WorldMapAreas.getAreaByCoord
        )(var8);
        if (var9 === null || (var9 as typeof var9 & { getCurrentWorldMapArea: () => unknown }).getCurrentWorldMapArea() !== var10) {
            if (!field_4970.sceneManager.createWorldFromWorldArea(var8, field_4970.mainLogicManager.method_1433())) {
                return true;
            }
            RGBAImage.method_405();
            field_4970.mainLogicManager
                .method_2339()
                .setPosition(
                    new Float32Array([
                        var7.x * 512 + (field_4970.mainLogicManager.getMapSize() / 2) * 512,
                        5e3,
                        var7.z * 512 + (field_4970.mainLogicManager.getMapSize() / 2) * 512
                    ])
                );
        }
        field_4970.mainLogicManager.setWorldBuild(BuildMode.NORMAL, var7);
        if (field_4970.connectionManager.isReceivePlayerAbsolutePositions()) {
            field_4970.connectionManager.markReceivedPlayerAbsolutePositions();
        }
    };

    ServerProt.SET_MOVEACTION.handler = (arg0: Packet, arg1: number): void => {
        const var1 = arg1 > 2 ? arg0.gjstr() : field_4971;
        let var2 = arg1 > 0 ? arg0.g2() : -1;
        if (var2 === 65535) {
            var2 = -1;
        }
        field_4970.miniMenu.method_2661(var1, var2);
    };

    ServerProt.SET_MAP_FLAG.handler = (arg0: Packet, arg1): void => {
        const var1 = arg0.g1_alt1();
        const var2 = arg0.g1();
        let var3: number;
        let var4: number;
        if (var1 === 255) {
            var3 = -1;
            var4 = -1;
        } else {
            const var5 = field_4970.mainLogicManager.getWorldOrigin();
            var3 = (var5.x + var1) * MapConstants.FINE_PER_TILE;
            var4 = (var5.z + var2) * MapConstants.FINE_PER_TILE;
        }
        field_4970.delayedStateChange.method_2538(true, var3, var4);
    };
}
// 858 obf: bootstrap.gm.e
let field_4973 = 0;

// 858 obf: bootstrap.bih._fkf._bec
ServerProt.RUNCLIENTSCRIPT.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.gjstr();

    const var2 = {
        field_1527: new Array<{ isObject: boolean; isInteger: boolean; value: string | number }>(var1.length)
    } as {
        // 858 obf: bootstrap._hnw
        field_1527: { isObject: boolean; isInteger: boolean; value: string | number }[];
        // 858 obf: bootstrap.scriptID
        scriptID: number;
    };

    field_4970.delayedStateChange.incrementVerifyID();
    for (let var3 = var2.field_1527.length - 1; var3 >= 0; var3--) {
        if (var1.charAt(var3) === 's') {
            var2.field_1527[var3] = {
                isObject: true,
                isInteger: false,
                value: arg0.gjstr()
            };
        } else {
            var2.field_1527[var3] = {
                isObject: false,
                isInteger: true,
                value: arg0.g4s()
            };
        }
    }
    var2.scriptID = arg0.g4();
    const var4 = HookRequest(var2, field_4973++);
    field_4970.scriptRunner.method_2440(var4);
};

// 858 obf: bootstrap.bih._fmq._bec
ServerProt.UPDATE_REBOOT_TIMER.handler = (arg0, arg1): void => {
    let var1 = arg0.g2();
    if (field_4970.getMainState() === ClientState.LOBBY) {
        var1 *= 2.5;
    } else {
        var1 *= 30;
    }
    field_4970.method_2186().setRebootTimer(var1);
};

// 858 obf: bootstrap.bih._fog._bec
ServerProt.JCOINS_UPDATE.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4s_alt3();
    const var2 = field_4970.getUserDetails();
    if (var2 !== undefined) {
        if (var2.method_1987() !== var1) {
            var2.setLobbyJCoinsBalance(var1);
            field_4970.scriptRunner.method_2614(ClientTriggerType.JCOINS_UPDATED, -1, -1);
        }
    }
};

// 858 obf: bootstrap.bih._foh._bec
ServerProt.LOYALTY_UPDATE.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4s_alt2();
    const var2 = field_4970.getUserDetails();
    if (var2 !== undefined) {
        if ((var2 as typeof var2 & { method_1988: () => number }).method_1988() !== var1) {
            (var2 as typeof var2 & { setLobbyLoyaltyBalance: (arg0: number) => void }).setLobbyLoyaltyBalance(var1);
            field_4970.scriptRunner.method_2614(ClientTriggerType.LOYALTY_UPDATED, -1, -1);
        }
    }
};
