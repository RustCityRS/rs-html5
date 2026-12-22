// 858 bootstrap.eh (module 767)
import { BrowserRuntime } from '../core/platform/BrowserRuntime';
import { CoordFine } from '../game/shared/movement/CoordFine';
import { VarContainerSparse } from '../game/runetek5/config/vartype/VarContainerSparse';
import { PlayerStat } from '../game/runetek5/player/PlayerStat';
import { ClientState } from './ClientState';
import { ClientVarDomain } from './logic/var/ClientVarDomain';
import { BrowserCallbacks } from './web/BrowserCallbacks';
import { GameShell } from '../framework/baseapp/GameShell';
import { SoundSystem } from '../game/runetek5/audio/SoundSystem';
import { Mouse } from '../game/shared/framework/input/Mouse';
import { ShaderManager } from '../graphics/runetek7/materials/shaders/ShaderManager';
import { DeferredActionQueue } from './logic/DeferredActionQueue';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { DefaultsGroup } from '../game/runetek5/config/defaults/DefaultsGroup';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { SkillDefaults } from '../game/runetek5/config/defaults/SkillDefaults';
import { GraphicsDefaults } from '../game/runetek5/config/defaults/GraphicsDefaults';
import { MiniMenuDefaults } from '../game/runetek5/config/defaults/MiniMenuDefaults';
import { WearposDefaults } from '../game/runetek5/config/defaults/WearposDefaults';
import { AudioDefaults } from '../game/runetek5/config/defaults/AudioDefaults';
import { MapDefaults } from '../game/runetek5/config/defaults/MapDefaults';
import { PlayerStats } from '../game/runetek5/player/PlayerStats';
import { VarDomainType } from '../game/runetek5/config/vartype/constants/VarDomainType';
import { DrawDistanceOption } from '../game/runetek5/clientoptions/options/DrawDistanceOption';
import { LODLevel } from '../game/runetek5/lod/LODLevel';
import { LODConstants } from '../game/runetek5/lod/LODConstants';
import { quat4 } from '../glMatrix/quat4';
import { Keyboard } from '../game/shared/framework/input/Keyboard';
import { GamepadInput } from '../game/shared/framework/input/GamepadInput';
export class GameStateManager {
    declare static init: typeof t;
    declare static changeMainState: typeof D;
    declare static mainLogic: typeof mainLogic;
    declare static member9589: typeof s;
    static getGameCycle() {
        return g;
    }
    static getGraphicsDefaults() {
        return graphicsDefaults;
    }
    static getMiniMenuDefaults() {
        return miniMenuDefaults;
    }
    static getSkillDefaults() {
        return skillDefaults;
    }
    static getWearposDefaults() {
        return wearposDefaults;
    }
    static getAudioDefaults() {
        return audioDefaults;
    }
    static getMapDefaults() {
        return mapDefaults;
    }
    static member8672() {
        return d;
    }
    static member9649() {
        return k;
    }
    static member9488() {
        return e;
    }
    static member10089() {
        e = undefined;
    }
    static member10090() {
        if (e === undefined) {
            e = VarContainerSparse();
        }
    }
}
let client;
const a = 0;
const coordFine = new CoordFine();
var g = 0;
var graphicsDefaults = null;
var miniMenuDefaults = null;
var skillDefaults = null;
var wearposDefaults = null;
var audioDefaults = null;
var mapDefaults = null;
var d = null;
var k = null;
var e = undefined;
const j = {
    ready: function () {
        return false;
    }
};
const t = function (H) {
    client = H;
};
GameStateManager.init = t;
const D = function (N, M) {
    const J = d.member10092();
    for (let H = 0; H < J.length; H++) {
        const L = PlayerStat({
            member2972: skillDefaults.member2968(H),
            member2973: false
        });
        J[H] = L;
    }
    if (M === ClientState.LOGINSCREEN || M === ClientState.LOBBY) {
        k = ClientVarDomain({
            client: client,
            configProvider: client.configProvider
        });
    }
    if (M === ClientState.member7086 || M === ClientState.SWITCHWORLD) {
        k.member10303();
    }
    client.getVarValueProvider().reset();
    client.inventoryManager.reset();
    BrowserCallbacks.member9879();
    const preload = M === ClientState.LOGINSCREEN || M === ClientState.LOBBY || M === ClientState.ACCOUNT_CREATION;
    client.js5Preloader.member8648(preload && BrowserRuntime.preloadPage ? 50 : 0);
    if (k !== null) {
        k.member10304();
    }
};
GameStateManager.changeMainState = D;
const mainLogic = function () {
    client.js5ResourceProvider.service();
    client.js5Preloader.service();
    if (client.js5ResourceProvider.getConnectionFailures() > 3) {
        if (window.location.protocol !== 'https:') {
            window.parent.location.href = 'https:' + window.parent.location.href.substring(window.parent.location.protocol.length);
        } else {
            client.setErrorRedirect('js5connect');
        }
        GameShell.requestQuit();
        return;
    }
    const canvasWidth = client.rt7Core.getCanvasWidth();
    const canvasHeight = client.rt7Core.getCanvasHeight();
    client.rt7Core.mainLogic();
    const I = client.rt7Core.getCanvasWidth();
    const J = client.rt7Core.getCanvasHeight();
    if (client.getMainState() === ClientState.GAME && (I !== canvasWidth || J !== canvasHeight)) {
        client.clientWatch.member9588();
    }
    client.configProvider.service();
    if (client.getUserDetails() !== undefined) {
        const player = client.getUserDetails().getPlayer();
        if (player !== undefined) {
            player.member7721(coordFine);
        }
    }
    const K = client.mainLogicManager.member8954();
    SoundSystem.service(K, coordFine);
    if (client.getMainState() === ClientState.STARTUP) {
        x();
    } else if (client.getMainState() === ClientState.PREPARE_LOGIN) {
        client.setMainState(ClientState.LOGINSCREEN);
    } else {
        if (!client.miniMenu.isOpen()) {
            client.miniMenu.reset();
        }
        client.connectionManager.mainLogic();
        u();
        if (client.getMainState() === ClientState.GAME) {
            k.service();
        }
        client.transmissionManager.mainLogic(g);
        client.mainLogicManager.mainLogic(g);
        client.interfaceManager.mainLogic();
        client.miniMenu.mainLogic();
        client.loginManager.mainLogic();
        client.accountCreationManager.mainLogic();
        client.scriptRunner.mainLogic();
        client.clientWatch.mainLogic();
        client.mapOverlayManager.mainLogic();
        G();
        o();
        A();
        Mouse.member3531();
        client.relationshipManager.mainLogic();
        if (client.serverDetails !== undefined) {
            client.serverDetails.mainLogic();
        }
        if (client.getMainState() === ClientState.LOGINSCREEN) {
            if (g % (300 * 50) === 0) {
                BrowserCallbacks.member9879();
            }
        }
        if (audioDefaults !== undefined) {
            if (
                client.getMainState() === ClientState.LOGINSCREEN ||
                client.getMainState() === ClientState.LOBBY ||
                client.getMainState() === ClientState.ACCOUNT_CREATION
            ) {
                const N = audioDefaults.member10299();
                SoundSystem.playSong(N, true);
            }
        }
    }
    if (client.getMainState() !== ClientState.GAME) {
        GameShell.member3548(true);
    }
    if (ShaderManager.hasDeferredShaders() || ShaderManager.isWarmingUp()) {
        GameShell.member3548(false);
    }
    if (client.getMainState() === ClientState.GAME) {
        DeferredActionQueue.service();
    }
    g++;
};
GameStateManager.mainLogic = mainLogic;
var x = function () {
    if (!client.js5ResourceProvider.indexReady(Js5Archive.JS5_DEFAULTS)) {
        return;
    }
    let defaultsLoaded = true;
    if (skillDefaults === null) {
        const file = client.js5ResourceProvider.getFile(Js5Archive.JS5_DEFAULTS, DefaultsGroup.SKILL, 0, Js5FetchPriority.member840);
        if (file === null) {
            defaultsLoaded = false;
        } else {
            skillDefaults = SkillDefaults({
                data: file
            });
        }
    }
    if (graphicsDefaults === null) {
        const N = client.js5ResourceProvider.getFile(Js5Archive.JS5_DEFAULTS, DefaultsGroup.GRAPHICS, 0, Js5FetchPriority.member840);
        if (N === null) {
            defaultsLoaded = false;
        } else {
            graphicsDefaults = GraphicsDefaults({
                data: N
            });
        }
    }
    if (miniMenuDefaults === null) {
        const P = client.js5ResourceProvider.getFile(Js5Archive.JS5_DEFAULTS, DefaultsGroup.MINIMENU, 0, Js5FetchPriority.member840);
        if (P === null) {
            defaultsLoaded = false;
        } else {
            miniMenuDefaults = MiniMenuDefaults({
                data: P
            });
        }
    }
    if (wearposDefaults === null) {
        const L = client.js5ResourceProvider.getFile(Js5Archive.JS5_DEFAULTS, DefaultsGroup.WEARPOS, 0, Js5FetchPriority.member840);
        if (L === null) {
            defaultsLoaded = false;
        } else {
            wearposDefaults = WearposDefaults({
                data: L
            });
        }
    }
    if (audioDefaults === null) {
        const O = client.js5ResourceProvider.getFile(Js5Archive.JS5_DEFAULTS, DefaultsGroup.AUDIO, 0, Js5FetchPriority.member840);
        if (O === null) {
            defaultsLoaded = false;
        } else {
            audioDefaults = AudioDefaults({
                data: O
            });
        }
    }
    if (mapDefaults === null) {
        const I = client.js5ResourceProvider.getFile(Js5Archive.JS5_DEFAULTS, DefaultsGroup.MAP, 0, Js5FetchPriority.member840);
        if (I === null) {
            defaultsLoaded = false;
        } else {
            mapDefaults = MapDefaults({
                data: I
            });
        }
    }
    if (defaultsLoaded) {
        d = PlayerStats({
            client: client,
            member10272: skillDefaults.member2969()
        });
        s(client.getOptions().drawDistance.getValue());
        client.sceneManager.setMapDefaults(mapDefaults);
        const elementById = document.getElementById('loadingImage');
        if (elementById !== null) {
            elementById.style.display = 'none';
            const K = document.getElementById(GameShell.member3540());
            K.style.display = 'block';
        }
        client.setMainState(ClientState.PREPARE_LOGIN);
    }
};
var u = function () {
    let H = client.getVarValueProvider().service();
    while (H !== -1) {
        F(H);
        client.transmissionManager.member9020(H);
        H = client.getVarValueProvider().service();
    }
    client.delayedStateChange.mainLogic();
};
var F = function (J) {
    const varType = client.configProvider.getVarType(VarDomainType.PLAYER, J);
    const clientCode = varType.getClientCode();
    if (clientCode === 0) {
        return;
    }
    const varValue = client.getVarValueProvider().getVarValue(varType);
    if (clientCode === 5) {
        client.getOptions().setSingleButtonMode(varValue !== 0);
    }
    if (clientCode === 6) {
        graphicsDefaults.member8657(varValue === 0);
    }
};
var s = function (H) {
    const K = client.getOptions();
    let L;
    switch (H) {
        case DrawDistanceOption.MIN:
            L = LODLevel.MAX;
            break;
        case DrawDistanceOption.LOW:
            L = LODLevel.HIGH;
            break;
        case DrawDistanceOption.MEDIUM:
            L = LODLevel.MEDIUM;
            break;
        case DrawDistanceOption.HIGH:
            L = LODLevel.LOW;
            break;
        case DrawDistanceOption.MAX:
            L = LODLevel.MIN;
            break;
        default:
            throw new Error('899 ' + H);
    }
    K.drawDistance.setValue(client.rt7Core, client.mainLogicManager.member5985(), H);
    if (LODConstants.member4689() === -1 || LODConstants.member4689() <= L) {
        LODConstants.member4688(L);
    }
    const J = client.mainLogicManager.member8954();
    if (J.ready()) {
        J.member8908(c);
        const activeWorld = client.sceneManager.getActiveWorld();
        if (activeWorld !== null) {
            activeWorld.member8235();
            J.member8902();
            activeWorld.member8256(J.getNear(), J.getDistanceForLOD());
        }
    }
    K.savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
GameStateManager.member9589 = s;
const h = quat4.create();
const m = quat4.create();
var c = new Float64Array(3);
const v = function (H) {
    const I = client.getOptions();
    I.diskCacheSize.setValue(H);
    Js5Archive.member774(H);
    client.js5ResourceProvider.member773();
    I.savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
    client.js5Preloader.member4277();
};
var G = function () {
    const I = client.getOptions();
    if (client.mainLogicManager.member8948()) {
        const H = client.mainLogicManager.member8950();
        H.member3625(h);
        quat4.conjugate(h);
        let J = 300;
        if (Keyboard.member3104()) {
            J = 10000;
        }
        if (Keyboard.member3103(33)) {
            c[0] = 0;
            c[1] = 0;
            c[2] = J;
            quat4.multiplyVec3(h, c);
            H.translate(c);
        } else if (Keyboard.member3103(49)) {
            c[0] = 0;
            c[1] = 0;
            c[2] = -J;
            quat4.multiplyVec3(h, c);
            H.translate(c);
        } else if (Keyboard.member3103(48)) {
            c[0] = -J;
            c[1] = 0;
            c[2] = 0;
            quat4.multiplyVec3(h, c);
            H.translate(c);
        } else if (Keyboard.member3103(50)) {
            c[0] = J;
            c[1] = 0;
            c[2] = 0;
            quat4.multiplyVec3(h, c);
            H.translate(c);
        } else if (Keyboard.member3103(32)) {
            c[0] = 0;
            c[1] = J;
            c[2] = 0;
            H.translate(c);
        } else if (Keyboard.member3103(64)) {
            c[0] = 0;
            c[1] = -J;
            c[2] = 0;
            H.translate(c);
        }
    }
};
var o = function () {
    if (client.mainLogicManager.member8948()) {
        if (Mouse.member3527(Mouse.member3523)) {
            const I = client.mainLogicManager.member8950();
            I.member3625(h);
            const H = Mouse.member3532();
            c[0] = 1;
            c[1] = 0;
            c[2] = 0;
            quat4.fromAngleAxis(c, -H.y / 100, m);
            quat4.multiply(m, h, h);
            c[0] = 0;
            c[1] = 1;
            c[2] = 0;
            quat4.multiplyVec3(h, c);
            quat4.fromAngleAxis(c, -H.x / 100, m);
            quat4.multiply(m, h, h);
            quat4.normalize(h);
            I.setOrientation(h);
        }
    }
};
var A = function () {
    const J = GamepadInput.member3464();
    if (client.mainLogicManager.member8948()) {
        const L = client.mainLogicManager.member8950();
        L.member3625(h);
        quat4.conjugate(h);
        let N = 50;
        if (GamepadInput.member3511(GamepadInput.member3473)) {
            N = 10;
        }
        if (GamepadInput.member3511(GamepadInput.member3474)) {
            N = 200;
        }
        const M = GamepadInput.member3510(GamepadInput.member3465);
        const K = GamepadInput.member3510(GamepadInput.member3466);
        if (M > J || M < -J || K > J || K < -J) {
            c[0] = 0;
            c[1] = 0;
            c[2] = K * N;
            quat4.multiplyVec3(h, c);
            L.translate(c);
            c[0] = M * N;
            c[1] = 0;
            c[2] = 0;
            quat4.multiplyVec3(h, c);
            L.translate(c);
        }
        if (GamepadInput.member3509(GamepadInput.member3481)) {
            c[0] = 0;
            c[1] = N;
            c[2] = 0;
            L.translate(c);
        }
        if (GamepadInput.member3509(GamepadInput.member3482)) {
            c[0] = 0;
            c[1] = -N;
            c[2] = 0;
            L.translate(c);
        }
        const I = GamepadInput.member3510(GamepadInput.member3467);
        const H = GamepadInput.member3510(GamepadInput.member3468);
        if (I > J || I < -J || H > J || H < -J) {
            L.member3625(h);
            c[0] = 1;
            c[1] = 0;
            c[2] = 0;
            quat4.fromAngleAxis(c, -H / 100, m);
            quat4.multiply(m, h, h);
            c[0] = 0;
            c[1] = 1;
            c[2] = 0;
            quat4.multiplyVec3(h, c);
            quat4.fromAngleAxis(c, -I / 100, m);
            quat4.multiply(m, h, h);
            L.setOrientation(h);
        }
    }
};
