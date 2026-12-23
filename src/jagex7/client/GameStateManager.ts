// 858 bootstrap.eh (module 767)
import type { Client } from '../../Client';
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
    static init(gameClient: typeof Client) {
        client = gameClient;
    }

    static changeMainState(N: number, M: number) {
        const J = d.getStats();
        for (let H = 0; H < J.length; H++) {
            const L = new PlayerStat({
                member2972: skillDefaults.skills[H],
                member2973: false
            });
            J[H] = L;
        }
        if (M === ClientState.LOGINSCREEN || M === ClientState.LOBBY) {
            k = new ClientVarDomain({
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
    }

    static mainLogic() {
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
        const K = client.mainLogicManager.getActiveCamera();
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
            updateGamepadCamera();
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
                    const N = audioDefaults.titleScreenSong;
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
    }

    static member9589(H: number) {
        const K = client.getOptions();
        let L: number;
        if (H === DrawDistanceOption.MIN) {
            L = LODLevel.MAX;
        } else if (H === DrawDistanceOption.LOW) {
            L = LODLevel.HIGH;
        } else if (H === DrawDistanceOption.MEDIUM) {
            L = LODLevel.MEDIUM;
        } else if (H === DrawDistanceOption.HIGH) {
            L = LODLevel.LOW;
        } else if (H === DrawDistanceOption.MAX) {
            L = LODLevel.MIN;
        } else {
            throw new Error('899 ' + H);
        }
        K.drawDistance.setValue(client.rt7Core, client.mainLogicManager.member5985(), H);
        if (LODConstants.member4689() === -1 || LODConstants.member4689() <= L) {
            LODConstants.member4688(L);
        }
        const J = client.mainLogicManager.getActiveCamera();
        if (J.ready()) {
            J.getLookatAnchor(c);
            const activeWorld = client.sceneManager.getActiveWorld();
            if (activeWorld !== null) {
                activeWorld.requestSquareRebuild();
                J.invalidateLod();
                activeWorld.updateFogDepth(J.getNear(), J.getDistanceForLOD());
            }
        }
        K.savePreferences();
        client.clientWatch.setDetailsTransmitted(false);
    }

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
            e = new VarContainerSparse();
        }
    }
}
let client: typeof Client;

const coordFine = new CoordFine();
let g = 0;
let graphicsDefaults: GraphicsDefaults | null = null;
let miniMenuDefaults: MiniMenuDefaults | null = null;
let skillDefaults: SkillDefaults | null = null;
let wearposDefaults: WearposDefaults | null = null;
let audioDefaults: AudioDefaults | null = null;
let mapDefaults: MapDefaults | null = null;
let d: PlayerStats | null = null;
let k: ClientVarDomain | null = null;
let e: VarContainerSparse | undefined;

function x() {
    if (!client.js5ResourceProvider.indexReady(Js5Archive.JS5_DEFAULTS)) {
        return;
    }
    let defaultsLoaded = true;
    if (skillDefaults === null) {
        const file = client.js5ResourceProvider.getFile(Js5Archive.JS5_DEFAULTS, DefaultsGroup.SKILL, 0, Js5FetchPriority.SHARED);
        if (file === null) {
            defaultsLoaded = false;
        } else {
            skillDefaults = new SkillDefaults(file);
        }
    }
    if (graphicsDefaults === null) {
        const N = client.js5ResourceProvider.getFile(Js5Archive.JS5_DEFAULTS, DefaultsGroup.GRAPHICS, 0, Js5FetchPriority.SHARED);
        if (N === null) {
            defaultsLoaded = false;
        } else {
            graphicsDefaults = new GraphicsDefaults(N);
        }
    }
    if (miniMenuDefaults === null) {
        const P = client.js5ResourceProvider.getFile(Js5Archive.JS5_DEFAULTS, DefaultsGroup.MINIMENU, 0, Js5FetchPriority.SHARED);
        if (P === null) {
            defaultsLoaded = false;
        } else {
            miniMenuDefaults = new MiniMenuDefaults(P);
        }
    }
    if (wearposDefaults === null) {
        const L = client.js5ResourceProvider.getFile(Js5Archive.JS5_DEFAULTS, DefaultsGroup.WEARPOS, 0, Js5FetchPriority.SHARED);
        if (L === null) {
            defaultsLoaded = false;
        } else {
            wearposDefaults = new WearposDefaults(L);
        }
    }
    if (audioDefaults === null) {
        const O = client.js5ResourceProvider.getFile(Js5Archive.JS5_DEFAULTS, DefaultsGroup.AUDIO, 0, Js5FetchPriority.SHARED);
        if (O === null) {
            defaultsLoaded = false;
        } else {
            audioDefaults = new AudioDefaults(O);
        }
    }
    if (mapDefaults === null) {
        const I = client.js5ResourceProvider.getFile(Js5Archive.JS5_DEFAULTS, DefaultsGroup.MAP, 0, Js5FetchPriority.SHARED);
        if (I === null) {
            defaultsLoaded = false;
        } else {
            mapDefaults = new MapDefaults(I);
        }
    }
    if (defaultsLoaded) {
        d = new PlayerStats({
            client: client,
            member10272: skillDefaults.skills.length
        });
        GameStateManager.member9589(client.getOptions().drawDistance.getValue());
        client.sceneManager.setMapDefaults(mapDefaults);
        const elementById = document.getElementById('loadingImage');
        if (elementById !== null) {
            elementById.style.display = 'none';
            const K = document.getElementById(GameShell.member3540());
            K.style.display = 'block';
        }
        client.setMainState(ClientState.PREPARE_LOGIN);
    }
}
function u() {
    let H = client.getVarValueProvider().service();
    while (H !== -1) {
        F(H);
        client.transmissionManager.setVarTransmitted(H);
        H = client.getVarValueProvider().service();
    }
    client.delayedStateChange.mainLogic();
}
function F(J: number) {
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
        graphicsDefaults.chatEffectsEnabled = varValue === 0;
    }
}

const h = quat4.create();
const m = quat4.create();
const c = new Float64Array(3);

function v(H: number) {
    const I = client.getOptions();
    I.diskCacheSize.setValue(client.rt7Core, client.mainLogicManager.member5985(), H);
    Js5Archive.setDiskSize(H);
    client.js5ResourceProvider.refreshDiskCacheIndexes();
    I.savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
    client.js5Preloader.member4277();
}
function G() {
    if (client.mainLogicManager.member8948()) {
        const H = client.mainLogicManager.member8950();
        H.member3625(h);
        quat4.conjugate(h);
        let J = 300;
        if (Keyboard.isShiftDown()) {
            J = 10000;
        }
        if (Keyboard.isKeyDown(33)) {
            c[0] = 0;
            c[1] = 0;
            c[2] = J;
            quat4.multiplyVec3(h, c);
            H.translate(c);
        } else if (Keyboard.isKeyDown(49)) {
            c[0] = 0;
            c[1] = 0;
            c[2] = -J;
            quat4.multiplyVec3(h, c);
            H.translate(c);
        } else if (Keyboard.isKeyDown(48)) {
            c[0] = -J;
            c[1] = 0;
            c[2] = 0;
            quat4.multiplyVec3(h, c);
            H.translate(c);
        } else if (Keyboard.isKeyDown(50)) {
            c[0] = J;
            c[1] = 0;
            c[2] = 0;
            quat4.multiplyVec3(h, c);
            H.translate(c);
        } else if (Keyboard.isKeyDown(32)) {
            c[0] = 0;
            c[1] = J;
            c[2] = 0;
            H.translate(c);
        } else if (Keyboard.isKeyDown(64)) {
            c[0] = 0;
            c[1] = -J;
            c[2] = 0;
            H.translate(c);
        }
    }
}
function o() {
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
}
function updateGamepadCamera(): void {
    const deadZone = GamepadInput.getDeadZone();
    if (client.mainLogicManager.member8948()) {
        const camera = client.mainLogicManager.member8950();
        camera.member3625(h);
        quat4.conjugate(h);
        let speed = 50;
        if (GamepadInput.getTrigger(GamepadInput.TRIGGER_LEFT)) {
            speed = 10;
        }
        if (GamepadInput.getTrigger(GamepadInput.TRIGGER_RIGHT)) {
            speed = 200;
        }
        const leftX = GamepadInput.getAxis(GamepadInput.AXIS_LEFT_X);
        const leftY = GamepadInput.getAxis(GamepadInput.AXIS_LEFT_Y);
        if (leftX > deadZone || leftX < -deadZone || leftY > deadZone || leftY < -deadZone) {
            c[0] = 0;
            c[1] = 0;
            c[2] = leftY * speed;
            quat4.multiplyVec3(h, c);
            camera.translate(c);
            c[0] = leftX * speed;
            c[1] = 0;
            c[2] = 0;
            quat4.multiplyVec3(h, c);
            camera.translate(c);
        }
        if (GamepadInput.getButton(GamepadInput.BUTTON_LEFT_SHOULDER)) {
            c[0] = 0;
            c[1] = speed;
            c[2] = 0;
            camera.translate(c);
        }
        if (GamepadInput.getButton(GamepadInput.BUTTON_RIGHT_SHOULDER)) {
            c[0] = 0;
            c[1] = -speed;
            c[2] = 0;
            camera.translate(c);
        }
        const rightX = GamepadInput.getAxis(GamepadInput.AXIS_RIGHT_X);
        const rightY = GamepadInput.getAxis(GamepadInput.AXIS_RIGHT_Y);
        if (rightX > deadZone || rightX < -deadZone || rightY > deadZone || rightY < -deadZone) {
            camera.member3625(h);
            c[0] = 1;
            c[1] = 0;
            c[2] = 0;
            quat4.fromAngleAxis(c, -rightY / 100, m);
            quat4.multiply(m, h, h);
            c[0] = 0;
            c[1] = 1;
            c[2] = 0;
            quat4.multiplyVec3(h, c);
            quat4.fromAngleAxis(c, -rightX / 100, m);
            quat4.multiply(m, h, h);
            camera.setOrientation(h);
        }
    }
}
