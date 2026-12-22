// 858 bootstrap.bqa (module 490)
import { ClientState } from '../ClientState';
import { CreateSuggestNameStatus } from './CreateSuggestNameStatus';
import { CreateConnectReply } from './CreateConnectReply';
import { CreateAccountReply } from './CreateAccountReply';
import { CreateEmailValidateReply } from './CreateEmailValidateReply';
import { Packet } from '../../bytepacking/Packet';
import { PublicKeys } from '../../game/runetek5/network/PublicKeys';
import { CreateNameValidateReply } from './CreateNameValidateReply';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { GameShell } from '../../framework/baseapp/GameShell';
import { UserDetails } from './UserDetails';
import { TcpConnectionMessage } from '../../game/runetek5/network/TcpConnectionMessage';
import { LoginProt } from '../../game/runetek5/network/protocol/LoginProt';
import { UID } from '../logic/player/UID';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { Isaac } from '../../encryption/Isaac';
export class AccountCreationManager {
    declare static init: typeof init;
    declare static changeMainState: typeof changeMainState;
    declare static requestConnect: typeof requestConnect;
    declare static member8121: typeof z;
    declare static isConnected: typeof isConnected;
    declare static setCheckNameReply: typeof setCheckNameReply;
    declare static getCheckNameReply: typeof getCheckNameReply;
    declare static setSuggestNameError: typeof setSuggestNameError;
    declare static setSuggestNameReply: typeof setSuggestNameReply;
    declare static getSuggestNameStatus: typeof getSuggestNameStatus;
    declare static getSuggestNameReply: typeof getSuggestNameReply;
    declare static getConnectReply: typeof getConnectReply;
    declare static getCreateAccountReply: typeof getCreateAccountReply;
    declare static getCheckEmailReply: typeof getCheckEmailReply;
    declare static setCreateAccountReply: typeof setCreateAccountReply;
    declare static setCheckEmailReply: typeof setCheckEmailReply;
    declare static member8134: typeof q;
    declare static member8140: typeof n;
    declare static member8141: typeof m;
    declare static checkEmail: typeof checkEmail;
    declare static checkName: typeof checkName;
    declare static suggestNames: typeof suggestNames;
    declare static createAccount: typeof createAccount;
    declare static logProgress: typeof logProgress;
    declare static mainLogic: typeof mainLogic;
    static member8113() {
        return V;
    }
    static isUnder13() {
        return under13;
    }
    static setUnder13$1(_under13) {
        under13 = _under13;
    }
}
let client;
const a = 3;
const G = true;
const P = new Uint32Array(4);
let h = 0;
let s = 0;
interface AccountCreationStage {
    readonly id: number;
    execute?(): void;
}
const r: AccountCreationStage = {
    id: 0
};
const T: AccountCreationStage = {
    id: 10
};
const H: AccountCreationStage = {
    id: 15
};
const L: AccountCreationStage = {
    id: 20
};
const d: AccountCreationStage = {
    id: 30
};
var V = r;
let connectReply;
let createAccountReply;
let checkEmailReply;
let checkNameReply;
let suggestNameStatus;
let suggestNameReply;
var under13 = false;
const init = function (_client) {
    client = _client;
};
AccountCreationManager.init = init;
const changeMainState = function (aa, Z) {
    if (Z === ClientState.ACCOUNT_CREATION) {
        m();
    }
};
AccountCreationManager.changeMainState = changeMainState;
const requestConnect = function () {
    if (client.getMainState() !== ClientState.LOGINSCREEN) {
        return;
    }
    if (client.loginManager.isLoginInProgress() || z()) {
        return;
    }
    client.setMainState(ClientState.ACCOUNT_CREATION);
};
AccountCreationManager.requestConnect = requestConnect;
var z = function () {
    return V.id > r.id && V.id < d.id;
};
AccountCreationManager.member8121 = z;
const isConnected = function () {
    return V === d;
};
AccountCreationManager.isConnected = isConnected;
const setCheckNameReply = function (_checkNameReply) {
    checkNameReply = _checkNameReply;
};
AccountCreationManager.setCheckNameReply = setCheckNameReply;
const getCheckNameReply = function (Z) {
    return checkNameReply;
};
AccountCreationManager.getCheckNameReply = getCheckNameReply;
const setSuggestNameError = function (_suggestNameError) {
    suggestNameStatus = _suggestNameError;
    suggestNameReply = undefined;
};
AccountCreationManager.setSuggestNameError = setSuggestNameError;
const setSuggestNameReply = function (_suggestNameReply) {
    suggestNameStatus = CreateSuggestNameStatus.OK;
    suggestNameReply = _suggestNameReply;
};
AccountCreationManager.setSuggestNameReply = setSuggestNameReply;
const getSuggestNameStatus = function () {
    if (suggestNameStatus === undefined) {
        return CreateSuggestNameStatus.NONE;
    }
    return suggestNameStatus;
};
AccountCreationManager.getSuggestNameStatus = getSuggestNameStatus;
const getSuggestNameReply = function () {
    return suggestNameReply;
};
AccountCreationManager.getSuggestNameReply = getSuggestNameReply;
const getConnectReply = function () {
    if (connectReply === undefined) {
        return CreateConnectReply.NONE;
    }
    return connectReply;
};
AccountCreationManager.getConnectReply = getConnectReply;
const getCreateAccountReply = function () {
    if (createAccountReply === undefined) {
        return CreateAccountReply.NONE;
    }
    return createAccountReply;
};
AccountCreationManager.getCreateAccountReply = getCreateAccountReply;
const getCheckEmailReply = function () {
    if (checkEmailReply === undefined) {
        return CreateEmailValidateReply.NONE;
    }
    return checkEmailReply;
};
AccountCreationManager.getCheckEmailReply = getCheckEmailReply;
const setCreateAccountReply = function (_createAccountReply) {
    createAccountReply = _createAccountReply;
};
AccountCreationManager.setCreateAccountReply = setCreateAccountReply;
const setCheckEmailReply = function (_checkEmailReply) {
    checkEmailReply = _checkEmailReply;
};
AccountCreationManager.setCheckEmailReply = setCheckEmailReply;
const U = 99999999;
const q = function (aa) {
    const packet = new Packet(518);
    for (var Z = 0; Z < 4; Z++) {
        P[Z] = Math.floor(Math.random() * U);
    }
    packet.p1(10);
    for (var Z = 0; Z < 4; Z++) {
        packet.p4(P[Z]);
    }
    for (var Z = 0; Z < 10; Z++) {
        packet.p4(Math.floor(Math.random() * U));
    }
    packet.p2(Math.floor(Math.random() * U));
    packet.rsaEncrypt(PublicKeys.LOGIN_RSAE, PublicKeys.LOGIN_RSAM);
    aa.packet.pArrayBuffer(packet.getData(), 0, packet.getPos());
    return P;
};
AccountCreationManager.member8134 = q;
const O = function () {
    client.connectionManager.getLobbyConnection().member8137();
    if (s < a) {
        h = 0;
        s++;
        V = T;
    } else {
        V = r;
        connectReply = CreateConnectReply.TIMEOUT$1;
    }
};
const n = function () {
    const aa = client.clientParameters.COOKIE_HOST.value;
    const Z = Math.floor(Date.now() / 86400000) - 11745;
    document.cookie = 'usrdob=' + Z + '; version=1; path=/; domain=' + aa;
};
AccountCreationManager.member8140 = n;
var m = function () {
    V = T;
    connectReply = CreateConnectReply.INPROGRESS;
    createAccountReply = CreateAccountReply.NONE;
    checkEmailReply = CreateEmailValidateReply.NONE;
    suggestNameStatus = CreateSuggestNameStatus.NONE;
    checkNameReply = CreateNameValidateReply.NONE;
};
AccountCreationManager.member8141 = m;
const checkEmail = function (email) {
    if (client.getMainState() !== ClientState.ACCOUNT_CREATION || !isConnected()) {
        return;
    }
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.CREATE_CHECK_EMAIL);
    const packet = message.packet;
    packet.p2(0);
    const start = packet.getPos();
    packet.pjstr(email);
    packet.pos += 7;
    packet.tinyKeyEncrypt(P, start, packet.getPos());
    packet.psize2(packet.getPos() - start);
    connection.sendClientMessage(message);
    checkEmailReply = CreateEmailValidateReply.INPROGRESS;
};
AccountCreationManager.checkEmail = checkEmail;
const checkName = function (name) {
    if (client.getMainState() !== ClientState.ACCOUNT_CREATION || !isConnected()) {
        return;
    }
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.CREATE_CHECK_NAME);
    const packet = message.packet;
    packet.p1(0);
    const start = packet.getPos();
    packet.pjstr(name);
    packet.pos += 7;
    packet.tinyKeyEncrypt(P, start, packet.getPos());
    packet.psize1(packet.getPos() - start);
    connection.sendClientMessage(message);
    checkNameReply = CreateNameValidateReply.INPROGRESS;
};
AccountCreationManager.checkName = checkName;
const suggestNames = function () {
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.CREATE_SUGGEST_NAMES);
    connection.sendClientMessage(message);
    suggestNameStatus = CreateSuggestNameStatus.INPROGRESS;
    suggestNameReply = undefined;
};
AccountCreationManager.suggestNames = suggestNames;
const createAccount = function (ac, ag, ad, af, ah) {
    if (client.getMainState() !== ClientState.ACCOUNT_CREATION || !isConnected()) {
        return;
    }
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.CREATE_ACCOUNT);
    const packet = message.packet;
    packet.p2(0);
    const pos = packet.getPos();
    packet.pjstr(ac);
    packet.pjstr(ag);
    packet.p1(ad);
    packet.p1(af ? 1 : 0);
    packet.pjstr(ah);
    packet.pos += 7;
    packet.tinyKeyEncrypt(P, pos, packet.getPos());
    packet.psize2(packet.getPos() - pos);
    connection.sendClientMessage(message);
    if (ad < 13) {
        under13 = true;
        n();
    }
    createAccountReply = CreateAccountReply.INPROGRESS;
};
AccountCreationManager.createAccount = createAccount;
const logProgress = function (step) {
    if (client.getMainState() !== ClientState.ACCOUNT_CREATION || !isConnected()) {
        return;
    }
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.CREATE_LOG_PROGRESS);
    message.packet.p1(step);
    connection.sendClientMessage(message);
};
AccountCreationManager.logProgress = logProgress;
const mainLogic = function () {
    if (V === r) {
        return;
    }
    if (V === d) {
        if (!client.connectionManager.getLobbyConnection().isConnected()) {
            V = r;
        }
        return;
    }
    const Z = 40 * 50;
    h++;
    if (h > Z) {
        O();
    }
    V.execute();
};
AccountCreationManager.mainLogic = mainLogic;
T.execute = function () {
    client.connectionManager
        .getLobbyConnection()
        .member8150(
            client.worldSwitcher.member8151().member8152(),
            client.worldSwitcher.member8151().member8153(),
            GameShell.getSettings().isSecure()
        );
    client.connectionManager.getLobbyConnection().member8154();
    V = H;
};
H.execute = function () {
    const lobbyConnection = client.connectionManager.getLobbyConnection();
    if (!lobbyConnection.isConnected()) {
        return;
    }
    const ac = UserDetails({
        client
    });
    ac.member8089();
    lobbyConnection.member8154();
    const message = TcpConnectionMessage.createClientMessage(
        LoginProt.CREATE_ACCOUNT_CONNECT.protID,
        LoginProt.CREATE_ACCOUNT_CONNECT.protSize,
        undefined
    );
    message.packet.p2(0);
    const pos = message.packet.getPos();
    message.packet.p2(Number(client.getBuildMajor()));
    message.packet.p2(Number(client.getBuildMinor()));
    q(message);
    const ag = message.packet.getPos();
    let ak = client.clientParameters.JS5REMOTE_SESSION.value;
    if (ak === undefined) {
        ak = '';
    }
    message.packet.pjstr(ak);
    message.packet.p2(client.clientParameters.AFFILIATE_ID.value);
    let ai = client.clientParameters.USERFLOW_LSB.value;
    let ab = client.clientParameters.USERFLOW_MSB.value;
    if (ai === undefined) {
        ai = 0;
    }
    if (ab === undefined) {
        ab = 0;
    }
    message.packet.p8({
        low: ai,
        high: ab
    });
    let ah = client.clientParameters.PARAMETER_25.value;
    if (ah === undefined) {
        ah = '';
    }
    message.packet.pjstr(ah);
    message.packet.p1(client.clientParameters.LANG.value.id);
    message.packet.p1(client.clientParameters.MODE_GAME.value.id);
    const ad = UID(LocalStoragePath.resolve('player'));
    ad.initUID();
    ad.pushUID(message.packet);
    const aa = client.clientParameters.CREATE_ADDITIONAL_INFO.value !== undefined;
    message.packet.p1(aa ? 1 : 0);
    if (aa) {
        message.packet.pjstr(client.clientParameters.CREATE_ADDITIONAL_INFO.value);
    }
    const aj = client.getHostPlatformStats().serialize();
    message.packet.pArrayBuffer(aj.getData(), 0, aj.getPos());
    message.packet.pos += 7;
    message.packet.tinyKeyEncrypt(P, ag, message.packet.getPos());
    message.packet.psize2(message.packet.getPos() - pos);
    lobbyConnection.sendClientMessage(message);
    lobbyConnection.flush();
    client.setUserDetails(ac);
    V = L;
};
L.execute = function () {
    const lobbyConnection = client.connectionManager.getLobbyConnection();
    if (!lobbyConnection.isConnected()) {
        O();
        return;
    }
    if (lobbyConnection.member8164() < 1) {
        return;
    }
    const packet = lobbyConnection.member8165(1);
    connectReply = packet.g1();
    if (connectReply === CreateConnectReply.OK) {
        const Z = Isaac({
            key: P
        });
        const ab = new Uint32Array(4);
        for (let ae = 0; ae < 4; ae++) {
            ab[ae] = P[ae] + 50;
        }
        const aa = Isaac({
            key: ab
        });
        lobbyConnection.setCiphers(Z, aa);
        V = d;
        lobbyConnection.member8154();
        lobbyConnection.flush();
        lobbyConnection.member8167().setPos(0);
    } else {
        console.log(connectReply);
        lobbyConnection.member8137();
        V = r;
    }
};
