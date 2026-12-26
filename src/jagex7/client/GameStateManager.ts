import type { ViewCamera } from '../graphics/view/ViewCamera';
import type { InventoryManager } from '../game/runetek5/inventories/InventoryManager';
import type { ScriptRunner } from './clientscript/ScriptRunner';
import type { MapOverlayManager } from './draw/MapOverlayManager';
import type { InterfaceManager } from './interface/InterfaceManager';
import type { ClientWatch } from './logic/anticheat/ClientWatch';
import type { DelayedStateChange } from './logic/DelayedStateChange';
import type { MainLogicManager } from './logic/MainLogicManager';
import type { RelationshipManager } from './logic/social/RelationshipManager';
import type { AccountCreationManager } from './login/AccountCreationManager';
import type { LoginManager } from './login/LoginManager';
import type { MiniMenu } from './minimenu/MiniMenu';
import type { TransmissionManager } from './network/TransmissionManager';
import type { Js5Preloader } from '../js5/Js5Preloader';
import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import type { ServerDetails } from '../game/runetek5/network/ServerDetails';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { GameShell } from '../framework/baseapp/GameShell';
import { SoundSystem } from '../game/runetek5/audio/SoundSystem';
import { DrawDistanceOption } from '../game/runetek5/clientoptions/options/DrawDistanceOption';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { AudioDefaults } from '../game/runetek5/config/defaults/AudioDefaults';
import { DefaultsGroup } from '../game/runetek5/config/defaults/DefaultsGroup';
import { GraphicsDefaults } from '../game/runetek5/config/defaults/GraphicsDefaults';
import { MapDefaults } from '../game/runetek5/config/defaults/MapDefaults';
import { MiniMenuDefaults } from '../game/runetek5/config/defaults/MiniMenuDefaults';
import { SkillDefaults } from '../game/runetek5/config/defaults/SkillDefaults';
import { WearposDefaults } from '../game/runetek5/config/defaults/WearposDefaults';
import { VarContainerSparse } from '../game/runetek5/config/vartype/VarContainerSparse';
import { VarDomainType } from '../game/runetek5/config/vartype/constants/VarDomainType';
import { LODConstants } from '../game/runetek5/lod/LODConstants';
import { LODLevel } from '../game/runetek5/lod/LODLevel';
import { PlayerStat } from '../game/runetek5/player/PlayerStat';
import { PlayerStats } from '../game/runetek5/player/PlayerStats';
import { GamepadInput } from '../game/shared/framework/input/GamepadInput';
import { Keyboard } from '../game/shared/framework/input/Keyboard';
import { Mouse } from '../game/shared/framework/input/Mouse';
import { CoordFine } from '../game/shared/movement/CoordFine';
import { quat4 } from '../glMatrix/quat4';
import { ShaderManager } from '../graphics/runetek7/materials/shaders/ShaderManager';
import { ClientState } from './ClientState';
import { DeferredActionQueue } from './logic/DeferredActionQueue';
import { ClientVarDomain } from './logic/var/ClientVarDomain';
import { BrowserCallbacks } from './web/BrowserCallbacks';

// 858 obf: bootstrap.eh.x
let method_4138: () => void;
// 858 obf: bootstrap.eh.u
let method_4139: () => void;
// 858 obf: bootstrap.eh.c
let field_5084: Float64Array<ArrayBuffer>;
// 858 obf: bootstrap.eh.G
let method_4140: () => void;
// 858 obf: bootstrap.eh.o
let method_4141: () => void;
// 858 obf: bootstrap.eh.A
let method_4142: () => void;

// 858 obf: bootstrap.eh.y
let field_5085: {
    // 858 obf: bootstrap._ib
    configProvider: { service: () => void; getVarType: (arg0: unknown, arg1: number) => { getClientCode: () => number } };

    // 858 obf: bootstrap._qe
    getVarValueProvider: () =>
        { reset: () => void } | { service: () => number } | { getVarValue: (arg0: { getClientCode: () => unknown }) => number };
    // 858 obf: bootstrap._cml
    inventoryManager: typeof InventoryManager;
    // 858 obf: bootstrap._cqp
    field_2144: Js5Preloader;
    // 858 obf: bootstrap._bi
    js5ResourceProvider: typeof Js5ResourceProvider;

    // 858 obf: bootstrap._crt
    method_2814: (arg0: string) => void;
    // 858 obf: bootstrap._bg
    field_33: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; mainLogic: () => void };

    // 858 obf: bootstrap._cli
    getMainState: () => number;
    // 858 obf: bootstrap._cpd
    clientWatch: typeof ClientWatch;

    // 858 obf: bootstrap._cll
    getUserDetails: () => unknown;
    // 858 obf: bootstrap._cpb
    mainLogicManager: typeof MainLogicManager;

    // 858 obf: bootstrap._clj
    setMainState: (arg0: number) => void;
    // 858 obf: bootstrap._cof
    miniMenu: typeof MiniMenu;
    // 858 obf: bootstrap._cnd
    connectionManager: { mainLogic: () => void };
    // 858 obf: bootstrap._cob
    transmissionManager: typeof TransmissionManager;
    // 858 obf: bootstrap._cpt
    interfaceManager: typeof InterfaceManager;
    // 858 obf: bootstrap._cju
    loginManager$0: typeof LoginManager;
    // 858 obf: bootstrap._cmw
    accountCreationManager: typeof AccountCreationManager;
    // 858 obf: bootstrap._of
    scriptRunner: typeof ScriptRunner;
    // 858 obf: bootstrap._cpr
    mapOverlayManager: typeof MapOverlayManager;
    // 858 obf: bootstrap._cnr
    relationshipManager: typeof RelationshipManager;
    // 858 obf: bootstrap._clt
    field_2434: { mainLogic: () => void };

    // 858 obf: bootstrap._clx
    getOptions: () => unknown;
    // 858 obf: bootstrap._cmi
    sceneManager: {
        setMapDefaults: (arg0: MapDefaults | null) => void;
        getActiveWorld: () => { method_2043: () => void; method_2059: (arg0: unknown, arg1: unknown) => void };
    };
    // 858 obf: bootstrap._cny
    delayedStateChange: typeof DelayedStateChange;
    // 858 obf: bootstrap._clu
    method_2186: () => ServerDetails;
};
// 858 obf: bootstrap.eh.a
const field_5086 = 0;
// 858 obf: bootstrap.eh.r
const field_5087 = CoordFine();
// 858 obf: bootstrap.eh.g
let field_5088 = 0;

// 858 obf: bootstrap.eh.i
let field_5089: GraphicsDefaults | null = null;

// 858 obf: bootstrap.eh.E
let field_5090: MiniMenuDefaults | null = null;

// 858 obf: bootstrap.eh.n
let field_5091: SkillDefaults | null = null;

// 858 obf: bootstrap.eh.b
let field_5092: WearposDefaults | null = null;

// 858 obf: bootstrap.eh.C
let field_5093: AudioDefaults | null = null;

// 858 obf: bootstrap.eh.z
let field_5094: MapDefaults | null = null;

// 858 obf: bootstrap.eh.d
let field_5095: PlayerStats | null = null;

// 858 obf: bootstrap.eh.k
let field_5096: ClientVarDomain | null = null;

// 858 obf: bootstrap.eh.e
let field_5097: unknown = undefined;

// 858 obf: bootstrap.eh.j
const field_5099 = {
    // 858 obf: bootstrap.eh._jn
    ready(): boolean {
        return false;
    }
};

// 858 obf: bootstrap.eh.x
method_4138 = () => {
    if (!field_5085.js5ResourceProvider.indexReady(Js5Archive.JS5_DEFAULTS)) {
        return;
    }
    let var1 = true;
    if (field_5091 === null) {
        const var2 = field_5085.js5ResourceProvider.getFile(Js5Archive.JS5_DEFAULTS, DefaultsGroup.SKILL, 0, Js5FetchPriority.SHARED);
        if (var2 === null) {
            var1 = false;
        } else {
            field_5091 = new SkillDefaults({ data: var2 });
        }
    }
    {
        if (field_5089 === null) {
            const var3 = field_5085.js5ResourceProvider.getFile(
                Js5Archive.JS5_DEFAULTS,
                DefaultsGroup.GRAPHICS,
                0,
                Js5FetchPriority.SHARED
            );
            if (var3 === null) {
                var1 = false;
            } else {
                field_5089 = new GraphicsDefaults({ data: var3 });
            }
        }
        if (field_5090 === null) {
            const var4 = field_5085.js5ResourceProvider.getFile(
                Js5Archive.JS5_DEFAULTS,
                DefaultsGroup.MINIMENU,
                0,
                Js5FetchPriority.SHARED
            );
            if (var4 === null) {
                var1 = false;
            } else {
                field_5090 = new MiniMenuDefaults({ data: var4 });
            }
        }
        if (field_5092 === null) {
            const var5 = field_5085.js5ResourceProvider.getFile(Js5Archive.JS5_DEFAULTS, DefaultsGroup.WEARPOS, 0, Js5FetchPriority.SHARED);
            if (var5 === null) {
                var1 = false;
            } else {
                field_5092 = new WearposDefaults({ data: var5 });
            }
        }
        if (field_5093 === null) {
            const var6 = field_5085.js5ResourceProvider.getFile(Js5Archive.JS5_DEFAULTS, DefaultsGroup.AUDIO, 0, Js5FetchPriority.SHARED);
            if (var6 === null) {
                var1 = false;
            } else {
                field_5093 = new AudioDefaults({ data: var6 });
            }
        }
        if (field_5094 === null) {
            const var7 = field_5085.js5ResourceProvider.getFile(Js5Archive.JS5_DEFAULTS, DefaultsGroup.MAP, 0, Js5FetchPriority.SHARED);
            if (var7 === null) {
                var1 = false;
            } else {
                field_5094 = new MapDefaults({ data: var7 });
            }
        }
    }
    if (var1) {
        field_5095 = new PlayerStats({
            field_1686: field_5085,
            skillCount: field_5091!.getSkillCount()
        });
        {
            {
                method_4144((field_5085.getOptions() as { drawDistance: { getValue: () => unknown } }).drawDistance.getValue());
                field_5085.sceneManager.setMapDefaults(field_5094);
            }
            const var8 = document.getElementById('loadingImage');
            if (var8 !== null) {
                var8.style.display = 'none';
                const var9 = document.getElementById(GameShell.method_865());
                var9!.style.display = 'block';
            }
        }
        field_5085.setMainState(ClientState.PREPARE_LOGIN);
    }
};

// 858 obf: bootstrap.eh.u
method_4139 = (): void => {
    let var1 = (
        field_5085.getVarValueProvider() as (
            { reset: () => void } | { service: () => number } | { getVarValue: (arg0: { getClientCode: () => unknown }) => number }
        ) & { service: () => number }
    ).service();
    while (var1 !== -1) {
        method_4143(var1);
        field_5085.transmissionManager.method_2377(var1);
        var1 = (
            field_5085.getVarValueProvider() as (
                { reset: () => void } | { service: () => number } | { getVarValue: (arg0: { getClientCode: () => unknown }) => number }
            ) & { service: () => number }
        ).service();
    }
    field_5085.delayedStateChange.mainLogic();
};

// 858 obf: bootstrap.eh.F
const method_4143 = (arg0: number) => {
    {
        const var1 = field_5085.configProvider.getVarType(VarDomainType.PLAYER, arg0);
        const var2 = var1.getClientCode();
        if (var2 === 0) {
            return;
        }
        const var3 = (
            field_5085.getVarValueProvider() as (
                { reset: () => void } | { service: () => number } | { getVarValue: (arg0: { getClientCode: () => unknown }) => number }
            ) & { getVarValue: (arg0: { getClientCode: () => number }) => number }
        ).getVarValue(var1);
        if (var2 === 5) {
            (field_5085.getOptions() as { method_1033: (arg0: boolean) => void }).method_1033(var3 !== 0);
        }
        if (var2 === 6) {
            field_5089!.method_2184(var3 === 0);
        }
    }
};

// 858 obf: bootstrap.eh.s
const method_4144 = (arg0: unknown): void => {
    {
        const var1 = field_5085.getOptions();
        let var2: number;
        const selector = arg0;
        if (selector === DrawDistanceOption.MIN) {
            var2 = LODLevel.MAX;
        } else if (selector === DrawDistanceOption.LOW) {
            var2 = LODLevel.HIGH;
        } else if (selector === DrawDistanceOption.MEDIUM) {
            var2 = LODLevel.MEDIUM;
        } else if (selector === DrawDistanceOption.HIGH) {
            var2 = LODLevel.LOW;
        } else if (selector === DrawDistanceOption.MAX) {
            var2 = LODLevel.MIN;
        } else {
            throw new Error('899 ' + arg0);
        }
        (
            var1 as {
                drawDistance: {
                    setValue: (
                        arg0: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; mainLogic: () => void },
                        arg1: unknown,
                        arg2: unknown
                    ) => void;
                };
            }
        ).drawDistance.setValue(field_5085.field_33, field_5085.mainLogicManager.method_1433(), arg0);
        if (LODConstants.method_1396() === -1 || LODConstants.method_1396() <= var2) {
            LODConstants.method_1395(var2);
        }
        const var3 = field_5085.mainLogicManager.method_2343();
        if (var3.ready()) {
            var3.method_2299(field_5084);
            const var4 = field_5085.sceneManager.getActiveWorld();
            if (var4 !== null) {
                var4.method_2043();
                var3.method_2293();
                var4.method_2059(var3.getNear(), var3.getDistanceForLOD());
            }
        }
        (var1 as { method_1034: () => void }).method_1034();
        field_5085.clientWatch.setDetailsTransmitted(false);
    }
};

// 858 obf: bootstrap.eh.q
// 858 obf: bootstrap.eh
export class GameStateManager {
    private constructor() {}

    // 858 obf: bootstrap.eh._cas
    static method_1634(): number {
        return field_5088;
    }

    // 858 obf: bootstrap.eh._cau
    static getGraphicsDefaults(): GraphicsDefaults | null {
        return field_5089;
    }

    // 858 obf: bootstrap.eh._caw
    static getMiniMenuDefaults(): MiniMenuDefaults | null {
        return field_5090;
    }

    // 858 obf: bootstrap.eh._cay
    static getSkillDefaults(): SkillDefaults | null {
        return field_5091;
    }

    // 858 obf: bootstrap.eh._cba
    static getWearposDefaults(): WearposDefaults | null {
        return field_5092;
    }

    // 858 obf: bootstrap.eh._cbc
    static getAudioDefaults(): AudioDefaults | null {
        return field_5093;
    }

    // 858 obf: bootstrap.eh._cbd
    static getMapDefaults(): MapDefaults | null {
        return field_5094;
    }

    // 858 obf: bootstrap.eh._cbf
    static getPlayerStats(): PlayerStats | null {
        return field_5095;
    }

    // 858 obf: bootstrap.eh._cbh
    static method_2603(): ClientVarDomain | null {
        return field_5096;
    }

    // 858 obf: bootstrap.eh._cbj
    static method_2574(): unknown {
        return field_5097;
    }

    // 858 obf: bootstrap.eh._cbk
    static method_2786(): void {
        field_5097 = undefined;
    }

    // 858 obf: bootstrap.eh._cbl
    static method_2787(): void {
        if (field_5097 === undefined) {
            field_5097 = VarContainerSparse();
        }
    }

    // 858 obf: bootstrap.eh._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._ib
        configProvider: { service: () => void; getVarType: (arg0: unknown, arg1: number) => { getClientCode: () => number } };

        // 858 obf: bootstrap._qe
        getVarValueProvider: () =>
            { reset: () => void } | { service: () => number } | { getVarValue: (arg0: { getClientCode: () => unknown }) => number };
        // 858 obf: bootstrap._cml
        inventoryManager: typeof InventoryManager;
        // 858 obf: bootstrap._cqp
        field_2144: Js5Preloader;
        // 858 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;

        // 858 obf: bootstrap._crt
        method_2814: (arg0: string) => void;
        // 858 obf: bootstrap._bg
        field_33: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; mainLogic: () => void };

        // 858 obf: bootstrap._cli
        getMainState: () => number;
        // 858 obf: bootstrap._cpd
        clientWatch: typeof ClientWatch;

        // 858 obf: bootstrap._cll
        getUserDetails: () => unknown;
        // 858 obf: bootstrap._cpb
        mainLogicManager: typeof MainLogicManager;

        // 858 obf: bootstrap._clj
        setMainState: (arg0: number) => void;
        // 858 obf: bootstrap._cof
        miniMenu: typeof MiniMenu;
        // 858 obf: bootstrap._cnd
        connectionManager: { mainLogic: () => void };
        // 858 obf: bootstrap._cob
        transmissionManager: typeof TransmissionManager;
        // 858 obf: bootstrap._cpt
        interfaceManager: typeof InterfaceManager;
        // 858 obf: bootstrap._cju
        loginManager$0: typeof LoginManager;
        // 858 obf: bootstrap._cmw
        accountCreationManager: typeof AccountCreationManager;
        // 858 obf: bootstrap._of
        scriptRunner: typeof ScriptRunner;
        // 858 obf: bootstrap._cpr
        mapOverlayManager: typeof MapOverlayManager;
        // 858 obf: bootstrap._cnr
        relationshipManager: typeof RelationshipManager;
        // 858 obf: bootstrap._clt
        field_2434: { mainLogic: () => void };

        // 858 obf: bootstrap._clx
        getOptions: () => unknown;
        // 858 obf: bootstrap._cmi
        sceneManager: {
            setMapDefaults: (arg0: MapDefaults | null) => void;
            getActiveWorld: () => { method_2043: () => void; method_2059: (arg0: unknown, arg1: unknown) => void };
        };
        // 858 obf: bootstrap._cny
        delayedStateChange: typeof DelayedStateChange;
        // 858 obf: bootstrap._clu
        method_2186: () => ServerDetails;
    }): void {
        field_5085 = arg0;
    }

    // 858 obf: bootstrap.eh._cbq
    static changeMainState(arg0: unknown, arg1: number): void {
        const var1 = field_5095!.getPlayerStatList();
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = new PlayerStat({
                skill: field_5091!.getSkill(var2),
                fineXP: false
            });
            var1[var2] = var3;
        }
        if (arg1 === ClientState.LOGINSCREEN || arg1 === ClientState.LOBBY) {
            field_5096 = (
                ClientVarDomain as ((arg0: {
                    field_1686: {
                        // 858 obf: bootstrap._ib
                        configProvider: {
                            service: () => void;
                            getVarType: (arg0: unknown, arg1: number) => { getClientCode: () => number };
                        };

                        // 858 obf: bootstrap._qe
                        getVarValueProvider: () =>
                            | { reset: () => void }
                            | { service: () => number }
                            | { getVarValue: (arg0: { getClientCode: () => unknown }) => number };
                        // 858 obf: bootstrap._cml
                        inventoryManager: { reset: () => void };
                        // 858 obf: bootstrap._cqp
                        field_2144: { method_2177: (arg0: number) => void; service: () => void; method_1226: () => void };
                        // 858 obf: bootstrap._bi
                        js5ResourceProvider: typeof Js5ResourceProvider;

                        // 858 obf: bootstrap._crt
                        method_2814: (arg0: string) => void;
                        // 858 obf: bootstrap._bg
                        field_33: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; mainLogic: () => void };

                        // 858 obf: bootstrap._cli
                        getMainState: () => number;
                        // 858 obf: bootstrap._cpd
                        clientWatch: { method_2584: () => void; mainLogic: () => void; setDetailsTransmitted: (arg0: boolean) => void };

                        // 858 obf: bootstrap._cll
                        getUserDetails: () => unknown;
                        // 858 obf: bootstrap._cpb
                        mainLogicManager: {
                            method_2343: () => unknown;
                            mainLogic: (arg0: number) => void;
                            method_1433: () => unknown;
                            method_2337: () => unknown;
                            method_2339: () => ViewCamera;
                        };

                        // 858 obf: bootstrap._clj
                        setMainState: (arg0: number) => void;
                        // 858 obf: bootstrap._cof
                        miniMenu: { isOpen: () => unknown; reset: () => void; mainLogic: () => void };
                        // 858 obf: bootstrap._cnd
                        connectionManager: { mainLogic: () => void };
                        // 858 obf: bootstrap._cob
                        transmissionManager: { mainLogic: (arg0: number) => void; method_2377: (arg0: number) => void };
                        // 858 obf: bootstrap._cpt
                        interfaceManager: { mainLogic: () => void };
                        // 858 obf: bootstrap._cju
                        loginManager$0: { mainLogic: () => void };
                        // 858 obf: bootstrap._cmw
                        accountCreationManager: { mainLogic: () => void };
                        // 858 obf: bootstrap._of
                        scriptRunner: { mainLogic: () => void };
                        // 858 obf: bootstrap._cpr
                        mapOverlayManager: { mainLogic: () => void };
                        // 858 obf: bootstrap._cnr
                        relationshipManager: { mainLogic: () => void };
                        // 858 obf: bootstrap._clt
                        field_2434: { mainLogic: () => void };

                        // 858 obf: bootstrap._clx
                        getOptions: () => unknown;
                        // 858 obf: bootstrap._cmi
                        sceneManager: {
                            setMapDefaults: (arg0: MapDefaults | null) => void;
                            getActiveWorld: () => { method_2043: () => void; method_2059: (arg0: unknown, arg1: unknown) => void };
                        };
                        // 858 obf: bootstrap._cny
                        delayedStateChange: { mainLogic: () => void };
                        // 858 obf: bootstrap._clu
                        method_2186: () => ServerDetails;
                    };
                    configProvider: { service: () => void; getVarType: (arg0: unknown, arg1: number) => { getClientCode: () => number } };
                }) => ClientVarDomain) &
                    typeof ClientVarDomain
            )({
                field_1686: field_5085,
                configProvider: field_5085.configProvider
            });
        }
        if (arg1 === ClientState.field_1586 || arg1 === ClientState.SWITCHWORLD) {
            field_5096!.method_2811();
        }
        (
            field_5085.getVarValueProvider() as (
                { reset: () => void } | { service: () => number } | { getVarValue: (arg0: { getClientCode: () => unknown }) => number }
            ) & { reset: () => void }
        ).reset();
        {
            field_5085.inventoryManager.reset();
        }
        {
            BrowserCallbacks.method_2704();
        }
        let var4: number | undefined;
        const var5 = (
            globalThis as typeof globalThis & {
                // 858 obf: bootstrap._kkt
                field_29: boolean;
            }
        ).field_29;
        if (!var5 || arg1 === ClientState.GAME) {
            var4 = 0;
        } else if (arg1 === ClientState.LOGINSCREEN || arg1 === ClientState.LOBBY || arg1 === ClientState.ACCOUNT_CREATION) {
            var4 = 50;
        }

        (field_5085.field_2144.method_2177 as ((arg0: typeof var4) => void) & typeof field_5085.field_2144.method_2177)(var4);
        if (field_5096 !== null) {
            field_5096.method_2812();
        }
    }

    // 858 obf: bootstrap.eh._rv
    static mainLogic(): void {
        let var1: unknown;

        field_5085.js5ResourceProvider.service();
        field_5085.field_2144.service();
        if (field_5085.js5ResourceProvider.method_1043() > 3) {
            if (window.location.protocol !== 'https:') {
                window.parent.location.href = 'https:' + window.parent.location.href.substring(window.parent.location.protocol.length);
            } else {
                field_5085.method_2814('js5connect');
            }
            GameShell.method_863();
            return;
        }
        {
            const var2 = field_5085.field_33.getCanvasWidth();
            const var3 = field_5085.field_33.getCanvasHeight();
            field_5085.field_33.mainLogic();
            const var4 = field_5085.field_33.getCanvasWidth();
            const var5 = field_5085.field_33.getCanvasHeight();
            if (field_5085.getMainState() === ClientState.GAME && (var4 !== var2 || var5 !== var3)) {
                field_5085.clientWatch.method_2584();
            }
        }
        field_5085.configProvider.service();
        {
            if (field_5085.getUserDetails() !== undefined) {
                const var6 = (field_5085.getUserDetails() as { getPlayer: () => unknown }).getPlayer();
                if (var6 !== undefined) {
                    (var6 as typeof var6 & { method_1902: (arg0: CoordFine) => void }).method_1902(field_5087);
                }
            }
            var1 = true ? (var1 = field_5085.mainLogicManager.method_2343()) : {};
            (
                SoundSystem.service as ((arg0: typeof var1, arg1: typeof field_5087) => ReturnType<typeof SoundSystem.service>) &
                    typeof SoundSystem.service
            )(var1, field_5087);
        }
        if (field_5085.getMainState() === ClientState.STARTUP) {
            method_4138();
        } else if (field_5085.getMainState() === ClientState.PREPARE_LOGIN) {
            field_5085.setMainState(ClientState.LOGINSCREEN);
        } else {
            {
                if (!field_5085.miniMenu.isOpen()) {
                    field_5085.miniMenu.reset();
                }
            }
            field_5085.connectionManager.mainLogic();
            method_4139();
            if (field_5085.getMainState() === ClientState.GAME) {
                field_5096!.service();
            }
            field_5085.transmissionManager.mainLogic(field_5088);
            {
                {
                    field_5085.mainLogicManager.mainLogic(field_5088);
                }
                field_5085.interfaceManager.mainLogic();
                field_5085.miniMenu.mainLogic();
            }
            field_5085.loginManager$0.mainLogic();
            field_5085.accountCreationManager.mainLogic();
            field_5085.scriptRunner.mainLogic();
            {
                field_5085.clientWatch.mainLogic();
                field_5085.mapOverlayManager.mainLogic();
                method_4140();
                method_4141();
                method_4142();
            }
            {
                Mouse.method_858();
            }
            field_5085.relationshipManager.mainLogic();
            if (field_5085.field_2434 !== undefined) {
                field_5085.field_2434.mainLogic();
            }
            {
                if (field_5085.getMainState() === ClientState.LOGINSCREEN) {
                    if (field_5088 % 15e3 === 0) {
                        BrowserCallbacks.method_2704();
                    }
                }
            }
            {
                if (field_5093 !== undefined) {
                    if (field_5085.getMainState() === ClientState.LOGINSCREEN || field_5085.getMainState() === ClientState.LOBBY || field_5085.getMainState() === ClientState.ACCOUNT_CREATION) {
                        const var7 = field_5093!.method_2808();
                        SoundSystem.playSong(var7, true);
                    }
                }
            }
        }

        if (field_5085.getMainState() !== ClientState.GAME) {
            GameShell.method_870(true);
        }
        {
            if (ShaderManager.isShaderDeferred() || ShaderManager.isPreloadingShaders()) {
                GameShell.method_870(false);
            }
        }
        if (field_5085.getMainState() === ClientState.GAME) {
            DeferredActionQueue.service();
        }
        field_5088++;
    }

    // 858 obf: bootstrap.eh._cbw
    static readonly method_2585: (arg0: unknown) => void = method_4144;
}

// 858 obf: bootstrap.eh.h
const field_5100 = quat4.create();
// 858 obf: bootstrap.eh.m
const field_5101 = quat4.create();
// 858 obf: bootstrap.eh.c
field_5084 = new Float64Array(3);

// 858 obf: bootstrap.eh.v
const method_4145 = (arg0: unknown): void => {
    const var1 = field_5085.getOptions();
    (var1 as { field_817: { setValue: (arg0: unknown) => void } }).field_817.setValue(arg0);
    Js5Archive.method_378(arg0);
    field_5085.js5ResourceProvider.method_384();
    (var1 as { method_1034: () => void }).method_1034();
    field_5085.clientWatch.setDetailsTransmitted(false);
    field_5085.field_2144.method_1226();
};
{
    method_4140 = (): void => {
        const var1 = field_5085.getOptions();
        if (field_5085.mainLogicManager.method_2337()) {
            const var2 = field_5085.mainLogicManager.method_2339();
            var2.method_917(field_5100);
            quat4.conjugate(field_5100);
            let var3 = 300;
            if (Keyboard.method_660()) {
                var3 = 1e4;
            }
            if (Keyboard.isKeyHeld(33)) {
                field_5084[0] = 0;
                field_5084[1] = 0;
                field_5084[2] = var3;
                quat4.multiplyVec3(field_5100, field_5084);
                (var2 as typeof var2 & { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_5084);
            } else if (Keyboard.isKeyHeld(49)) {
                field_5084[0] = 0;
                field_5084[1] = 0;
                field_5084[2] = -var3;
                quat4.multiplyVec3(field_5100, field_5084);
                (var2 as typeof var2 & { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_5084);
            } else if (Keyboard.isKeyHeld(48)) {
                field_5084[0] = -var3;
                field_5084[1] = 0;
                field_5084[2] = 0;
                quat4.multiplyVec3(field_5100, field_5084);
                (var2 as typeof var2 & { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_5084);
            } else if (Keyboard.isKeyHeld(50)) {
                field_5084[0] = var3;
                field_5084[1] = 0;
                field_5084[2] = 0;
                quat4.multiplyVec3(field_5100, field_5084);
                (var2 as typeof var2 & { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_5084);
            } else if (Keyboard.isKeyHeld(32)) {
                field_5084[0] = 0;
                field_5084[1] = var3;
                field_5084[2] = 0;
                (var2 as typeof var2 & { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_5084);
            } else if (Keyboard.isKeyHeld(64)) {
                field_5084[0] = 0;
                field_5084[1] = -var3;
                field_5084[2] = 0;
                (var2 as typeof var2 & { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_5084);
            }
        }
    };

    method_4141 = (): void => {
        if (field_5085.mainLogicManager.method_2337()) {
            if (Mouse.method_854(Mouse.field_912)) {
                const var1 = field_5085.mainLogicManager.method_2339();
                var1.method_917(field_5100);
                const var2 = Mouse.method_859();
                field_5084[0] = 1;
                field_5084[1] = 0;
                field_5084[2] = 0;
                quat4.fromAngleAxis(field_5084, -var2.y / 100, field_5101);
                quat4.multiply(field_5101, field_5100, field_5100);
                field_5084[0] = 0;
                field_5084[1] = 1;
                field_5084[2] = 0;
                quat4.multiplyVec3(field_5100, field_5084);
                quat4.fromAngleAxis(field_5084, -var2.x / 100, field_5101);
                quat4.multiply(field_5101, field_5100, field_5100);
                quat4.normalize(field_5100);
                var1.setOrientation(field_5100);
            }
        }
    };

    method_4142 = (): void => {
        const var1 = GamepadInput.method_845();
        if (field_5085.mainLogicManager.method_2337()) {
            const var2 = field_5085.mainLogicManager.method_2339();
            var2.method_917(field_5100);
            quat4.conjugate(field_5100);
            let var3 = 50;
            if (GamepadInput.method_848(GamepadInput.field_869)) {
                var3 = 10;
            }
            if (GamepadInput.method_848(GamepadInput.field_870)) {
                var3 = 200;
            }
            const var4 = GamepadInput.method_847(GamepadInput.field_861);
            const var5 = GamepadInput.method_847(GamepadInput.field_862);
            if ((var4 as number) > var1 || (var4 as number) < -var1 || (var5 as number) > var1 || (var5 as number) < -var1) {
                field_5084[0] = 0;
                field_5084[1] = 0;
                field_5084[2] = (var5 as number) * var3;
                quat4.multiplyVec3(field_5100, field_5084);
                (var2 as typeof var2 & { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_5084);
                field_5084[0] = (var4 as number) * var3;
                field_5084[1] = 0;
                field_5084[2] = 0;
                quat4.multiplyVec3(field_5100, field_5084);
                (var2 as typeof var2 & { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_5084);
            }
            if (GamepadInput.method_846(GamepadInput.field_877)) {
                field_5084[0] = 0;
                field_5084[1] = var3;
                field_5084[2] = 0;
                (var2 as typeof var2 & { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_5084);
            }
            if (GamepadInput.method_846(GamepadInput.field_878)) {
                field_5084[0] = 0;
                field_5084[1] = -var3;
                field_5084[2] = 0;
                (var2 as typeof var2 & { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_5084);
            }
            const var6 = GamepadInput.method_847(GamepadInput.field_863);
            const var7 = GamepadInput.method_847(GamepadInput.field_864);
            if ((var6 as number) > var1 || (var6 as number) < -var1 || (var7 as number) > var1 || (var7 as number) < -var1) {
                var2.method_917(field_5100);
                field_5084[0] = 1;
                field_5084[1] = 0;
                field_5084[2] = 0;
                quat4.fromAngleAxis(field_5084, -var7 / 100, field_5101);
                quat4.multiply(field_5101, field_5100, field_5100);
                field_5084[0] = 0;
                field_5084[1] = 1;
                field_5084[2] = 0;
                quat4.multiplyVec3(field_5100, field_5084);
                quat4.fromAngleAxis(field_5084, -var6 / 100, field_5101);
                quat4.multiply(field_5101, field_5100, field_5100);
                var2.setOrientation(field_5100);
            }
        }
    };
}
