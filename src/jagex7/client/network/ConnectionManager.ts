// 858 bootstrap.rd (module 739)
import { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import { ServerProt } from '../../game/runetek5/network/protocol/ServerProt';
import './packethandlers/Animations';
import './packethandlers/Audio';
import './packethandlers/Camera';
import './packethandlers/Cutscene';
import './packethandlers/Debug';
import './packethandlers/Environment';
import './packethandlers/Hints';
import './packethandlers/Interfaces';
import './packethandlers/NPCInfo';
import './packethandlers/ZoneUpdate';
import './packethandlers/Chat';
import './packethandlers/ClientStatePackets';
import './packethandlers/Friends';
import './packethandlers/Ignores';
import './packethandlers/Inventories';
import './packethandlers/Lobby';
import './packethandlers/Misc';
import './packethandlers/PlayerInfo';
import './packethandlers/ServerReply';
import './packethandlers/Telemetry';
import './packethandlers/Variables';
import './packethandlers/WebPage';
import { ClientState } from '../ClientState';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { DebugMonitor } from '../../core/debug/DebugMonitor';
import { client } from './PacketContext';

export class ConnectionManager {
    static changeMainState(oldState: number, newState: number) {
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
    }

    static mainLogic(): void {
        const state = client.getMainState();
        if (state === ClientState.LOBBY || (state === ClientState.ACCOUNT_CREATION && client.accountCreationManager.isConnected())) {
            if (lobbyConnection.isConnected()) {
                processPackets(lobbyConnection);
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
                processPackets(worldConnection);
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
    }

    static getConnection() {
        if (worldConnection.isConnected()) {
            return worldConnection;
        } else if (lobbyConnection.isConnected()) {
            return lobbyConnection;
        } else {
            return undefined;
        }
    }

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
const worldConnection = new ServerConnection(ServerProt);
let cyclesSinceWorldPacket = 0;
let receivePlayerAbsolutePositions = false;
const lobbyConnection = new ServerConnection(ServerProt);
let cyclesSinceLobbyPacket = 0;

function processPackets(connection: ServerConnection): void {
    if (client.scriptRunner.member9147() > 0) {
        return;
    }
    try {
        for (let count = 0; count < 100; count++) {
            if (!processPacket(connection)) {
                break;
            }
        }
    } catch (error) {
        connection.member2583();
        throw error;
    }
}

function processPacket(connection: ServerConnection): boolean {
    const message = connection.member10081();
    if (message === null) {
        return false;
    }
    if (message.protID.handler !== undefined && message.protID.handler(connection.member8167(), message.protSize)) {
        return false;
    }
    connection.member2583();
    return true;
}
