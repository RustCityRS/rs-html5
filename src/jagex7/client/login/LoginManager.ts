// 858 bootstrap.bnb (module 792)
import { LoginReply } from './LoginReply';
import { ClientState } from '../ClientState';
import { GameShell } from '../../framework/baseapp/GameShell';
import { TcpConnectionMessage } from '../../game/runetek5/network/TcpConnectionMessage';
import { LoginProt } from '../../game/runetek5/network/protocol/LoginProt';
import { PublicKeys } from '../../game/runetek5/network/PublicKeys';
import { JavascriptFunction } from '../web/JavascriptFunction';
import { DelayedStateChange } from '../logic/DelayedStateChange';
import { Isaac } from '../../encryption/Isaac';
import { Packet } from '../../bytepacking/Packet';
import { UserDetails } from './UserDetails';
import { ServerDetails } from '../../game/runetek5/network/ServerDetails';
import { WorldLobbyData } from './WorldLobbyData';
import { ModeWhere } from '../../constants/ModeWhere';
import { StringTools } from '../../core/stringtools/StringTools';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { LoginState } from './LoginState';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
// These optional callbacks belong to the original browser launcher.
declare global {
    interface Window {
        loggedout?: () => void;
        zap?: () => void;
        unzap?: () => void;
    }
}

export class LoginManager {
    declare static getLoginReply: typeof getLoginReply;
    declare static getDisallowTriger: typeof getDisallowTriger;
    declare static getDisallowResult: typeof getDisallowResult;
    declare static member9595: typeof ac;
    declare static member9597: typeof Y;
    declare static member9596: typeof W;
    declare static init: typeof init;
    declare static changeMainState: typeof changeMainState;
    declare static isLoginInProgress: typeof isLoginInProgress;
    declare static resetReply: typeof resetReply;
    declare static cancelLogin: typeof S;
    declare static enterLobby: typeof Q;
    declare static enterLobbySocialNetwork: typeof K;
    declare static enterGame: typeof J;
    declare static member10410: typeof H;
    declare static requestLogin: typeof requestLogin;
    declare static requestSocialNetworkLogin: typeof E;
    declare static logout: typeof logout;
    declare static member10411: any;
    declare static continueLogin: typeof z;
    declare static mainLogic: typeof aY;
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
let client;
const a7 = 100;
const ag = 200;
let al = -1;
let connection = null;
let U = false;
let currentEncryptionKey = null;
let username = '',
    password = '';
let d = '';
let aj = true;
let totpTokenKey = 0;
let h = 0;
let aC = 0;
let ab;
let aA;
let a3;
let gameCycle = 0;
var ar = 0;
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
const STEP_92 = 92;
const STEP_94 = 94;
const STEP_DEAL_WITH_SECOND_RESPONSE = 96;
const STEP_WAITING_SCRIPT_CONTINUE = 100;
const STEP_WAITING_SEND_CONTINUE = 110;
const STEP_WAITING_HOP_BLOCK_TIME = 120;
const STEP_WAITING_THIRD_RESPONSE = 130;
const STEP_132 = 132;
const STEP_134 = 134;
const STEP_DEAL_WITH_THIRD_RESPONSE = 136;
const STEP_WAITING_LOGIN_CREDENTIALS_LENGTH = 140;
const STEP_WAITING_LOGIN_CREDENTIALS = 150;
const STEP_160 = 160;
const STEP_170 = 170;
const STEP_180 = 180;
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
const at = 1000;
let socialNetworkLogin = false;
let ai = -1;
let ssoKeyIdentifier = {
    high: -1,
    low: 0
};
let a2;
let ssoKey = {
    high: 0,
    low: 0
};
const ssoRandom = {
    high: 0,
    low: Math.floor(Math.random() * 99999999)
};
let loginReply = LoginReply.member3118;
const getLoginReply = function () {
    return loginReply;
};
LoginManager.getLoginReply = getLoginReply;
var loginHopTime = 0;
let disallowTrigger = -1;
const getDisallowTriger = function () {
    return disallowTrigger;
};
LoginManager.getDisallowTriger = getDisallowTriger;
let disallowResult = -1;
const getDisallowResult = function () {
    return disallowResult;
};
LoginManager.getDisallowResult = getDisallowResult;
var au = 0;
var aU = false;
let x;
let t;
let az;
let L = undefined;
var F = LoginReply.member3118;
var aS = LoginReply.member3118;
const ac = function (bh) {
    aS = bh;
};
LoginManager.member9595 = ac;
var ay = -1;
const Y = function (bh) {
    ay = bh;
};
LoginManager.member9597 = Y;
var c = -1;
const W = function (bh) {
    c = bh;
};
LoginManager.member9596 = W;
const init = function (_client) {
    client = _client;
};
LoginManager.init = init;
const changeMainState = function (bj, bh) {
    if (bh === ClientState.member7085) {
        if (bj === ClientState.GAME) {
            H();
        } else if (bj === ClientState.SWITCHWORLD) {
            ac(getLoginReply());
            W(getDisallowResult());
            Y(getDisallowTriger());
            if (client.worldSwitcher.member9987()) {
                client.worldSwitcher.member9985();
                client.connectionManager.member9992();
                client.setMainState(ClientState.member7086);
                H();
            } else {
                logout(aU);
            }
        } else {
            logout(aU);
        }
    } else if (bh === ClientState.SWITCHWORLD) {
        H();
    }
};
LoginManager.changeMainState = changeMainState;
const isLoginInProgress = function () {
    return step !== STEP_NONE;
};
LoginManager.isLoginInProgress = isLoginInProgress;
const aQ = function () {
    if (isLoginInProgress()) {
        return false;
    }
    if (client.accountCreationManager.member8113().id > 0) {
        return false;
    }
    if (client.getMainState() === ClientState.GAME && !aJ) {
        return false;
    }
    return true;
};
const resetReply = function () {
    step = STEP_NONE;
    loginReply = LoginReply.member3118;
    F = LoginReply.member3118;
};
LoginManager.resetReply = resetReply;
const g = function () {
    ssoKeyIdentifier.high = -1;
    ssoKeyIdentifier.low = 0;
    ssoKey.high = 0;
    ssoKey.low = 0;
    ai = -1;
};
const S = function () {
    if (step !== STEP_NONE) {
        connection.member8137();
        resetReply();
        aN();
    }
};
LoginManager.cancelLogin = S;
const Q = function (bl, bj, bm, bh) {
    if (!aQ()) {
        return;
    }
    g();
    a0(a7, client.connectionManager.getLobbyConnection(), bl, bj, bm, bh, false, false, false, ssoKeyIdentifier);
};
LoginManager.enterLobby = Q;
const K = function (bj, bl, bh) {
    if (!aQ()) {
        return;
    }
    if (bj !== ai) {
        ssoKeyIdentifier.high = -1;
        ssoKeyIdentifier.low = 0;
    }
    ai = bj;
    a0(a7, client.connectionManager.getLobbyConnection(), '', '', bl, bh, false, ssoKeyIdentifier.high === -1, true, ssoKeyIdentifier);
};
LoginManager.enterLobbySocialNetwork = K;
const J = function (bj, bh) {
    if (!aQ()) {
        return;
    }
    loginHopTime = 0;
    disallowResult = -1;
    disallowTrigger = -1;
    aU = true;
    am(false, bj, bh);
};
LoginManager.enterGame = J;
var H = function () {
    aJ = true;
    if (!aQ()) {
        aJ = false;
        return;
    }
    am(aJ, '', false);
};
LoginManager.member10410 = H;
const requestLogin = function (bl, bj, bm, bh) {
    if (!aQ()) {
        return;
    }
    g();
    client.connectionManager.getWorldConnection().member8137();
    loginHopTime = 0;
    disallowResult = -1;
    disallowTrigger = -1;
    aU = false;
    a0(ag, client.connectionManager.getWorldConnection(), bl, bj, bm, bh, false, false, false, ssoKeyIdentifier);
};
LoginManager.requestLogin = requestLogin;
const E = function (bj, bl, bh) {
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
    a0(ag, client.connectionManager.getWorldConnection(), '', '', bl, bh, false, ssoKeyIdentifier.high === -1, true, ssoKeyIdentifier);
};
LoginManager.requestSocialNetworkLogin = E;
var logout = function (bh) {
    resetReply();
    if (bh) {
        client.setMainState(ClientState.LOADING);
        client.connectionManager.getWorldConnection().member8137();
        a0(a7, client.connectionManager.getLobbyConnection(), username, password, '', false, false, false, false, ssoKeyIdentifier);
        try {
            window.loggedout?.();
        } catch (bj) {}
    } else {
        client.setMainState(ClientState.LOGINSCREEN);
        try {
            window.loggedout?.();
        } catch (bj) {}
    }
};
LoginManager.logout = logout;
var am = function (bj, bl, bh) {
    if (ai !== -1) {
        a0(ag, client.connectionManager.getWorldConnection(), '', '', bl, bh, bj, ssoKeyIdentifier.high === -1, true, ssoKeyIdentifier);
        return;
    }
    g();
    a0(ag, client.connectionManager.getWorldConnection(), username, password, bl, bh, bj, false, false, ssoKeyIdentifier);
};
var a0 = function (bo, bt, br, bx, bl, bm, bj, bq, bv, bh) {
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
};
LoginManager.member10411 = null;
var ao = function (bh) {
    if (al === a7) {
        F = bh;
    } else {
        loginReply = bh;
    }
    if (LoginManager.member10411 !== null && (bh > 0 || bh === LoginReply.member3121)) {
        LoginManager.member10411(bh);
    }
};
var aN = function () {
    aJ = false;
};
const z = function () {
    if (step !== STEP_WAITING_SCRIPT_CONTINUE) {
        return;
    }
    step = STEP_WAITING_SEND_CONTINUE;
};
LoginManager.continueLogin = z;
const aX = function () {
    if (
        getLoginReply() !== LoginReply.member3124 &&
        getLoginReply() !== LoginReply.member3119 &&
        getLoginReply() !== LoginReply.member3137
    ) {
        client.setMainState(ClientState.member7085);
    }
};
const aY = function () {
    if (client.getMainState() === ClientState.SWITCHWORLD) {
        aX();
    }
    if (step === STEP_NONE || step === STEP_WAITING_SCRIPT_CONTINUE) {
        return;
    }
    let bT;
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
                client.worldSwitcher.member7110().member8152(),
                client.worldSwitcher.member7110().member8153(),
                GameShell.getSettings().isSecure()
            );
        } else {
            connection.member8150(
                client.worldSwitcher.member8151().member8152(),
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
        var bv;
        if (socialNetworkLogin) {
            bv = TcpConnectionMessage.createClientMessage(
                LoginProt.INIT_SOCIAL_NETWORK_CONNECTION.protID,
                LoginProt.INIT_SOCIAL_NETWORK_CONNECTION.protSize,
                undefined
            );
            bv.packet.p2(0);
            var bm = bv.packet.getPos();
            bv.packet.p4(GameShell.getBuildMajor());
            bv.packet.p4(GameShell.getBuildMinor());
            if (al === ag) {
                bv.packet.p1(aJ ? 1 : 0);
            }
            var bt = startLoginRSAPacket();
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
            var bD = bv.packet.getPos() - bm;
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
        var bE = connection.member8165(1);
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
        var bE = connection.member8165(2);
        a2 = bE.g2();
        step = STEP_WAITING_SOCIAL_NETWORK_TOKEN;
    }
    if (step === STEP_WAITING_SOCIAL_NETWORK_TOKEN) {
        if (connection.member8164() < a2) {
            return;
        }
        var bE = connection.member8165(a2);
        bE.tinyKeyDecrypt(currentEncryptionKey, 0, a2);
        var bq = bE.gjstr(true);
        JavascriptFunction.member9501(JavascriptFunction.SOCIAL_NETWORK_LOGIN, [bq]);
        step = STEP_WAITING_SSO_KEY_RESPONSE;
    }
    if (step === STEP_WAITING_SSO_KEY_RESPONSE) {
        if (connection.member8164() < 1) {
            return;
        }
        var bE = connection.member8165(1);
        if (bE.g1() === 1) {
            step = STEP_WAITING_SSO_KEY;
        }
    }
    if (step === STEP_WAITING_SSO_KEY) {
        if (connection.member8164() < 16) {
            return;
        }
        var bE = connection.member8165(16);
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
        var message;
        if (al == ag) {
            if (!aL()) {
                return;
            }
            var prot;
            if (socialNetworkLogin) {
                prot = LoginProt.SOCIAL_NETWORK_LOGIN;
            } else {
                prot = LoginProt.GAMELOGIN;
            }
            message = TcpConnectionMessage.createClientMessage(prot.protID, prot.protSize, undefined);
            message.packet.p2(0);
            const startPos = message.packet.getPos();
            var tinyKeyEncryptStart;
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
            var bU = client.clientParameters.PARAMETER_25.value;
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
            var bH: any = client.worldSwitcher.member9981();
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
            var bB;
            if (socialNetworkLogin) {
                bB = LoginProt.SOCIAL_NETWORK_LOGIN;
            } else {
                bB = LoginProt.LOBBYLOGIN;
            }
            message = TcpConnectionMessage.createClientMessage(bB.protID, bB.protSize, undefined);
            message.packet.p2(0);
            var bm = message.packet.getPos();
            var pos;
            if (!socialNetworkLogin) {
                message.packet.p4(GameShell.getBuildMajor());
                message.packet.p4(GameShell.getBuildMinor());
                pos = message.packet.getPos();
                var bt = createLoginRSAPacket();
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
            var bU = client.clientParameters.PARAMETER_25.value;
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
            var bD = message.packet.getPos() - bm;
            message.packet.setPos(1);
            message.packet.p2(bD);
            message.packet.setPos(1 + 2 + bD);
        }
        connection.sendClientMessage(message);
        connection.flush();
        const clientCipher = Isaac({
            key: currentEncryptionKey
        });
        for (let i = 0; i < 4; i++) {
            currentEncryptionKey[i] += 50;
        }
        const serverCipher = Isaac({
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
        var bE = connection.member8165(1);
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
            a3 = x;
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
        var bv = connection.createGameMessage(LoginProt.GAMELOGIN_CONTINUE);
        connection.sendClientMessage(bv);
        connection.flush();
        step = STEP_WAITING_SECOND_RESPONSE;
        return;
    }
    if (step === STEP_WAITING_HOP_BLOCK_TIME) {
        if (connection.member8164() < 1) {
            return;
        }
        var bE = connection.member8165(1);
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
        var bE = connection.member8165(2);
        au = bE.g2();
        step = STEP_WAITING_SECOND_RESPONSE;
        return;
    }
    if (step === LOGIN_STEP_WAITING_TEMP_BANNED) {
        if (connection.member8164() < 4) {
            return;
        }
        var bE = connection.member8165(4);
        ar = bE.g4();
        bE.setPos(0);
        step = STEP_NONE;
        ao(LoginReply.TEMPORARILY_BANNED);
        connection.member8137();
        aN();
        return;
    }
    if (step === STEP_WAITING_DISALLOW_RESULT) {
        if (a3 === LoginReply.member3151) {
            if (connection.member8164() < 1) {
                return;
            }
            var bE = connection.member8165(1);
            disallowResult = bE.g1();
        } else if (a3 === LoginReply.NOT_AGREED_TO_NDA) {
            if (connection.member8164() < 3) {
                return;
            }
            var bE = connection.member8165(3);
            disallowResult = bE.g1();
            disallowTrigger = bE.g2();
        } else {
            throw new Error();
        }
        step = STEP_NONE;
        ao(a3);
        connection.member8137();
        aN();
        if (client.getMainState() === ClientState.LOBBY) {
            client.loginManager.logout(true);
            loginReply = a3;
        }
        return;
    }
    if (step === STEP_LOGIN_STEP_WAITING_URL_LENGTH) {
        if (connection.member8164() < 2) {
            return;
        }
        var bE = connection.member8165(2);
        aA = bE.g2();
        step = STEP_LOGIN_STEP_WAITING_URL;
        return;
    }
    if (step === STEP_LOGIN_STEP_WAITING_URL) {
        if (connection.member8164() < aA) {
            return;
        }
        var bE = connection.member8165(aA);
        var bq = bE.gjstrenc(aA);
        try {
            window.openjs(bq);
        } catch (bX) {}
        ao(a3);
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
        var bE = connection.member8165(2);
        connection.member10412 = bE.g2();
        step = STEP_260;
    }
    if (step === STEP_260) {
        if (connection.member8164() < connection.member10412) {
            return;
        }
        var bE = connection.member8165(connection.member10412);
        L = new Packet(connection.member10412);
        bE.gArrayBuffer(L.getData(), 0, connection.member10412);
        step = STEP_270;
    }
    if (step === STEP_270) {
        L.setPos(0);
        const bV = L.g1() === 1;
        const varClientTypeList = client.configProvider.getVarClientTypeList();
        const bN = client.gameStateManager.member9649().member10302();
        while (L.getPos() < L.getSize()) {
            const bI = varClientTypeList.member3000(L);
            if (bI === null) {
                return;
            }
            const bh = varClientTypeList.list(bI.id);
            bN.setVarValue(bh, bI.value);
        }
        L = undefined;
        if (bV) {
            var bv = TcpConnectionMessage.createClientMessage(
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
        var bE = connection.member8165(1);
        t = bE.g1();
        step = STEP_DEAL_WITH_THIRD_RESPONSE;
    }
    if (step === STEP_DEAL_WITH_THIRD_RESPONSE) {
        if (t === LoginReply.member3151 || t === LoginReply.NOT_AGREED_TO_NDA) {
            a3 = t;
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
        var bE = connection.member8165(1);
        ab = bE.g1();
        step = STEP_WAITING_LOGIN_CREDENTIALS;
        return;
    }
    if (step === STEP_WAITING_PLAYERS_PACKET_RECONNECT) {
        var bE;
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
        client.mainLogicManager.member8954().member8937(client);
        return;
    }
    if (step === STEP_WAITING_LOGIN_CREDENTIALS) {
        if (connection.member8164() < ab) {
            return;
        }
        var bE = connection.member8165(ab);
        const userDetails = UserDetails({
            client
        });
        client.setUserDetails(userDetails);
        const serverDetails = ServerDetails({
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
            userDetails.member8103(bE.g6() - Date.now());
        } else {
            aI(bE);
            userDetails.setStaffModLevel(bE.g1());
            userDetails.setPlayerModLevel(bE.g1());
            userDetails.setUnder13$0(bE.g1() === 1);
            userDetails.setDOB(bE.g3s());
            userDetails.setGender(bE.g1s());
            userDetails.setQuickChat(bE.g1() === 1);
            userDetails.setSiteMembers(bE.g1() === 1);
            const bK = bE.g8();
            userDetails.setSubscriptionExpiry(bK);
            userDetails.member8103(bK - Date.now() - bE.g5());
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
            userDetails.member2984(bE.gjstr(true));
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
            var bH: any = WorldLobbyData({
                worldId: bL,
                host: bA,
                port: bP,
                securePort: bY
            });
            client.worldSwitcher.member9980(bH);
            if (bG !== ModeWhere.LOCAL && (bG !== ModeWhere.WTQA || userDetails.member7909() < 2)) {
                if (client.worldSwitcher.member7110().equals(client.worldSwitcher.member7024())) {
                    client.worldSwitcher.autoWorld();
                }
            }
        }
        client.setServerDetails(serverDetails);
        if ((userDetails.member8058() && !userDetails.member8066()) || userDetails.isPlayerMember()) {
            try {
                window.zap?.();
            } catch (bX) {}
        } else {
            try {
                window.unzap?.();
            } catch (bX) {}
        }
        if (client.clientParameters.MODEWHERE.value === ModeWhere.LIVE) {
            JavascriptFunction.member9501(JavascriptFunction.SET_LOGGED_IN_STATE_TRUE);
        }
        connection.setTimeout(0);
        gameCycle = client.gameStateManager.getGameCycle();
        client.chatHistory.reset();
        client.friendChatManager.reset();
        client.clanManager.reset();
        client.playerGroupManager.reset();
        client.mainLogicManager.member8953().member8934(true);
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
};
LoginManager.mainLogic = aY;
var startLoginRSAPacket = function () {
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
};
var createLoginRSAPacket = function () {
    const packet = startLoginRSAPacket();
    let _totpTokenKey;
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
};
var writeTOTP = function (packet, totpKey) {
    let bo;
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
    switch (bo) {
        case LoginState.member8363:
            var bm = parseInt(localStorage[bj + '' + totpKey]);
            packet.p4(bm);
            break;
        case LoginState.member8364:
        case LoginState.member8366:
            packet.p3(parseInt(d));
            packet.setPos(packet.getPos() + 1);
            break;
        case LoginState.member8365:
            packet.setPos(packet.getPos() + 4);
            break;
    }
};
var aI = function (packet) {
    const bh = packet.g1() === 1;
    if (bh) {
        var bm: any = 0;
        const bj = new ArrayBuffer(4);
        packet.gdataenc(bj, 0, 4);
        packet.setPos(packet.getPos() - 4);
        packet.pArrayBuffer(bj, 0, 4);
        packet.setPos(packet.getPos() - 4);
        var bm: any = packet.g4s();
        const bl = LocalStoragePath.resolve('totp');
        localStorage[bl + '' + totpTokenKey] = bm;
    }
};
var aL = function () {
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
};
var pushJS5CRCs = function (packet) {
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
};
