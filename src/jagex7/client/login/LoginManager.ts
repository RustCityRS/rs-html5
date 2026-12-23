// 858 bootstrap.bnb (module 792)
import type { OutgoingMessage } from '../../game/runetek5/network/OutgoingMessage';
import type { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import type { Client } from '../../../Client';
import { LoginReply } from './LoginReply';
import { ClientState } from '../ClientState';
import { GameShell } from '../../framework/baseapp/GameShell';
import { TcpConnectionMessage } from '../../game/runetek5/network/TcpConnectionMessage';
import { LoginProt } from '../../game/runetek5/network/protocol/LoginProt';
import { PublicKeys } from '../../game/runetek5/network/PublicKeys';
import { JavascriptFunction } from '../web/JavascriptFunction';
import { DelayedStateChange } from '../logic/DelayedStateChange';
import { Isaac } from '../../encryption/Isaac';
import { Packet, type PacketLong } from '../../bytepacking/Packet';
import { UserDetails } from './UserDetails';
import { ServerDetails } from '../../game/runetek5/network/ServerDetails';
import { WorldLobbyData } from './WorldLobbyData';
import { ModeWhere } from '../../constants/ModeWhere';
import { StringTools } from '../../core/stringtools/StringTools';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { LoginState } from './LoginState';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';

export class LoginManager {
    static getLoginReply() {
        return loginReply;
    }

    static getDisallowTriger() {
        return disallowTrigger;
    }

    static getDisallowResult() {
        return disallowResult;
    }

    static member9595(bh: number) {
        aS = bh;
    }

    static member9597(bh: number) {
        ay = bh;
    }

    static member9596(bh: number) {
        c = bh;
    }

    static init(gameClient: typeof Client) {
        client = gameClient;
    }

    static changeMainState(bj: number, bh: number) {
        if (bh === ClientState.member7085) {
            if (bj === ClientState.GAME) {
                LoginManager.member10410();
            } else if (bj === ClientState.SWITCHWORLD) {
                LoginManager.member9595(LoginManager.getLoginReply());
                LoginManager.member9596(LoginManager.getDisallowResult());
                LoginManager.member9597(LoginManager.getDisallowTriger());
                if (client.worldSwitcher.member9987()) {
                    client.worldSwitcher.member9985();
                    client.connectionManager.member9992();
                    client.setMainState(ClientState.member7086);
                    LoginManager.member10410();
                } else {
                    logout(aU);
                }
            } else {
                logout(aU);
            }
        } else if (bh === ClientState.SWITCHWORLD) {
            LoginManager.member10410();
        }
    }

    static isLoginInProgress() {
        return step !== STEP_NONE;
    }

    static resetReply() {
        step = STEP_NONE;
        loginReply = LoginReply.member3118;
        F = LoginReply.member3118;
    }

    static cancelLogin() {
        if (step !== STEP_NONE) {
            connection.member8137();
            LoginManager.resetReply();
            aN();
        }
    }

    static enterLobby(bl: string, bj: string, bm: string, bh: boolean) {
        if (!aQ()) {
            return;
        }
        g();
        startLogin(a7, client.connectionManager.getLobbyConnection(), bl, bj, bm, bh, false, false, false, ssoKeyIdentifier);
    }

    static enterLobbySocialNetwork(bj: number, bl: string, bh: boolean) {
        if (!aQ()) {
            return;
        }
        if (bj !== ai) {
            ssoKeyIdentifier.high = -1;
            ssoKeyIdentifier.low = 0;
        }
        ai = bj;
        startLogin(
            a7,
            client.connectionManager.getLobbyConnection(),
            '',
            '',
            bl,
            bh,
            false,
            ssoKeyIdentifier.high === -1,
            true,
            ssoKeyIdentifier
        );
    }

    static enterGame(bj: string, bh: boolean) {
        if (!aQ()) {
            return;
        }
        loginHopTime = 0;
        disallowResult = -1;
        disallowTrigger = -1;
        aU = true;
        startGameLogin(false, bj, bh);
    }

    static member10410() {
        aJ = true;
        if (!aQ()) {
            aJ = false;
            return;
        }
        startGameLogin(aJ, '', false);
    }

    static requestLogin(bl: string, bj: string, bm: string, bh: boolean) {
        if (!aQ()) {
            return;
        }
        g();
        client.connectionManager.getWorldConnection().member8137();
        loginHopTime = 0;
        disallowResult = -1;
        disallowTrigger = -1;
        aU = false;
        startLogin(ag, client.connectionManager.getWorldConnection(), bl, bj, bm, bh, false, false, false, ssoKeyIdentifier);
    }

    static requestSocialNetworkLogin(bj: number, bl: string, bh: boolean) {
        if (!aQ()) {
            return;
        }
        client.connectionManager.getWorldConnection().member8137();
        loginHopTime = 0;
        disallowResult = -1;
        disallowTrigger = -1;
        if (bj !== ai) {
            ssoKeyIdentifier.high = -1;
            ssoKeyIdentifier.low = 0;
        }
        ai = bj;
        startLogin(
            ag,
            client.connectionManager.getWorldConnection(),
            '',
            '',
            bl,
            bh,
            false,
            ssoKeyIdentifier.high === -1,
            true,
            ssoKeyIdentifier
        );
    }

    static readonly logout = logout;

    static member10411: ((reply: number) => void) | null;

    static continueLogin() {
        if (step !== STEP_WAITING_SCRIPT_CONTINUE) {
            return;
        }
        step = STEP_WAITING_SEND_CONTINUE;
    }

    static mainLogic() {
        let bv: OutgoingMessage;
        let bm: number;
        let bt: Packet;
        let bD: number;
        let bE: Packet;
        let bq: string;
        let bU: string | undefined;
        let bH: WorldLobbyData | null;

        if (client.getMainState() === ClientState.SWITCHWORLD) {
            aX();
        }
        if (step === STEP_NONE || step === STEP_WAITING_SCRIPT_CONTINUE) {
            return;
        }
        let bT: number;
        if (aC === 0 && step < STEP_WAITING_SECOND_RESPONSE) {
            bT = 10 * GameShell.member3542;
        } else {
            bT = 40 * GameShell.member3542;
        }
        if (socialNetworkLogin && step >= STEP_WAITING_SSO_KEY_RESPONSE) {
            bT = 120 * GameShell.member3542;
        }
        if (al !== ag || (step !== LOGIN_STEP_WAITING_IN_QUEUE && loginReply !== LoginReply.member3164)) {
            h++;
        }
        if (h > bT) {
            connection.member8137();
            if (aC < Z - 1) {
                h = 0;
                aC++;
                step = STEP_INIT;
            } else {
                step = STEP_NONE;
                ao(LoginReply.member3121);
                aN();
                logout(false);
                return;
            }
        }
        if (step === STEP_INIT) {
            if (al === ag) {
                connection.member8150(
                    client.worldSwitcher.member7110().getHost(),
                    client.worldSwitcher.member7110().member8153(),
                    GameShell.getSettings().isSecure()
                );
            } else {
                connection.member8150(
                    client.worldSwitcher.member8151().getHost(),
                    client.worldSwitcher.member8151().member8153(),
                    GameShell.getSettings().isSecure()
                );
            }
            step = STEP_WAITING_CONNECTION_OPENED;
        }
        if (step === STEP_WAITING_CONNECTION_OPENED) {
            if (!connection.isConnected()) {
                return;
            }
            connection.member8154();

            if (socialNetworkLogin) {
                bv = TcpConnectionMessage.createClientMessage(
                    LoginProt.INIT_SOCIAL_NETWORK_CONNECTION.protID,
                    LoginProt.INIT_SOCIAL_NETWORK_CONNECTION.protSize,
                    undefined
                );
                bv.packet.p2(0);
                bm = bv.packet.getPos();
                bv.packet.p4(GameShell.getBuildMajor());
                bv.packet.p4(GameShell.getBuildMinor());
                if (al === ag) {
                    bv.packet.p1(aJ ? 1 : 0);
                }
                bt = startLoginRSAPacket();
                writeTOTP(bt, ai);
                totpTokenKey = ai;
                bt.p1(ai);
                bt.p1(client.clientParameters.LANG.value.id);
                bt.p4(client.clientParameters.AFFILIATE_ID.value);
                for (let bZ = 0; bZ < 5; bZ++) {
                    bt.p4(Math.floor(Math.random() * 99999999));
                }
                bt.p8(ssoRandom);
                bt.p1(client.clientParameters.MODE_GAME.value.id);
                bt.p1(Math.floor(Math.random() * 99999999));
                bt.rsaEncrypt(PublicKeys.LOGIN_RSAE, PublicKeys.LOGIN_RSAM);
                bv.packet.pArrayBuffer(bt.getData(), 0, bt.getPos());
                bD = bv.packet.getPos() - bm;
                bv.packet.setPos(bm - 2);
                bv.packet.p2(bD);
                bv.packet.setPos(bm + bD);
            } else {
                bv = TcpConnectionMessage.createClientMessage(
                    LoginProt.INIT_GAME_CONNECTION.protID,
                    LoginProt.INIT_GAME_CONNECTION.protSize,
                    undefined
                );
            }
            connection.sendClientMessage(bv);
            connection.flush();
            step = STEP_WAITING_FIRST_RESPONSE;
        }
        if (step === STEP_WAITING_FIRST_RESPONSE) {
            if (connection.member8164() < 1) {
                return;
            }
            bE = connection.member8165(1);
            const bJ = bE.g1();
            if (bJ !== 0) {
                step = STEP_NONE;
                ao(bJ);
                connection.member8137();
                aN();
                return;
            }
            if (socialNetworkLogin) {
                step = STEP_WAITING_SOCIAL_NETWORK_TOKEN_LENGTH;
            } else {
                step = SEND_LOGIN_PACKET;
            }
        }
        if (step === STEP_WAITING_SOCIAL_NETWORK_TOKEN_LENGTH) {
            if (connection.member8164() < 2) {
                return;
            }
            bE = connection.member8165(2);
            socialPacketSize = bE.g2();
            step = STEP_WAITING_SOCIAL_NETWORK_TOKEN;
        }
        if (step === STEP_WAITING_SOCIAL_NETWORK_TOKEN) {
            if (connection.member8164() < socialPacketSize) {
                return;
            }
            bE = connection.member8165(socialPacketSize);
            bE.tinyKeyDecrypt(currentEncryptionKey, 0, socialPacketSize);
            bq = bE.gjstr(true);
            JavascriptFunction.invoke(JavascriptFunction.SOCIAL_NETWORK_LOGIN, [bq]);
            step = STEP_WAITING_SSO_KEY_RESPONSE;
        }
        if (step === STEP_WAITING_SSO_KEY_RESPONSE) {
            if (connection.member8164() < 1) {
                return;
            }
            bE = connection.member8165(1);
            if (bE.g1() === 1) {
                step = STEP_WAITING_SSO_KEY;
            }
        }
        if (step === STEP_WAITING_SSO_KEY) {
            if (connection.member8164() < 16) {
                return;
            }
            bE = connection.member8165(16);
            bE.tinyKeyDecrypt(currentEncryptionKey, 0, 16);
            ssoKeyIdentifier = bE.g8();
            ssoKey = bE.g8();
            if (ssoKeyIdentifier.high < 0) {
                step = STEP_NONE;
                ao(LoginReply.member3157);
                aN();
                return;
            }
            step = SEND_LOGIN_PACKET;
        }
        if (step === SEND_LOGIN_PACKET) {
            connection.member8154();
            let message: OutgoingMessage;
            if (al == ag) {
                if (!aL()) {
                    return;
                }
                let prot;
                if (socialNetworkLogin) {
                    prot = LoginProt.SOCIAL_NETWORK_LOGIN;
                } else {
                    prot = LoginProt.GAMELOGIN;
                }
                message = TcpConnectionMessage.createClientMessage(prot.protID, prot.protSize, undefined);
                message.packet.p2(0);
                const startPos = message.packet.getPos();
                let tinyKeyEncryptStart: number;
                if (!socialNetworkLogin) {
                    message.packet.p4(GameShell.getBuildMajor());
                    message.packet.p4(GameShell.getBuildMinor());
                    message.packet.p1(aJ ? 1 : 0);
                    tinyKeyEncryptStart = message.packet.getPos();
                    const rsaPacket = createLoginRSAPacket();
                    message.packet.pArrayBuffer(rsaPacket.getData(), 0, rsaPacket.getPos());
                    tinyKeyEncryptStart = message.packet.getPos();
                    message.packet.p1(ssoKeyIdentifier.high === -1 ? 1 : 0);
                    if (ssoKeyIdentifier.high === -1) {
                        message.packet.pjstr(username);
                    } else {
                        message.packet.p8(ssoKeyIdentifier);
                    }
                } else {
                    tinyKeyEncryptStart = startPos;
                }
                message.packet.p1(client.clientWatch.isFullScreen() ? 3 : 2);
                message.packet.p2(client.rt7Core.getCanvasWidth());
                message.packet.p2(client.rt7Core.getCanvasHeight());
                message.packet.p1(client.getOptions().antialiasing.getValue());
                client.getUID().pushUID(message.packet);
                let siteSettings = client.clientParameters.SITESETTINGS.value;
                if (siteSettings === undefined) {
                    siteSettings = '';
                }
                message.packet.pjstr(siteSettings);
                message.packet.p4(client.clientParameters.AFFILIATE_ID.value);
                const clientOptionsPacket = client.getOptions().encode();
                message.packet.p1(clientOptionsPacket.getPos());
                message.packet.pArrayBuffer(clientOptionsPacket.getData(), 0, clientOptionsPacket.getPos());
                client.clientWatch.setDetailsTransmitted(true);
                const hostPlatformStatsPacket = client.getHostPlatformStats().serialize();
                message.packet.pArrayBuffer(hostPlatformStatsPacket.getData(), 0, hostPlatformStatsPacket.getPos());
                message.packet.p4(DelayedStateChange.getVerifyID());
                message.packet.p8({
                    low: client.clientParameters.USERFLOW_LSB.value,
                    high: client.clientParameters.USERFLOW_MSB.value
                });
                message.packet.p8({
                    low: client.clientParameters.AUTOMATEDTEST_LSB.value,
                    high: client.clientParameters.AUTOMATEDTEST_MSB.value
                });
                bU = client.clientParameters.PARAMETER_25.value;
                if (bU === undefined) {
                    bU = '';
                }
                message.packet.pjstr(bU);
                const bM = client.clientParameters.CREATE_ADDITIONAL_INFO.value;
                message.packet.p1(bM === undefined ? 0 : 1);
                if (bM !== undefined) {
                    message.packet.pjstr(bM);
                }
                message.packet.p1(1);
                message.packet.p1(client.clientParameters.HAVE_CHROME.value ? 1 : 0);
                message.packet.p1(client.getClientType());
                message.packet.p4(client.clientParameters.PARAMETER_37.value);
                message.packet.pjstr(client.clientParameters.JS5REMOTE_SESSION.value);
                const b0 = client.worldSwitcher.member7110();
                bH = client.worldSwitcher.member9981();
                message.packet.p1(bH === null || bH.getWorldID() !== b0.getWorldID() ? 1 : 0);
                const bW = client.worldSwitcher.member8151();
                message.packet.p2(bW === null ? -1 : bW.getWorldID());
                pushJS5CRCs(message.packet);
                message.packet.tinyKeyEncrypt(currentEncryptionKey, tinyKeyEncryptStart, message.packet.getPos());
                const size = message.packet.getPos() - startPos;
                message.packet.setPos(1);
                message.packet.p2(size);
                message.packet.setPos(1 + 2 + size);
            } else {
                if (!aL()) {
                    return;
                }
                let bB;
                if (socialNetworkLogin) {
                    bB = LoginProt.SOCIAL_NETWORK_LOGIN;
                } else {
                    bB = LoginProt.LOBBYLOGIN;
                }
                message = TcpConnectionMessage.createClientMessage(bB.protID, bB.protSize, undefined);
                message.packet.p2(0);
                bm = message.packet.getPos();
                let pos: number;
                if (!socialNetworkLogin) {
                    message.packet.p4(GameShell.getBuildMajor());
                    message.packet.p4(GameShell.getBuildMinor());
                    pos = message.packet.getPos();
                    bt = createLoginRSAPacket();
                    message.packet.pArrayBuffer(bt.getData(), 0, bt.getPos());
                    pos = message.packet.getPos();
                    message.packet.p1(ssoKeyIdentifier.high === -1 ? 1 : 0);
                    if (ssoKeyIdentifier.high === -1) {
                        message.packet.pjstr(username);
                    } else {
                        message.packet.p8(ssoKeyIdentifier);
                    }
                } else {
                    pos = bm;
                }
                message.packet.p1(client.clientParameters.MODE_GAME.value.id);
                message.packet.p1(client.clientParameters.LANG.value.id);
                message.packet.p1(client.clientWatch.isFullScreen() ? 3 : 2);
                message.packet.p2(client.rt7Core.getCanvasWidth());
                message.packet.p2(client.rt7Core.getCanvasHeight());
                message.packet.p1(client.getOptions().antialiasing.getValue());
                client.getUID().pushUID(message.packet);
                let bC = client.clientParameters.SITESETTINGS.value;
                if (bC === undefined) {
                    bC = '';
                }
                message.packet.pjstr(bC);
                const bj = client.getOptions().encode();
                message.packet.p1(bj.getPos());
                message.packet.pArrayBuffer(bj.getData(), 0, bj.getPos());
                client.clientWatch.setDetailsTransmitted(true);
                const bx = client.getHostPlatformStats().serialize();
                message.packet.pArrayBuffer(bx.getData(), 0, bx.getPos());
                message.packet.p4(DelayedStateChange.getVerifyID());
                bU = client.clientParameters.PARAMETER_25.value;
                if (bU === undefined) {
                    bU = '';
                }
                message.packet.pjstr(bU);
                message.packet.p4(client.clientParameters.AFFILIATE_ID.value);
                message.packet.p4(client.clientParameters.PARAMETER_37.value);
                message.packet.pjstr(client.clientParameters.JS5REMOTE_SESSION.value);
                message.packet.p1(client.getClientType());
                pushJS5CRCs(message.packet);
                message.packet.tinyKeyEncrypt(currentEncryptionKey, pos, message.packet.getPos());
                bD = message.packet.getPos() - bm;
                message.packet.setPos(1);
                message.packet.p2(bD);
                message.packet.setPos(1 + 2 + bD);
            }
            connection.sendClientMessage(message);
            connection.flush();
            const clientCipher = new Isaac({
                key: currentEncryptionKey
            });
            for (let i = 0; i < 4; i++) {
                currentEncryptionKey[i] += 50;
            }
            const serverCipher = new Isaac({
                key: currentEncryptionKey
            });
            connection.setCiphers(clientCipher, serverCipher);
            currentEncryptionKey = null;
            step = STEP_WAITING_SECOND_RESPONSE;
        }
        if (step === STEP_WAITING_SECOND_RESPONSE) {
            if (connection.member8164() < 1) {
                return;
            }
            bE = connection.member8165(1);
            x = bE.g1();
            step = STEP_DEAL_WITH_SECOND_RESPONSE;
        }
        if (step === STEP_DEAL_WITH_SECOND_RESPONSE) {
            if (x === LoginReply.member3143) {
                step = STEP_WAITING_HOP_BLOCK_TIME;
            } else if (x === LoginReply.member3123) {
                step = STEP_WAITING_SCRIPT_CONTINUE;
                ao(x);
                return;
            } else if (x === LoginReply.member3174) {
                pendingReply = x;
                step = STEP_LOGIN_STEP_WAITING_URL_LENGTH;
            } else if (x === LoginReply.member3124) {
                if (al === ag) {
                    if (client.getMainState() === ClientState.member7085) {
                        client.setMainState(ClientState.member7086);
                    }
                    step = STEP_250;
                } else {
                    step = STEP_WAITING_LOGIN_CREDENTIALS_LENGTH;
                }
            } else if (x === LoginReply.member3137) {
                connection.member10412 = -2;
                step = STEP_WAITING_PLAYERS_PACKET_RECONNECT;
            } else if (x === LoginReply.member3145 && aC < Z - 1) {
                h = 0;
                aC++;
                step = STEP_INIT;
                connection.member8137();
                return;
            } else if (x === LoginReply.member3164) {
                step = LOGIN_STEP_WAITING_IN_QUEUE;
                ao(x);
                return;
            } else if (al === a7 && x === LoginReply.member3171 && client.getMainState() !== ClientState.GAME) {
                if (F !== LoginReply.member3174) {
                    ao(x);
                }
                return;
            } else if (U && !socialNetworkLogin && ai != -1 && x === LoginReply.member3157) {
                socialNetworkLogin = true;
                h = 0;
                step = STEP_INIT;
                connection.member8137();
                return;
            } else {
                step = STEP_NONE;
                ao(x);
                connection.member8137();
                aN();
                return;
            }
        }
        if (step === STEP_WAITING_SEND_CONTINUE) {
            connection.member8154();
            bv = connection.createGameMessage(LoginProt.GAMELOGIN_CONTINUE);
            connection.sendClientMessage(bv);
            connection.flush();
            step = STEP_WAITING_SECOND_RESPONSE;
            return;
        }
        if (step === STEP_WAITING_HOP_BLOCK_TIME) {
            if (connection.member8164() < 1) {
                return;
            }
            bE = connection.member8165(1);
            const bo = bE.g1();
            loginHopTime = bo * GameShell.member3542;
            step = STEP_NONE;
            ao(LoginReply.member3143);
            connection.member8137();
            aN();
            return;
        }
        if (step === LOGIN_STEP_WAITING_IN_QUEUE) {
            if (connection.member8164() < 2) {
                return;
            }
            bE = connection.member8165(2);
            au = bE.g2();
            step = STEP_WAITING_SECOND_RESPONSE;
            return;
        }
        if (step === LOGIN_STEP_WAITING_TEMP_BANNED) {
            if (connection.member8164() < 4) {
                return;
            }
            bE = connection.member8165(4);
            ar = bE.g4();
            bE.setPos(0);
            step = STEP_NONE;
            ao(LoginReply.TEMPORARILY_BANNED);
            connection.member8137();
            aN();
            return;
        }
        if (step === STEP_WAITING_DISALLOW_RESULT) {
            if (pendingReply === LoginReply.member3151) {
                if (connection.member8164() < 1) {
                    return;
                }
                bE = connection.member8165(1);
                disallowResult = bE.g1();
            } else if (pendingReply === LoginReply.NOT_AGREED_TO_NDA) {
                if (connection.member8164() < 3) {
                    return;
                }
                bE = connection.member8165(3);
                disallowResult = bE.g1();
                disallowTrigger = bE.g2();
            } else {
                throw new Error();
            }
            step = STEP_NONE;
            ao(pendingReply);
            connection.member8137();
            aN();
            if (client.getMainState() === ClientState.LOBBY) {
                client.loginManager.logout(true);
                loginReply = pendingReply;
            }
            return;
        }
        if (step === STEP_LOGIN_STEP_WAITING_URL_LENGTH) {
            if (connection.member8164() < 2) {
                return;
            }
            bE = connection.member8165(2);
            replyMessageSize = bE.g2();
            step = STEP_LOGIN_STEP_WAITING_URL;
            return;
        }
        if (step === STEP_LOGIN_STEP_WAITING_URL) {
            if (connection.member8164() < replyMessageSize) {
                return;
            }
            bE = connection.member8165(replyMessageSize);
            bq = bE.gjstrenc(replyMessageSize);
            try {
                window.openjs(bq);
            } catch (bX) {}
            ao(pendingReply);
            if (al === a7 && client.getMainState() !== ClientState.GAME) {
                step = STEP_WAITING_SECOND_RESPONSE;
            } else {
                step = STEP_NONE;
                connection.member8137();
                aN();
            }
            return;
        }
        if (step === STEP_250) {
            if (connection.member8164() < 2) {
                return;
            }
            bE = connection.member8165(2);
            connection.member10412 = bE.g2();
            step = STEP_260;
        }
        if (step === STEP_260) {
            if (connection.member8164() < connection.member10412) {
                return;
            }
            bE = connection.member8165(connection.member10412);
            varClientPacket = new Packet(connection.member10412);
            bE.gArrayBuffer(varClientPacket.getData(), 0, connection.member10412);
            step = STEP_270;
        }
        if (step === STEP_270) {
            varClientPacket.setPos(0);
            const bV = varClientPacket.g1() === 1;
            const varClientTypeList = client.configProvider.getVarClientTypeList();
            const bN = client.gameStateManager.member9649().getVariables();
            while (varClientPacket.getPos() < varClientPacket.getSize()) {
                const bI = varClientTypeList.decodeValue(varClientPacket);
                if (bI === null) {
                    return;
                }
                const bh = varClientTypeList.list(bI.id);
                bN.setVarValue(bh, bI.value);
            }
            varClientPacket = undefined;
            if (bV) {
                bv = TcpConnectionMessage.createClientMessage(
                    LoginProt.GAMELOGIN_CONTINUE.protID,
                    LoginProt.GAMELOGIN_CONTINUE.protSize,
                    undefined
                );
                connection.sendClientMessage(bv);
                connection.flush();
                step = STEP_WAITING_THIRD_RESPONSE;
            } else {
                step = STEP_250;
                return;
            }
        }
        if (step === STEP_WAITING_THIRD_RESPONSE) {
            if (connection.member8164() < 1) {
                return;
            }
            bE = connection.member8165(1);
            t = bE.g1();
            step = STEP_DEAL_WITH_THIRD_RESPONSE;
        }
        if (step === STEP_DEAL_WITH_THIRD_RESPONSE) {
            if (t === LoginReply.member3151 || t === LoginReply.NOT_AGREED_TO_NDA) {
                pendingReply = t;
                step = STEP_WAITING_DISALLOW_RESULT;
            } else if (t !== LoginReply.member3124) {
                step = STEP_NONE;
                ao(t);
                connection.member8137();
                aN();
                if (client.getMainState() === ClientState.LOBBY) {
                    logout(true);
                    loginReply = t;
                }
                return;
            } else {
                step = STEP_WAITING_LOGIN_CREDENTIALS_LENGTH;
            }
        }
        if (step === STEP_WAITING_LOGIN_CREDENTIALS_LENGTH) {
            if (connection.member8164() < 1) {
                return;
            }
            bE = connection.member8165(1);
            userDetailsSize = bE.g1();
            step = STEP_WAITING_LOGIN_CREDENTIALS;
            return;
        }
        if (step === STEP_WAITING_PLAYERS_PACKET_RECONNECT) {
            if (connection.member10412 === -2) {
                if (connection.member8164() < 2) {
                    return;
                }
                bE = connection.member8165(2);
                bE.setPos(0);
                connection.member10412 = bE.g2();
            }
            if (connection.member8164() < connection.member10412) {
                return;
            }
            bE = connection.member8165(connection.member10412);
            step = STEP_NONE;
            ao(LoginReply.member3137);
            aJ = false;
            client.setMainState(ClientState.GAME);
            client.getUserDetails().member7729(true);
            bE.setPos(0);
            client.playerList.handleAbsolutePlayerPositions(bE, connection.member10412);
            if (bE.getPos() !== connection.member10412) {
                throw new Error();
            }
            client.mainLogicManager.getActiveCamera().rebindLocalPlayer(client);
            return;
        }
        if (step === STEP_WAITING_LOGIN_CREDENTIALS) {
            if (connection.member8164() < userDetailsSize) {
                return;
            }
            bE = connection.member8165(userDetailsSize);
            const userDetails = new UserDetails({
                client
            });
            client.setUserDetails(userDetails);
            const serverDetails = new ServerDetails({
                client
            });
            if (al === ag) {
                aI(bE);
                userDetails.setStaffModLevel(bE.g1());
                userDetails.setPlayerModLevel(bE.g1());
                userDetails.setUnder13$0(bE.g1() === 1);
                userDetails.setQuickChat(bE.g1() === 1);
                userDetails.setSiteMembers(bE.g1() === 1);
                serverDetails.setMapQuickChat(bE.g1() === 1);
                userDetails.setSlotID(bE.g2());
                userDetails.setPlayerMember(bE.g1() === 1);
                userDetails.setDOB(bE.g3s());
                serverDetails.setMapMembers(bE.g1() === 1);
                client.clientParameters.OWNER.value = bE.gjstr();
                userDetails.setServerClockOffset(bE.g6() - Date.now());
            } else {
                aI(bE);
                userDetails.setStaffModLevel(bE.g1());
                userDetails.setPlayerModLevel(bE.g1());
                userDetails.setUnder13$0(bE.g1() === 1);
                userDetails.setDOB(bE.g3s());
                userDetails.setGender(bE.g1s());
                userDetails.setQuickChat(bE.g1() === 1);
                userDetails.setSiteMembers(bE.g1() === 1);
                userDetails.setSubscriptionExpiry(bE.g8());
                userDetails.setServerClockOffset(userDetails.getSubscriptionExpiry() - Date.now() - bE.g5());
                const bO = bE.g1();
                userDetails.setPlayerMember((bO & 1) != 0);
                userDetails.setActiveSubscription((bO & 2) != 0);
                userDetails.setLobbyJCoinsBalance(bE.g4());
                userDetails.setLobbyLoyaltyBalance(bE.g4());
                userDetails.setLobbyRecoveryDay(bE.g2());
                userDetails.setLobbyUnreadMessages(bE.g2());
                userDetails.setLobbyLastLoginDay(bE.g2());
                userDetails.member8093(bE.g4());
                userDetails.setLobbyEmailStatus(bE.g1());
                userDetails.setLobbyCCExpiry(bE.g2());
                userDetails.setLobbyGraceExpiry(bE.g2());
                userDetails.member8063(bE.g1() === 1);
                userDetails.setDisplayName(bE.gjstr(true));
                userDetails.member8099(bE.g1());
                userDetails.member8097(bE.g4());
                let bL = bE.g2();
                if (bL === 65535) {
                    bL = -1;
                }
                const bA = bE.gjstr(true);
                const bP = bE.g2();
                const bY = bE.g2();
                const bG = client.clientParameters.MODEWHERE.value;
                bH = new WorldLobbyData({
                    worldId: bL,
                    host: bA,
                    port: bP,
                    securePort: bY
                });
                client.worldSwitcher.member9980(bH);
                if (bG !== ModeWhere.LOCAL && (bG !== ModeWhere.WTQA || userDetails.getStaffModLevel() < 2)) {
                    if (client.worldSwitcher.member7110().equals(client.worldSwitcher.member7024())) {
                        client.worldSwitcher.autoWorld();
                    }
                }
            }
            client.setServerDetails(serverDetails);
            if ((userDetails.getUnder13() && !userDetails.getSiteMembers()) || userDetails.isPlayerMember()) {
                try {
                    window.zap?.();
                } catch (bX) {}
            } else {
                try {
                    window.unzap?.();
                } catch (bX) {}
            }
            if (client.clientParameters.MODEWHERE.value === ModeWhere.LIVE) {
                JavascriptFunction.invoke(JavascriptFunction.SET_LOGGED_IN_STATE_TRUE);
            }
            client.gameStateManager.getGameCycle();
            client.chatHistory.reset();
            client.friendChatManager.reset();
            client.clanManager.reset();
            client.playerGroupManager.reset();
            client.mainLogicManager.getFollowCamera().setOrientationChanged(true);
            if (al === ag) {
                step = STEP_NONE;
                ao(LoginReply.member3124);
                client.setMainState(ClientState.GAME);
                return;
            } else {
                step = STEP_NONE;
                ao(LoginReply.member3124);
                client.setMainState(ClientState.LOBBY);
                return;
            }
        }
    }

    static getBanDuration() {
        return ar;
    }

    static getLoginHopTime() {
        return loginHopTime;
    }

    static getLoginQueuePosition() {
        return au;
    }

    static member10083() {
        return aU;
    }

    static getEnterLobbyReply() {
        return F;
    }

    static member9592() {
        return aS;
    }

    static member9594() {
        return ay;
    }

    static member9593() {
        return c;
    }
}
let client: typeof Client;
const a7 = 100;
const ag = 200;
let al = -1;
let connection: ServerConnection | null = null;
let U = false;
let currentEncryptionKey: number[] | null = null;
let username = '',
    password = '';
let d = '';
let aj = true;
let totpTokenKey = 0;
let h = 0;
let aC = 0;
let userDetailsSize: number;
let replyMessageSize: number;
let pendingReply: number;

let ar = 0;
let aJ = false;
const Z = 4;
const STEP_NONE = 0;
const STEP_INIT = 10;
const STEP_WAITING_CONNECTION_OPENED = 15;
const STEP_WAITING_FIRST_RESPONSE = 30;
const STEP_WAITING_SOCIAL_NETWORK_TOKEN_LENGTH = 40;
const STEP_WAITING_SOCIAL_NETWORK_TOKEN = 50;
const STEP_WAITING_SSO_KEY_RESPONSE = 60;
const STEP_WAITING_SSO_KEY = 70;
const SEND_LOGIN_PACKET = 80;
const STEP_WAITING_SECOND_RESPONSE = 90;

const STEP_DEAL_WITH_SECOND_RESPONSE = 96;
const STEP_WAITING_SCRIPT_CONTINUE = 100;
const STEP_WAITING_SEND_CONTINUE = 110;
const STEP_WAITING_HOP_BLOCK_TIME = 120;
const STEP_WAITING_THIRD_RESPONSE = 130;

const STEP_DEAL_WITH_THIRD_RESPONSE = 136;
const STEP_WAITING_LOGIN_CREDENTIALS_LENGTH = 140;
const STEP_WAITING_LOGIN_CREDENTIALS = 150;

const STEP_WAITING_DISALLOW_RESULT = 190;
const STEP_WAITING_PLAYERS_PACKET_RECONNECT = 200;
const LOGIN_STEP_WAITING_IN_QUEUE = 210;
const STEP_LOGIN_STEP_WAITING_URL_LENGTH = 220;
const STEP_LOGIN_STEP_WAITING_URL = 230;
const LOGIN_STEP_WAITING_TEMP_BANNED = 240;
const STEP_250 = 250;
const STEP_260 = 260;
const STEP_270 = 270;
let step = STEP_NONE;

let socialNetworkLogin = false;
let ai = -1;
let ssoKeyIdentifier = {
    high: -1,
    low: 0
};
let socialPacketSize: number;
let ssoKey = {
    high: 0,
    low: 0
};
const ssoRandom = {
    high: 0,
    low: Math.floor(Math.random() * 99999999)
};
let loginReply = LoginReply.member3118;

let loginHopTime = 0;
let disallowTrigger = -1;

let disallowResult = -1;

let au = 0;
let aU = false;
let x: number;
let t: number;

let varClientPacket: Packet | undefined;
let F = LoginReply.member3118;
let aS = LoginReply.member3118;

let ay = -1;

let c = -1;

function aQ() {
    if (LoginManager.isLoginInProgress()) {
        return false;
    }
    if (client.accountCreationManager.member8113().id > 0) {
        return false;
    }
    if (client.getMainState() === ClientState.GAME && !aJ) {
        return false;
    }
    return true;
}

function g() {
    ssoKeyIdentifier.high = -1;
    ssoKeyIdentifier.low = 0;
    ssoKey.high = 0;
    ssoKey.low = 0;
    ai = -1;
}

function logout(bh: boolean) {
    LoginManager.resetReply();
    if (bh) {
        client.setMainState(ClientState.LOADING);
        client.connectionManager.getWorldConnection().member8137();
        startLogin(a7, client.connectionManager.getLobbyConnection(), username, password, '', false, false, false, false, ssoKeyIdentifier);
        try {
            window.loggedout?.();
        } catch (bj) {}
    } else {
        client.setMainState(ClientState.LOGINSCREEN);
        try {
            window.loggedout?.();
        } catch (bj) {}
    }
}

function startGameLogin(bj: boolean, bl: string, bh: boolean) {
    if (ai !== -1) {
        startLogin(
            ag,
            client.connectionManager.getWorldConnection(),
            '',
            '',
            bl,
            bh,
            bj,
            ssoKeyIdentifier.high === -1,
            true,
            ssoKeyIdentifier
        );
        return;
    }
    g();
    startLogin(ag, client.connectionManager.getWorldConnection(), username, password, bl, bh, bj, false, false, ssoKeyIdentifier);
}
function startLogin(
    bo: number,
    bt: ServerConnection,
    br: string,
    bx: string,
    bl: string,
    bm: boolean,
    bj: boolean,
    bq: boolean,
    bv: boolean,
    bh: PacketLong
) {
    if (br === undefined || bx === undefined) {
        throw new Error('1292 ');
    }
    al = bo;
    connection = bt;
    username = br;
    password = bx;
    d = bl;
    aj = bm;
    aJ = bj;
    socialNetworkLogin = bq;
    ssoKeyIdentifier = bh;
    if (!bv) {
        ssoKeyIdentifier.high = -1;
        ssoKeyIdentifier.low = 0;
    }
    U = bv;
    if (!U && (username === '' || password === '')) {
        ao(LoginReply.member3125);
        aN();
        return;
    }
    connection.member8137();
    ao(LoginReply.member3119);
    step = STEP_INIT;
    h = 0;
    aC = 0;
}
LoginManager.member10411 = null;
function ao(bh: number) {
    if (al === a7) {
        F = bh;
    } else {
        loginReply = bh;
    }
    if (LoginManager.member10411 !== null && (bh > 0 || bh === LoginReply.member3121)) {
        LoginManager.member10411(bh);
    }
}
function aN() {
    aJ = false;
}

function aX() {
    if (
        LoginManager.getLoginReply() !== LoginReply.member3124 &&
        LoginManager.getLoginReply() !== LoginReply.member3119 &&
        LoginManager.getLoginReply() !== LoginReply.member3137
    ) {
        client.setMainState(ClientState.member7085);
    }
}

function startLoginRSAPacket() {
    const packet = new Packet(518);
    currentEncryptionKey = new Array(4);
    currentEncryptionKey[0] = Math.floor(Math.random() * 99999999);
    currentEncryptionKey[1] = Math.floor(Math.random() * 99999999);
    currentEncryptionKey[2] = Math.floor(Math.random() * 99999999);
    currentEncryptionKey[3] = Math.floor(Math.random() * 99999999);
    packet.p1(10);
    packet.p4(currentEncryptionKey[0]);
    packet.p4(currentEncryptionKey[1]);
    packet.p4(currentEncryptionKey[2]);
    packet.p4(currentEncryptionKey[3]);
    return packet;
}
function createLoginRSAPacket() {
    const packet = startLoginRSAPacket();
    let _totpTokenKey: number;
    if (ai !== -1) {
        _totpTokenKey = ai;
    } else if (ssoKeyIdentifier.high === -1) {
        _totpTokenKey = StringTools.hash32(username);
    } else {
        _totpTokenKey = ssoKeyIdentifier.high;
    }
    totpTokenKey = _totpTokenKey;
    writeTOTP(packet, _totpTokenKey);
    packet.pjstr(password);
    packet.p8(ssoKey);
    packet.p8(ssoRandom);
    packet.rsaEncrypt(PublicKeys.LOGIN_RSAE, PublicKeys.LOGIN_RSAM);
    return packet;
}
function writeTOTP(packet: Packet, totpKey: number) {
    let bo: number;
    const bj = LocalStoragePath.resolve('totp');
    if (d !== undefined && d.length === 6) {
        if (aj) {
            bo = LoginState.member8364;
        } else {
            bo = LoginState.member8366;
        }
    } else if (localStorage[bj + '' + totpKey] !== undefined) {
        bo = LoginState.member8363;
    } else {
        bo = LoginState.member8365;
    }
    packet.p1(bo);
    if (bo === LoginState.member8363) {
        const bm = parseInt(localStorage[bj + '' + totpKey]);
        packet.p4(bm);
    } else if (bo === LoginState.member8364 || bo === LoginState.member8366) {
        packet.p3(parseInt(d));
        packet.setPos(packet.getPos() + 1);
    } else if (bo === LoginState.member8365) {
        packet.setPos(packet.getPos() + 4);
    }
}
function aI(packet: Packet) {
    let bm: number;

    const bh = packet.g1() === 1;
    if (bh) {
        bm = 0;
        const bj = new ArrayBuffer(4);
        packet.gdataenc(bj, 0, 4);
        packet.setPos(packet.getPos() - 4);
        packet.pArrayBuffer(bj, 0, 4);
        packet.setPos(packet.getPos() - 4);
        bm = packet.g4s();
        const bl = LocalStoragePath.resolve('totp');
        localStorage[bl + '' + totpTokenKey] = bm;
    }
}
function aL() {
    let bh = true;
    if (client.js5ResourceProvider.getIndex(Js5Archive.JS5_ANIMS) === null) {
        bh = false;
    }
    if (client.js5ResourceProvider.getIndex(Js5Archive.JS5_BASES) === null) {
        bh = false;
    }
    if (client.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG) === null) {
        bh = false;
    }
    if (client.js5ResourceProvider.getIndex(Js5Archive.JS5_INTERFACES) === null) {
        bh = false;
    }
    if (client.js5ResourceProvider.getIndex(Js5Archive.JS5_MAPS) === null) {
        bh = false;
    }
    if (client.js5ResourceProvider.getIndex(Js5Archive.JS5_MODELS) === null) {
        bh = false;
    }
    if (client.js5ResourceProvider.getIndex(Js5Archive.JS5_SPRITES) === null) {
        bh = false;
    }
    if (client.js5ResourceProvider.getIndex(Js5Archive.JS5_WORLDMAPLABELS) === null) {
        bh = false;
    }
    if (client.js5ResourceProvider.getIndex(Js5Archive.JS5_TEXTURES_DIFFUSE_PNG) === null) {
        bh = false;
    }
    if (client.js5ResourceProvider.getIndex(Js5Archive.JS5_TEXTURES_HDR_PNG) === null) {
        bh = false;
    }
    if (client.js5ResourceProvider.getIndex(Js5Archive.JS5_CLIENTSCRIPTS) === null) {
        bh = false;
    }
    if (client.js5ResourceProvider.getIndex(Js5Archive.JS5_FONTMETRICS) === null) {
        bh = false;
    }
    if (client.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_LOC) === null) {
        bh = false;
    }
    if (client.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_ENUM) === null) {
        bh = false;
    }
    if (client.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_NPC) === null) {
        bh = false;
    }
    if (client.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_OBJ) === null) {
        bh = false;
    }
    if (client.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_SEQ) === null) {
        bh = false;
    }
    if (client.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_SPOT) === null) {
        bh = false;
    }
    if (client.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_STRUCT) === null) {
        bh = false;
    }
    if (client.js5ResourceProvider.getIndex(Js5Archive.JS5_WORLDMAPDATA) === null) {
        bh = false;
    }
    if (client.js5ResourceProvider.getIndex(Js5Archive.JS5_MATERIALS) === null) {
        bh = false;
    }
    if (client.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_PARTICLE) === null) {
        bh = false;
    }
    if (client.js5ResourceProvider.getIndex(Js5Archive.JS5_DEFAULTS) === null) {
        bh = false;
    }
    if (client.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_BILLBOARD) === null) {
        bh = false;
    }
    return bh;
}
function pushJS5CRCs(packet: Packet) {
    const archives = [
        0,
        1,
        2,
        3,
        5,
        7,
        8,
        10,
        12,
        13,
        14,
        16,
        17,
        18,
        19,
        20,
        21,
        22,
        23,
        24,
        25,
        26,
        27,
        28,
        29,
        30,
        31,
        null,
        null,
        35,
        40,
        41,
        null,
        43,
        44,
        null,
        null,
        null,
        null
    ];
    for (let index = 0; index < archives.length; index++) {
        const archive = archives[index];
        packet.p4(archive === null ? 0 : client.js5ResourceProvider.archiveChecksum(archive));
    }
}
