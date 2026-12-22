// 858 bootstrap.rd (module 739)
import { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import { ServerProt } from '../../game/runetek5/network/protocol/ServerProt';
import { Animations } from './packethandlers/Animations';
import { Audio } from './packethandlers/Audio';
import { Camera } from './packethandlers/Camera';
import { Cutscene } from './packethandlers/Cutscene';
import { Debug } from './packethandlers/Debug';
import { Environment } from './packethandlers/Environment';
import { Hints } from './packethandlers/Hints';
import { Interfaces } from './packethandlers/Interfaces';
import { NPCInfo } from './packethandlers/NPCInfo';
import { ZoneUpdate } from './packethandlers/ZoneUpdate';
import { Chat } from './packethandlers/Chat';
import { ClientStatePackets } from './packethandlers/ClientStatePackets';
import { Friends } from './packethandlers/Friends';
import { Ignores } from './packethandlers/Ignores';
import { Inventories } from './packethandlers/Inventories';
import { Lobby } from './packethandlers/Lobby';
import { Misc } from './packethandlers/Misc';
import { PlayerInfo } from './packethandlers/PlayerInfo';
import { ServerReply } from './packethandlers/ServerReply';
import { Telemetry } from './packethandlers/Telemetry';
import { Variables } from './packethandlers/Variables';
import { WebPage } from './packethandlers/WebPage';
import { ClientState } from '../ClientState';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { DebugMonitor } from '../../core/debug/DebugMonitor';
export class ConnectionManager {
    declare static init: typeof init;
    declare static changeMainState: typeof changeMainState;
    declare static mainLogic: typeof mainLogic;
    declare static getConnection: typeof getConnection;
    static getWorldConnection() {
        return worldConnection;
    }
    static member9992() {
        worldConnection.member10082();
    }
    static isReceivePlayerAbsolutePositions() {
        return receivePlayerAbsolutePositions;
    }
    static markReceivedPlayerAbsolutePositions() {
        receivePlayerAbsolutePositions = false;
    }
    static getLobbyConnection() {
        return lobbyConnection;
    }
}
let client;
var worldConnection = ServerConnection({
    member10080: ServerProt
});
let cyclesSinceWorldPacket = 0;
var receivePlayerAbsolutePositions = false;
var lobbyConnection = ServerConnection({
    member10080: ServerProt
});
let cyclesSinceLobbyPacket = 0;
const init = function (q) {
    client = q;
    Animations.init(client);
    Audio.init(client);
    Camera.init(client);
    Cutscene.init(client);
    Debug.init(client);
    Environment.init(client);
    Hints.init(client);
    Interfaces.init(client);
    NPCInfo.init(client);
    ZoneUpdate.init(client);
    Chat.init(client);
    ClientStatePackets.init(client);
    Friends.init(client);
    Ignores.init(client);
    Inventories.init(client);
    Lobby.init(client);
    Misc.init(client);
    PlayerInfo.init(client);
    ServerReply.init(client);
    Telemetry.init(client);
    Variables.init(client);
    WebPage.init(client);
};
ConnectionManager.init = init;
const changeMainState = function (oldState, newState) {
    if (newState === ClientState.LOGINSCREEN) {
        lobbyConnection.member8137();
        worldConnection.member8137();
    } else if (newState === ClientState.LOBBY) {
        worldConnection.member8137();
    } else if (newState === ClientState.GAME) {
        lobbyConnection.member8137();
        if (oldState !== ClientState.member7085) {
            receivePlayerAbsolutePositions = true;
        }
    }
};
ConnectionManager.changeMainState = changeMainState;
const mainLogic = function (t) {
    const state = client.getMainState();
    if (state === ClientState.LOBBY || (state === ClientState.ACCOUNT_CREATION && client.accountCreationManager.isConnected())) {
        if (lobbyConnection.isConnected()) {
            g(lobbyConnection);
            cyclesSinceLobbyPacket++;
            if (cyclesSinceLobbyPacket > 50) {
                const message = lobbyConnection.createGameMessage(ClientProt.NO_TIMEOUT);
                lobbyConnection.sendClientMessage(message);
                cyclesSinceLobbyPacket = 0;
            }
            lobbyConnection.flush();
        } else if (!client.loginManager.isLoginInProgress()) {
            client.setMainState(ClientState.LOGINSCREEN);
        }
    } else if (state === ClientState.GAME) {
        if (worldConnection.isConnected()) {
            g(worldConnection);
            cyclesSinceWorldPacket++;
            if (cyclesSinceWorldPacket > 50) {
                const r = worldConnection.createGameMessage(ClientProt.NO_TIMEOUT);
                worldConnection.sendClientMessage(r);
                cyclesSinceWorldPacket = 0;
            }
            worldConnection.flush();
        } else {
            worldConnection.member8137();
            client.setMainState(ClientState.member7085);
        }
    }
    if (client.gameStateManager.getGameCycle() % 50 === 0) {
        const lobbyActivityElement = DebugMonitor.document.getElementById('lobbyactivity');
        const worldActivityElement = DebugMonitor.document.getElementById('worldactivity');
        if (
            (lobbyActivityElement !== null && worldActivityElement !== null) ||
            (client.debugOverlay !== undefined && client.debugOverlay.isOpen())
        ) {
            let lobbyActivity = 'Disconnected';
            if (lobbyConnection.isConnected()) {
                lobbyActivity = 'Sent: ' + Math.floor(lobbyConnection.getSentBytes() / 1024) + 'KB ';
                lobbyActivity += 'Rec: ' + Math.floor(lobbyConnection.getReceivedBytes() / 1024) + 'KB';
            }
            let worldActivity = 'Disconnected';
            if (worldConnection.isConnected()) {
                worldActivity = 'Sent: ' + Math.floor(worldConnection.getSentBytes() / 1024) + 'KB ';
                worldActivity += 'Rec: ' + Math.floor(worldConnection.getReceivedBytes() / 1024) + 'KB';
            }
            if (lobbyActivityElement !== null) {
                lobbyActivityElement.textContent = lobbyActivity;
            }
            if (worldActivityElement !== null) {
                worldActivityElement.textContent = worldActivity;
            }
            if (client.debugOverlay.isOpen()) {
                client.debugOverlay.setLobbyActivity(lobbyActivity);
                client.debugOverlay.setWorldActivity(worldActivity);
            }
        }
    }
};
ConnectionManager.mainLogic = mainLogic;
const getConnection = function () {
    if (worldConnection.isConnected()) {
        return worldConnection;
    } else if (lobbyConnection.isConnected()) {
        return lobbyConnection;
    } else {
        return undefined;
    }
};
ConnectionManager.getConnection = getConnection;
var g = function (q) {
    if (client.scriptRunner.member9147() > 0) {
        return;
    }
    try {
        for (let s = 0; s < 100; s++) {
            if (!m(q)) {
                break;
            }
        }
    } catch (r) {
        q.member2583();
        throw r;
    }
};
var m = function (q) {
    const r = q.member10081();
    if (r === null) {
        return false;
    }
    if (r.protID.handler !== undefined) {
        if (r.protID.handler(q.member8167(), r.protSize)) {
            return false;
        } else {
            q.member2583();
            return true;
        }
    } else {
        q.member2583();
        return true;
    }
};
