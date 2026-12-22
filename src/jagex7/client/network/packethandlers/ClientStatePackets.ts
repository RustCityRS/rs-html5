// 858 bootstrap.gm (module 731)
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { ClientState } from '../../ClientState';
import { BuildMode } from '../../../game/runetek5/scene/BuildMode';
import { MapConstants } from '../../../constants/MapConstants';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { RGBAImage } from '../../../image/RGBAImage';
import { WorldMapAreas } from '../../../game/runetek5/scene/worldmap/WorldMapAreas';
import { HookRequest } from '../../../game/runetek5/script/HookRequest';
import { ClientTriggerType } from '../../../game/runetek5/script/ClientTriggerType';
export const ClientStatePackets = {} as { init: typeof init };
let client;
let defaultMoveAction;
const init = function (_client) {
    client = _client;
    defaultMoveAction = LocalisedText.WALK_HERE[client.clientParameters.LANG.value.id];
};
ClientStatePackets.init = init;
ServerProt.LOGOUT.handler = function (packet, size) {
    client.loginManager.logout(client.loginManager.member10083());
};
ServerProt.LOGOUT_FULL.handler = function (packet, size) {
    client.loginManager.logout(false);
};
ServerProt.LOGOUT_TRANSFER.handler = function (packet, size) {
    const o = packet.g2();
    const r = packet.gjstr();
    const m = packet.g2();
    const q = packet.g2();
    const k = packet.g1() === 1;
    client.worldSwitcher.member9986(k);
    client.worldSwitcher.member9984();
    client.worldSwitcher.setGWCWorld(o, r, m, q);
    client.setMainState(ClientState.SWITCHWORLD);
};
const a = 1;
const j = 2;
const d = 3;
const i = 4;
ServerProt.REBUILD_REGION.handler = function (packet, size) {
    if (client.connectionManager.isReceivePlayerAbsolutePositions()) {
        client.playerList.handleAbsolutePlayerPositions(packet, size);
    }
    let D;
    const o = packet.g1();
    const r = (o & 1) !== 0;
    const I = packet.g1_alt1();
    const A = packet.g1_alt1();
    const u = packet.g2_alt2();
    const t = packet.g2();
    const m = packet.g1_alt3();
    if (m === a) {
        D = BuildMode.member4423;
    } else if (m === j) {
        D = BuildMode.member4424;
    } else if (m === d) {
        D = BuildMode.member4425;
    } else if (m === i) {
        D = BuildMode.member4426;
    }
    if (I !== 3) {
        throw new Error('1615 ' + I);
    }
    client.npcList.member10085(A);
    const C = Math.floor(client.mainLogicManager.getMapSize() / MapConstants.TILES_PER_ZONE);
    const K = {
        x: (u - Math.floor(C / 2)) * 8,
        z: (t - Math.floor(C / 2)) * 8
    };
    const B = C;
    const J = C;
    const coordGrid = new CoordGrid(0, Math.max(0, K.x), Math.max(0, K.z));
    packet.enterBitMode();
    const G = new Array(MapConstants.LEVELS);
    for (let k = 0; k < MapConstants.LEVELS; k++) {
        G[k] = new Array(B);
        for (let s = 0; s < B; s++) {
            G[k][s] = new Array(J);
            for (let q = 0; q < J; q++) {
                const y = packet.gBit(1);
                if (y === 1) {
                    G[k][s][q] = packet.gBit(26);
                } else {
                    G[k][s][q] = -1;
                }
            }
        }
    }
    packet.leaveBitMode();
    const activeWorld = client.sceneManager.getActiveWorld();
    if (D === BuildMode.member4423 || D === BuildMode.member4425 || activeWorld === null) {
        if (!client.sceneManager.rebuildRegion(coordGrid, B, J, G, client.mainLogicManager.member5985(), D)) {
            return true;
        }
    } else {
        client.sceneManager.getActiveWorld().member8246(G, D);
        client.interfaceManager.member9122();
    }
    RGBAImage.member1499();
    client.mainLogicManager.member8950().setPosition(new Float32Array([K.x * 512 + 52 * 512, 5000, K.z * 512 + 52 * 512]));
    client.mainLogicManager.setWorldBuild(D, K);
    if (client.connectionManager.isReceivePlayerAbsolutePositions()) {
        client.connectionManager.markReceivedPlayerAbsolutePositions();
    }
};
ServerProt.REBUILD_NORMAL.handler = function (packet, size) {
    if (client.connectionManager.isReceivePlayerAbsolutePositions()) {
        client.playerList.handleAbsolutePlayerPositions(packet, size);
    }
    const npcViewBits = packet.g1();
    const forceRebuild = packet.g1() === 1;
    const centerZoneX = packet.g2_alt2();
    const x = packet.g1_alt2();
    const mapSize = packet.g1();
    const centerZoneZ = packet.g2_alt2();
    if (mapSize !== 3) {
        throw new Error('1616 ' + mapSize);
    }
    client.npcList.member10085(npcViewBits);
    const worldOrigin = {
        x: (centerZoneX - (client.mainLogicManager.getMapSize() >> 4)) * 8,
        z: (centerZoneZ - (client.mainLogicManager.getMapSize() >> 4)) * 8
    };
    const centerCoord = new CoordGrid(
        0,
        worldOrigin.x + client.mainLogicManager.getMapSize() / 2,
        worldOrigin.z + client.mainLogicManager.getMapSize() / 2
    );
    const world = client.sceneManager.getActiveWorld();
    const worldMapArea = WorldMapAreas.getAreaByCoord(centerCoord);
    if (world === null || world.getCurrentWorldMapArea() !== worldMapArea) {
        if (!client.sceneManager.createWorldFromWorldArea(centerCoord, client.mainLogicManager.member5985())) {
            return true;
        }
        RGBAImage.member1499();
        client.mainLogicManager
            .member8950()
            .setPosition(
                new Float32Array([
                    worldOrigin.x * 512 + (client.mainLogicManager.getMapSize() / 2) * 512,
                    5000,
                    worldOrigin.z * 512 + (client.mainLogicManager.getMapSize() / 2) * 512
                ])
            );
    }
    client.mainLogicManager.setWorldBuild(BuildMode.NORMAL, worldOrigin);
    if (client.connectionManager.isReceivePlayerAbsolutePositions()) {
        client.connectionManager.markReceivedPlayerAbsolutePositions();
    }
};
ServerProt.SET_MOVEACTION.handler = function (packet, size) {
    const m = size > 2 ? packet.gjstr() : defaultMoveAction;
    let n = size > 0 ? packet.g2() : -1;
    if (n === 65535) {
        n = -1;
    }
    client.miniMenu.member9722(m, n);
};
ServerProt.SET_MAP_FLAG.handler = function (packet, size) {
    const k = packet.g1_alt3();
    const r = packet.g1_alt3();
    let q, n;
    if (r === 255) {
        q = -1;
        n = -1;
    } else {
        const worldOrigin = client.mainLogicManager.getWorldOrigin();
        q = (worldOrigin.x + r) * MapConstants.FINE_PER_TILE;
        n = (worldOrigin.z + k) * MapConstants.FINE_PER_TILE;
    }
    client.delayedStateChange.member9416(true, q, n);
};
let e = 0;
ServerProt.RUNCLIENTSCRIPT.handler = function (packet, size) {
    const m = packet.gjstr();
    const q = {} as { hookArguments: any[]; scriptID: any };
    q.hookArguments = new Array(m.length);
    client.delayedStateChange.incrementVerifyID();
    for (let s = q.hookArguments.length - 1; s >= 0; s--) {
        if (m.charAt(s) === 's') {
            q.hookArguments[s] = {
                isObject: true,
                isInteger: false,
                value: packet.gjstr()
            };
        } else {
            q.hookArguments[s] = {
                isObject: false,
                isInteger: true,
                value: packet.g4s()
            };
        }
    }
    q.scriptID = packet.g4();
    const hookRequest = new HookRequest(q, e++);
    client.scriptRunner.member9159(hookRequest);
};
ServerProt.UPDATE_REBOOT_TIMER.handler = function (packet, size) {
    let m = packet.g2();
    if (client.getMainState() === ClientState.LOBBY) {
        m *= 2.5;
    } else {
        m *= 30;
    }
    client.getServerDetails().setRebootTimer(m);
};
ServerProt.JCOINS_UPDATE.handler = function (packet, size) {
    const m = packet.g4s_alt1();
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        if (userDetails.member8084() !== m) {
            userDetails.setLobbyJCoinsBalance(m);
            client.scriptRunner.member9648(ClientTriggerType.JCOINS_UPDATED, -1, -1);
        }
    }
};
ServerProt.LOYALTY_UPDATE.handler = function (packet, size) {
    const m = packet.g4s_alt2();
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined) {
        if (userDetails.member8086() !== m) {
            userDetails.setLobbyLoyaltyBalance(m);
            client.scriptRunner.member9648(ClientTriggerType.LOYALTY_UPDATED, -1, -1);
        }
    }
};
