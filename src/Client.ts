// 858 bootstrap.btg (module 800)
import { SharpUpscaler } from './host/SharpUpscaler';
import { SoundManager } from './jagex7/audio/SoundManager';
import type { SystemInitParams } from './jagex7/framework/sysinitparams/SystemInitParams';
import { GraphicsAutoSetup } from './jagex7/game/runetek5/clientoptions/GraphicsAutoSetup';
import { ShaderManager } from './jagex7/graphics/runetek7/materials/shaders/ShaderManager';
import { BrowserRuntime } from './jagex7/core/platform/BrowserRuntime';
import { ClientType } from './jagex7/client/ClientType';
import { ClientState } from './jagex7/client/ClientState';
import { GraphNode } from './jagex7/graphics/runetek7/scenegraph/GraphNode';
import { PlayerEntity } from './jagex7/client/scene/entities/PlayerEntity';
import { Js5ResourceProvider } from './jagex7/js5/Js5ResourceProvider';
import { ConfigProvider } from './jagex7/client/config/ConfigProvider';
import { AssetBuilder } from './jagex7/game/runetek5/assetbuilder/AssetBuilder';
import { FontProvider } from './jagex7/client/draw/FontProvider';
import { SceneManager } from './jagex7/game/runetek5/scene/SceneManager';
import { EntityOverlay } from './jagex7/client/draw/EntityOverlay';
import { InventoryManager } from './jagex7/game/runetek5/inventories/InventoryManager';
import { ClientParameters } from './jagex7/client/ClientParameters';
import { WorldSwitcher } from './jagex7/client/login/WorldSwitcher';
import { ScriptRunner } from './jagex7/client/clientscript/ScriptRunner';
import { ClientScriptHelpers } from './jagex7/client/clientscript/ClientScriptHelpers';
import { AccountCreationManager } from './jagex7/client/login/AccountCreationManager';
import { LoginManager } from './jagex7/client/login/LoginManager';
import { AccountAppealLogin } from './jagex7/client/login/AccountAppealLogin';
import { ConnectionManager } from './jagex7/client/network/ConnectionManager';
import { ChatHistory } from './jagex7/client/chat/ChatHistory';
import { QuickChatManager } from './jagex7/client/chat/QuickChatManager';
import { ClanManager } from './jagex7/client/network/packethandlers/ClanManager';
import { PlayerGroupManager } from './jagex7/client/network/packethandlers/PlayerGroupManager';
import { FriendChatManager } from './jagex7/client/network/packethandlers/FriendChatManager';
import { RelationshipManager } from './jagex7/client/logic/social/RelationshipManager';
import { StockmarketManager } from './jagex7/client/logic/stockmarket/StockmarketManager';
import { DelayedStateChange } from './jagex7/client/logic/DelayedStateChange';
import { TransmissionManager } from './jagex7/client/network/TransmissionManager';
import { PlayerList } from './jagex7/client/scene/PlayerList';
import { MiniMenu } from './jagex7/client/minimenu/MiniMenu';
import { NPCList } from './jagex7/client/scene/NPCList';
import { ProjectileList } from './jagex7/client/scene/ProjectileList';
import { SpotAnimationList } from './jagex7/client/scene/SpotAnimationList';
import { HintTrailList } from './jagex7/client/scene/HintTrailList';
import { HintArrowList } from './jagex7/client/scene/HintArrowList';
import { MinimapOverlay } from './jagex7/client/draw/MinimapOverlay';
import { MainLogicManager } from './jagex7/client/logic/MainLogicManager';
import { ClientWatch } from './jagex7/client/logic/anticheat/ClientWatch';
import { RS2ClientConsole } from './jagex7/client/debug/RS2ClientConsole';
import { ClientDebugOverlay } from './jagex7/client/interface/components/ClientDebugOverlay';
import { ClientDebugTopBar } from './jagex7/client/debug/ClientDebugTopBar';
import { MapOverlayManager } from './jagex7/client/draw/MapOverlayManager';
import { InterfaceManager } from './jagex7/client/interface/InterfaceManager';
import { GameActivityOverlay } from './jagex7/client/draw/GameActivityOverlay';
import { WordPack } from './jagex7/game/runetek5/compression/huffman/WordPack';
import { GameStateManager } from './jagex7/client/GameStateManager';
import { ClientError } from './jagex7/game/runetek5/crash/ClientError';
import { CoordGrid } from './jagex7/game/shared/movement/CoordGrid';
import { GameShell } from './jagex7/framework/baseapp/GameShell';
import { WorldLobbyData } from './jagex7/client/login/WorldLobbyData';
import { DiskCacheSizeOption } from './jagex7/game/runetek5/clientoptions/options/DiskCacheSizeOption';
import { ModeWhere } from './jagex7/constants/ModeWhere';
import { ClientOptions } from './jagex7/game/runetek5/clientoptions/ClientOptions';
import { HostPlatformStats } from './jagex7/game/shared/framework/logging/HostPlatformStats';
import { Js5Archive } from './jagex7/game/runetek5/config/Js5Archive';
import { Packet } from './jagex7/bytepacking/Packet';
import { LoginProt } from './jagex7/game/runetek5/network/protocol/LoginProt';
import { JS5_MASTER_INDEX_KEY } from './jagex7/game/runetek5/network/PublicKeys';
import { Js5ResourceGroups } from './jagex7/js5/Js5ResourceGroups';
import { Js5Preloader } from './jagex7/js5/Js5Preloader';
import { PlayerVarDomain } from './jagex7/game/runetek5/config/vartype/PlayerVarDomain';
import { AssetBuilder2 } from './jagex7/game/runetek5/assetbuilder/AssetBuilder2';
import { RT7Core } from './jagex7/graphics/runetek7/RT7Core';
import { ShaderPreloadList } from './jagex7/graphics/runetek7/materials/shaders/ShaderPreloadList';
import { FontRenderer } from './jagex7/graphics/runetek7/fonts/FontRenderer';
import { JavascriptFunction } from './jagex7/client/web/JavascriptFunction';
import { LockedClientOption } from './jagex7/game/runetek5/clientoptions/options/LockedClientOption';
import { ClientDraw2D } from './jagex7/client/draw/ClientDraw2D';
import { ObjStackList } from './jagex7/client/scene/ObjStackList';
import { LocationRequestPendingList } from './jagex7/client/scene/LocationRequestPendingList';
import { SoundSystem } from './jagex7/game/runetek5/audio/SoundSystem';
import { UID } from './jagex7/client/logic/player/UID';
import { LocalStoragePath } from './jagex7/hal/paths/LocalStoragePath';
import { ClientProt } from './jagex7/game/runetek5/network/protocol/ClientProt';
import { WebGLSupportQuery } from './jagex7/hal/render/WebGLSupportQuery';
import { WebGLCapability } from './jagex7/hal/render/WebGLCapability';
import { WebPage } from './jagex7/client/network/packethandlers/WebPage';
export class Client {
    declare static serverDetails: any;
    declare static js5ResourceProvider: typeof Js5ResourceProvider;
    declare static configProvider: typeof ConfigProvider;
    declare static assetBuilder: typeof AssetBuilder;
    declare static assetBuilder2: AssetBuilder2;
    declare static fontProvider: typeof FontProvider;
    declare static sceneManager: typeof SceneManager;
    declare static entityOverlay: typeof EntityOverlay;
    declare static inventoryManager: typeof InventoryManager;
    declare static services: typeof services;
    declare static clientParameters: typeof ClientParameters;
    declare static worldSwitcher: typeof WorldSwitcher;
    declare static scriptRunner: typeof ScriptRunner;
    declare static clientScriptHelpers: typeof ClientScriptHelpers;
    declare static accountCreationManager: typeof AccountCreationManager;
    declare static loginManager: any;
    declare static accountAppealLogin: typeof AccountAppealLogin;
    declare static connectionManager: typeof ConnectionManager;
    declare static chatHistory: typeof ChatHistory;
    declare static quickChatManager: typeof QuickChatManager;
    declare static clanManager: typeof ClanManager;
    declare static playerGroupManager: typeof PlayerGroupManager;
    declare static friendChatManager: typeof FriendChatManager;
    declare static relationshipManager: typeof RelationshipManager;
    declare static stockmarketManager: typeof StockmarketManager;
    declare static delayedStateChange: typeof DelayedStateChange;
    declare static transmissionManager: typeof TransmissionManager;
    declare static playerList: typeof PlayerList;
    declare static miniMenu: typeof MiniMenu;
    declare static npcList: typeof NPCList;
    declare static projectileList: typeof ProjectileList;
    declare static spotAnimationList: typeof SpotAnimationList;
    declare static hintTrailList: typeof HintTrailList;
    declare static hintArrowList: typeof HintArrowList;
    declare static minimapOverlay: typeof MinimapOverlay;
    declare static mainLogicManager: typeof MainLogicManager;
    declare static clientWatch: typeof ClientWatch;
    declare static console: typeof RS2ClientConsole;
    declare static debugOverlay: typeof ClientDebugOverlay;
    declare static debugTopBar: typeof ClientDebugTopBar;
    declare static mapOverlayManager: typeof MapOverlayManager;
    declare static interfaceManager: typeof InterfaceManager;
    declare static gameActivityOverlay: typeof GameActivityOverlay;
    declare static wordPack: typeof WordPack;
    declare static gameStateManager: typeof GameStateManager;
    declare static clientError: typeof ClientError;
    declare static js5Preloader: any;
    declare static rt7Core: typeof RT7Core;
    declare static objStackManager: any;
    declare static changeLocationRequestManager: any;
    static getBuildTimeEpoch() {
        return buildTimeEpoch;
    }
    static getBuildMajor() {
        return buildMajor;
    }
    static getBuildMinor() {
        return buildMinor;
    }
    static getUID() {
        return uid;
    }
    static setClientType(_clientType) {
        clientType = _clientType;
    }
    static getClientType() {
        return clientType;
    }
    static getMainState() {
        return mainState;
    }
    static setMainState(_mainState) {
        if (_mainState === undefined) {
            throw new Error('906 ');
        }
        if (_mainState === mainState) {
            return;
        }
        for (var name in services) {
            var service = services[name];
            if (service.changeMainState !== undefined) {
                service.changeMainState(mainState, _mainState);
            }
        }
        if (_mainState === ClientState.LOGINSCREEN) {
            userDetails = undefined;
            previewPlayers = [];
        }
        mainState = _mainState;
    }
    static getUserDetails() {
        return userDetails;
    }
    static setUserDetails(details) {
        userDetails = details;
    }
    static getPlayerPreview(slot: number, create = false): PlayerEntity | undefined {
        let player = previewPlayers[slot];
        if (create && player === undefined) {
            player = new PlayerEntity({
                node: new GraphNode(),
                parent: null,
                world: null,
                level: 0,
                client: Client,
                slotID: slot
            });
            previewPlayers[slot] = player;
        }
        return player;
    }

    static removePlayerPreview(slot: number): void {
        delete previewPlayers[slot];
    }
    static getVarValueProvider() {
        return varDomain;
    }
    static getServerDetails() {
        return Client.serverDetails;
    }
    static setServerDetails(details) {
        Client.serverDetails = details;
    }
    static getOptions() {
        return options;
    }
    static getHostPlatformStats() {
        return hostPlatformStats;
    }
    static getCanvas() {
        return canvas;
    }
    static reportError(error, message) {
        try {
            var diagnostics = '- ';
            diagnostics += '- ';
            var position = undefined;
            if (userDetails !== undefined) {
                const player = userDetails.getPlayer();
                if (player !== undefined) {
                    position = new CoordGrid();
                    player.member7719(position, false);
                }
            }
            if (position !== undefined) {
                diagnostics += position.level + ',' + position.x + ',' + position.z + ' ';
            } else {
                diagnostics += '0,0,0 ';
            }
            diagnostics +=
                '1 ' +
                options.antialiasing.getValue() +
                ' 1 ' +
                Client.rt7Core.getCanvasWidth() +
                ',' +
                Client.rt7Core.getCanvasHeight() +
                ' ';
            diagnostics += 'true ';
            diagnostics += options.hardShadows.getValue() + ' ';
            diagnostics += (options.waterDetail.getValue() === 1) + ' ';
            diagnostics += 'true ';
            diagnostics += options.bloom.getValue() + ' ';
            diagnostics += 'true ';
            diagnostics += 0 + ' ';
            diagnostics += mainState + ' ';
            diagnostics += -1;
            diagnostics += ' ';
            if (Client.clientParameters.JS5REMOTE_SESSION.value !== undefined) {
                diagnostics += Client.clientParameters.JS5REMOTE_SESSION.value;
            } else {
                diagnostics += ',';
            }
            ClientError.reportError(error, message + '|' + diagnostics);
        } catch (reportFailure) {
            reportStartupFailure();
            GameShell.requestQuit();
        }
    }
    static configure(settings: ReturnType<typeof SystemInitParams>): void {
        if (window.clientParametersLocal !== undefined) {
            ClientParameters.readParameters(window.clientParametersLocal, true);
        } else if (window.clientParametersObfuscated !== undefined) {
            ClientParameters.readParameters(window.clientParametersObfuscated);
        } else {
            throw new Error('907 ');
        }
        settings.setMaxDiskCacheSizeMB(DiskCacheSizeOption.maxDiskCacheSize * 1024 * 1024);
        settings.setGameLogSpecs(ClientParameters.GAMELOGSPECS.value);
        settings.setModeWhere(ClientParameters.MODEWHERE.value);
        settings.setSecure(ClientParameters.HTML5_CODEBASE.value.indexOf('https://') !== -1);
        settings.setQuitURL(ClientParameters.QUIT_URL.value);
        settings.setModeGame(ClientParameters.MODE_GAME.value);
        let storageName = 'client';
        const version = ClientParameters.HTML5_CLIENTVERSION.value;
        if (version === undefined) {
            throw new Error('908 ');
        }
        if (version !== '') {
            storageName += '-' + version;
        }
        settings.setStorageName(storageName);
    }
    static init(major: number, minor: number, containerId: string, canvasId: string): boolean {
        buildMajor = major;
        buildMinor = minor;
        if (ClientParameters.MODEWHERE.value === ModeWhere.LOCAL) {
            buildTimeEpoch = (buildMajor << 8) + buildMinor;
        }
        const worldHost = getWorldHost();
        const worldAddress = WorldLobbyData({
            worldId: ClientParameters.WORLD_ID.value,
            host: worldHost,
            port: ClientParameters.WORLD_PORT.value,
            securePort: ClientParameters.WORLD_PORT_SECURE.value
        });
        const lobbyAddress = WorldLobbyData({
            worldId: ClientParameters.LOBBY_ID.value,
            host: ClientParameters.LOBBY_ADDRESS.value,
            port: ClientParameters.LOBBY_PORT.value,
            securePort: ClientParameters.LOBBY_PORT_SECURE.value
        });
        const streamingAddress = WorldLobbyData({
            worldId: ClientParameters.MEDIASTREAM_ID.value,
            host: ClientParameters.MEDIASTREAM_ADDRESS.value,
            port: ClientParameters.MEDIASTREAM_PORT.value,
            securePort: ClientParameters.MEDIASTREAM_PORT_SECURE.value
        });
        const js5Address = WorldLobbyData({
            worldId: ClientParameters.JS5REMOTE_ID.value,
            host: ClientParameters.JS5REMOTE_ADDRESS.value,
            port: ClientParameters.JS5REMOTE_PORT.value,
            securePort: ClientParameters.JS5REMOTE_PORT_SECURE.value
        });
        WorldSwitcher.init(Client, worldAddress, lobbyAddress, streamingAddress);
        ClientError.init(Client, buildMajor, buildMinor, GameShell.getSettings().getStorageName());
        if (!checkBrowserSupport()) {
            return false;
        }
        options = ClientOptions();
        hostPlatformStats = HostPlatformStats({});
        Js5Archive.member774(options.diskCacheSize.getValue());
        const size = 4 + 4 + Packet.sizejstr(ClientParameters.JS5REMOTE_SESSION.value);
        if (isNaN(size)) {
            throw new Error('909 ' + ClientParameters.JS5REMOTE_SESSION.value);
        }
        const packet = new Packet(size + 2);
        packet.p1(LoginProt.INIT_JS5REMOTE_CONNECTION.protID);
        packet.p1(size);
        packet.p4(buildMajor);
        packet.p4(buildMinor);
        packet.pjstr(ClientParameters.JS5REMOTE_SESSION.value);
        packet.p1(ClientParameters.LANG.value.id);
        let cacheName = ClientParameters.MODE_GAME.value.domain$0;
        const clientVersion = ClientParameters.HTML5_CLIENTVERSION.value;
        if (clientVersion !== '') {
            cacheName += '-' + clientVersion;
        }
        const httpEndpoint = js5Address.getHTTPURL();
        Js5ResourceProvider.init(
            cacheName,
            streamingAddress.getWSURL(),
            httpEndpoint,
            ClientParameters.MODE_GAME.value,
            packet.getData(),
            Js5ResourceGroups.groups.length,
            Js5Archive,
            ClientParameters.LANG.value,
            JS5_MASTER_INDEX_KEY
        );
        Client.js5Preloader = Js5Preloader(Js5ResourceProvider, Js5Archive);
        window.addEventListener('pagehide', (event) => {
            if (event.persisted) Js5ResourceProvider.resetPool();
        });
        varDomain = PlayerVarDomain({
            configProvider: ConfigProvider
        });
        QuickChatManager.init(ConfigProvider);
        const clientPage = BrowserRuntime.clientPage;
        ConfigProvider.init(
            Js5ResourceProvider,
            ClientParameters.LANG.value,
            ClientParameters.MODE_GAME.value,
            false,
            varDomain,
            undefined,
            clientPage,
            QuickChatManager,
            clientPage
        );
        AssetBuilder.init(Js5ResourceProvider, ConfigProvider);
        Client.assetBuilder2 = new AssetBuilder2(Js5ResourceProvider, ConfigProvider, 2, 0, 20, 100);
        canvas = document.getElementById(canvasId) as HTMLCanvasElement;
        const displayOptions = new URLSearchParams(location.search);
        const ssaa = displayOptions.get('ssaa');
        Client.rt7Core = RT7Core;
        RT7Core.init({
            canvasContainerElementID: containerId,
            canvasElementID: canvasId,
            member3824: false,
            antialias: false,
            supersampling: ssaa === '2' ? true : ssaa === '1' || ssaa === '0' ? false : undefined,
            js5ResourceProvider: Js5ResourceProvider,
            texturesDiffusePngJs5: Js5Archive.JS5_TEXTURES_DIFFUSE_PNG,
            texturesHdrPngJs5: Js5Archive.JS5_TEXTURES_HDR_PNG,
            modelsJs5: Js5Archive.JS5_MODELS,
            spritesJs5: Js5Archive.JS5_SPRITES,
            basesJs5: Js5Archive.JS5_BASES,
            animsJs5: Js5Archive.JS5_ANIMS,
            materialsJs5: Js5Archive.JS5_MATERIALS,
            configBillboardJs5: Js5Archive.JS5_CONFIG_BILLBOARD,
            configParticleJs5: Js5Archive.JS5_CONFIG_PARTICLE,
            member2048: 0,
            member2049: 1,
            member472: true,
            member473: ShaderPreloadList,
            member474: options.getDisabledShaderEffects(),
            member3823: Client.onContextLost
        });
        if (displayOptions.get('webgpu') !== '0') upscaler = new SharpUpscaler(canvas);
        FontProvider.init(Js5ResourceProvider, !clientPage);
        FontRenderer.init(Client.rt7Core.member3611);
        SceneManager.init(Js5ResourceProvider, RT7Core, ConfigProvider, AssetBuilder, Client.assetBuilder2, buildTimeEpoch, options);
        JavascriptFunction.member9501(JavascriptFunction.member9493, [
            Client.rt7Core.getCanvasWidth(),
            Client.rt7Core.getCanvasHeight(),
            LockedClientOption.member3727(),
            LockedClientOption.getMaxScreenSizeValue()
        ]);
        InventoryManager.init(ConfigProvider);
        AccountCreationManager.init(Client);
        LoginManager.init(Client);
        ClientScriptHelpers.init(Client);
        ConnectionManager.init(Client);
        AccountAppealLogin.init();
        ChatHistory.init(Client);
        ClanManager.init(Client);
        FriendChatManager.init(Client);
        RelationshipManager.init(Client);
        StockmarketManager.init(Client);
        DelayedStateChange.init(Client);
        PlayerList.init(Client);
        ClientWatch.init(Client);
        MiniMenu.init(Client);
        NPCList.init(Client);
        HintTrailList.init(Client);
        HintArrowList.init(Client);
        ProjectileList.init(Client);
        SpotAnimationList.init(Client);
        MinimapOverlay.init(Client);
        MainLogicManager.init(Client);
        EntityOverlay.init(Client);
        MapOverlayManager.init(Client);
        RS2ClientConsole.init(Client);
        ClientDebugOverlay.init(Client);
        ClientDebugTopBar.init(Client);
        InterfaceManager.init(Client);
        ClientDraw2D.init(Client);
        PlayerGroupManager.init(Client);
        Client.objStackManager = services.objStackManager = ObjStackList(Client);
        Client.changeLocationRequestManager = services.changeLocationRequestManager = LocationRequestPendingList(Client);
        GameActivityOverlay.init(Client);
        WordPack.init(Js5ResourceProvider, Js5Archive.JS5_BINARY, 'huffman');
        GameStateManager.init(Client);
        hostPlatformStats.init(Client);
        ScriptRunner.init(Client);
        SoundSystem.init(100, 3 * 1024 * 1024, options, Client.onSongPreloaded, Client.onSongEnd);
        Js5Archive.member772(function () {
            SoundSystem.member4016(Js5Archive.JS5_AUDIOSTREAMS.member775() > 0);
        });
        uid = UID(LocalStoragePath.resolve('player'));
        uid.initUID();
        return true;
    }
    static onSongPreloaded(song) {
        if (song === undefined || Client.connectionManager === undefined) {
            return;
        }
        const connection = Client.connectionManager.getWorldConnection();
        if (connection !== undefined) {
            const message = connection.createGameMessage(ClientProt.SOUND_SONGPRELOADED);
            message.packet.p4(song);
            connection.sendClientMessage(message);
        }
    }
    static onSongEnd(song) {
        if (song === undefined || Client.connectionManager === undefined) {
            return;
        }
        const connection = Client.connectionManager.getConnection();
        if (connection !== undefined) {
            const message = connection.createGameMessage(ClientProt.SOUND_SONGEND);
            message.packet.p4(song);
            connection.sendClientMessage(message);
        }
    }
    static setErrorRedirect(reason: string, query?: string) {
        const world = WorldSwitcher.member7024();
        errorUrl = world.getHTTPURL() + '/error_game_' + reason + '.ws';
        if (query !== undefined) {
            errorUrl += '?' + query;
        }
    }
    static onContextLost() {
        upscaler?.destroy();
        upscaler = undefined;
        Client.setErrorRedirect('webgl_context');
        GameShell.requestQuit();
    }
    static mainLogic() {
        RT7Core.checkContextLost();
        GameStateManager.mainLogic();
    }
    static mainDraw() {
        RT7Core.checkContextLost();
        GameActivityOverlay.mainDraw();
        // WebGL discards its drawing buffer when this frame is presented.
        upscaler?.present();
        if (
            firstLoginFrame &&
            mainState === ClientState.LOGINSCREEN &&
            !GraphicsAutoSetup.isProfiling() &&
            !ShaderManager.isWarmingUp() &&
            !ShaderManager.hasDeferredShaders()
        ) {
            firstLoginFrame = false;
            canvas?.dispatchEvent(new CustomEvent('clientready', { bubbles: true }));
        }
    }
    static shutdown() {
        SoundManager.shutdown();
        upscaler?.destroy();
        upscaler = undefined;
        ClientDebugTopBar.shutdown();
        RT7Core.resetPool();
        Js5ResourceProvider.resetPool();
        let target = errorUrl;
        if (target === undefined) {
            if (GameShell.isRunning()) {
                const settings = GameShell.getSettings();
                if (settings !== undefined) {
                    target = settings.getQuitURL();
                }
                if (target === undefined) {
                    target = WebPage.getHTTPURL();
                }
            }
        }
        if (target !== undefined) {
            window.onbeforeunload = null;
            window.location.href = target;
        }
    }
}
let errorUrl: string | undefined;
let buildTimeEpoch = 1445356464;
let buildMajor: number;
let buildMinor: number;
let uid;
let clientType = ClientType.HTML5;
let mainState = ClientState.STARTUP;
let userDetails = undefined;
let previewPlayers: PlayerEntity[] = [];
let varDomain = null;
Client.serverDetails = undefined;
let options = null;
let hostPlatformStats = null;
let canvas: HTMLCanvasElement | null = null;
let upscaler: SharpUpscaler | undefined;
let firstLoginFrame = true;
Client.js5ResourceProvider = Js5ResourceProvider;
Client.configProvider = ConfigProvider;
Client.assetBuilder = AssetBuilder;
Client.assetBuilder2 = undefined;
Client.fontProvider = FontProvider;
Client.sceneManager = SceneManager;
Client.entityOverlay = EntityOverlay;
Client.inventoryManager = InventoryManager;
const services = {} as {
    objStackManager: any;
    changeLocationRequestManager: any;
    clientParameters: typeof ClientParameters;
    worldSwitcher: typeof WorldSwitcher;
    scriptRunner: typeof ScriptRunner;
    clientScriptHelpers: typeof ClientScriptHelpers;
    accountCreationManager: typeof AccountCreationManager;
    loginManager: typeof LoginManager;
    accountAppealLogin: typeof AccountAppealLogin;
    connectionManager: typeof ConnectionManager;
    chatHistory: typeof ChatHistory;
    quickChatManager: typeof QuickChatManager;
    clanManager: typeof ClanManager;
    playerGroupManager: typeof PlayerGroupManager;
    friendChatManager: typeof FriendChatManager;
    relationshipManager: typeof RelationshipManager;
    stockmarketManager: typeof StockmarketManager;
    delayedStateChange: typeof DelayedStateChange;
    transmissionManager: typeof TransmissionManager;
    playerList: typeof PlayerList;
    miniMenu: typeof MiniMenu;
    npcList: typeof NPCList;
    projectileList: typeof ProjectileList;
    spotAnimationList: typeof SpotAnimationList;
    hintTrailList: typeof HintTrailList;
    hintArrowList: typeof HintArrowList;
    minimapOverlay: typeof MinimapOverlay;
    mainLogicManager: typeof MainLogicManager;
    clientWatch: typeof ClientWatch;
    console: typeof RS2ClientConsole;
    debugOverlay: typeof ClientDebugOverlay;
    debugTopBar: typeof ClientDebugTopBar;
    mapOverlayManager: typeof MapOverlayManager;
    interfaceManager: typeof InterfaceManager;
    gameActivityOverlay: typeof GameActivityOverlay;
    wordPack: typeof WordPack;
    gameStateManager: typeof GameStateManager;
    clientError: typeof ClientError;
};
Client.services = services;
Client.clientParameters = services.clientParameters = ClientParameters;
Client.worldSwitcher = services.worldSwitcher = WorldSwitcher;
Client.scriptRunner = services.scriptRunner = ScriptRunner;
Client.clientScriptHelpers = services.clientScriptHelpers = ClientScriptHelpers;
Client.accountCreationManager = services.accountCreationManager = AccountCreationManager;
Client.loginManager = services.loginManager = LoginManager;
Client.accountAppealLogin = services.accountAppealLogin = AccountAppealLogin;
Client.connectionManager = services.connectionManager = ConnectionManager;
Client.chatHistory = services.chatHistory = ChatHistory;
Client.quickChatManager = services.quickChatManager = QuickChatManager;
Client.clanManager = services.clanManager = ClanManager;
Client.playerGroupManager = services.playerGroupManager = PlayerGroupManager;
Client.friendChatManager = services.friendChatManager = FriendChatManager;
Client.relationshipManager = services.relationshipManager = RelationshipManager;
Client.stockmarketManager = services.stockmarketManager = StockmarketManager;
Client.delayedStateChange = services.delayedStateChange = DelayedStateChange;
Client.transmissionManager = services.transmissionManager = TransmissionManager;
Client.playerList = services.playerList = PlayerList;
Client.miniMenu = services.miniMenu = MiniMenu;
Client.npcList = services.npcList = NPCList;
Client.projectileList = services.projectileList = ProjectileList;
Client.spotAnimationList = services.spotAnimationList = SpotAnimationList;
Client.hintTrailList = services.hintTrailList = HintTrailList;
Client.hintArrowList = services.hintArrowList = HintArrowList;
Client.minimapOverlay = services.minimapOverlay = MinimapOverlay;
Client.mainLogicManager = services.mainLogicManager = MainLogicManager;
Client.clientWatch = services.clientWatch = ClientWatch;
Client.console = services.console = RS2ClientConsole;
Client.debugOverlay = services.debugOverlay = ClientDebugOverlay;
Client.debugTopBar = services.debugTopBar = ClientDebugTopBar;
Client.mapOverlayManager = services.mapOverlayManager = MapOverlayManager;
Client.interfaceManager = services.interfaceManager = InterfaceManager;
Client.gameActivityOverlay = services.gameActivityOverlay = GameActivityOverlay;
Client.wordPack = services.wordPack = WordPack;
Client.gameStateManager = services.gameStateManager = GameStateManager;
Client.clientError = services.clientError = ClientError;
function reportStartupFailure() {
    const host = getWorldHost();
    const world = WorldLobbyData({
        worldId: ClientParameters.WORLD_ID.value,
        host: host,
        port: ClientParameters.WORLD_PORT.value,
        securePort: ClientParameters.WORLD_PORT_SECURE.value
    });
    WorldSwitcher.init(Client, world, undefined, undefined);
    Client.setErrorRedirect('html5', 'ct=' + clientType);
}
function getWorldHost(): string {
    let host = ClientParameters.HTML5_CODEBASE.value;
    host = host.substring(host.indexOf('//') + 2);
    const path = host.indexOf('/');
    if (path !== -1) {
        host = host.substring(0, path);
    }
    const port = host.indexOf(':');
    if (port !== -1) {
        host = host.substring(0, port);
    }
    return host;
}

function checkBrowserSupport(): boolean {
    if (!WebGLSupportQuery.isWebGLSupported()) {
        Client.setErrorRedirect('webgl');
        return false;
    }

    const missing: number[] = [];
    const {
        data: { params }
    } = GameShell.getCapabilities().webGL;
    if (params.maxTextureSize < WebGLSupportQuery.MIN_TEXTURE_SIZE) missing.push(WebGLCapability.MAX_TEXTURE_SIZE.id);
    if (params.maxFragmentUniformVectors < WebGLSupportQuery.MIN_FRAGMENT_UNIFORM_VECTORS)
        missing.push(WebGLCapability.MAX_FRAGMENT_UNIFORM_VECTORS.id);
    if (params.maxVertexUniformVectors < WebGLSupportQuery.MIN_VERTEX_UNIFORM_VECTORS)
        missing.push(WebGLCapability.MAX_VERTEX_UNIFORM_VECTORS.id);
    if (missing.length > 0) {
        Client.setErrorRedirect('hardware', 'fl=' + missing.join(',') + ',');
        return false;
    }

    if (!WebGLSupportQuery.isWebSocketsSupported()) missing.push(WebGLCapability.WEB_SOCKET.id);
    if (!WebGLSupportQuery.isRequestAnimationFrameSupported()) missing.push(WebGLCapability.ANIMATION_FRAME.id);
    if (!WebGLSupportQuery.isWebSocketsOnWebWorkersSupported()) missing.push(WebGLCapability.WORKER_WEB_SOCKET.id);
    if (!WebGLSupportQuery.isWebWorkersSupported()) missing.push(WebGLCapability.WEB_WORKER.id);
    if (!WebGLSupportQuery.isIndexedDBSupported() && !WebGLSupportQuery.isWebSQLSupported()) {
        if (!WebGLSupportQuery.isFileSystemSupported()) missing.push(WebGLCapability.FILE_SYSTEM.id);
        if (!WebGLSupportQuery.isBlobSupported() && !WebGLSupportQuery.isBlobBuilderSupported()) missing.push(WebGLCapability.BLOB.id);
    }
    if (!WebGLSupportQuery.isLocalStorageSupported()) missing.push(WebGLCapability.LOCAL_STORAGE.id);
    if (!WebGLSupportQuery.isSessionStorageSupported()) missing.push(WebGLCapability.SESSION_STORAGE.id);
    if (missing.length > 0) {
        Client.setErrorRedirect('html5', 'fl=' + missing.join(',') + ',&ct=' + clientType);
        return false;
    }
    return true;
}
