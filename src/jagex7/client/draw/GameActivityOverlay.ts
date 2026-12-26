import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { FontProvider } from './FontProvider';
import type { AssetBuilder } from '../../game/runetek5/assetbuilder/AssetBuilder';
import type { AssetBuilder2 } from '../../game/runetek5/assetbuilder/AssetBuilder2';
import type { GameStateManager } from '../GameStateManager';
import type { InterfaceManager } from '../interface/InterfaceManager';
import type { EffectState } from '../../graphics/runetek7/effects/EffectState';
import type { Packet } from '../../bytepacking/Packet';
import { DebugMonitor } from '../../core/debug/DebugMonitor';
import { LocalisedText } from '../../core/stringtools/LocalisedText';
import { GraphicsAutoSetup } from '../../game/runetek5/clientoptions/GraphicsAutoSetup';
import { MessageBox } from '../../game/runetek5/load/MessageBox';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { RenderResourceTracker } from '../../graphics/runetek7/RenderResourceTracker';
import { EffectManager } from '../../graphics/runetek7/effects/EffectManager';
import { ShaderManager } from '../../graphics/runetek7/materials/shaders/ShaderManager';
import { DeferredActionQueue } from '../logic/DeferredActionQueue';
import { HardCodedSprites } from './HardCodedSprites';

// 858 obf: bootstrap.blf.a
let field_5284: {
    // 858 obf: bootstrap._bg
    field_33: {
        field_930: unknown;
        mainDraw: () => void;
        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_1001: () => void;
        getDebugEvents: () => unknown;
        clearDebugEvents: () => void;
        getEnabledVAttArrCount: () => string;
        getDisabledVAttArrCount: () => string;
        method_508: () => string;
        method_524: () => string;
        method_1007: () => string;
        method_1006: () => string;
        method_1005: () => string;
        method_500: () => string;
        getActiveBatchesCount: () => string;
        getTotalBatchesCount: () => string;
        getTrianglesCount: () => string;
        getTexBindsCount: () => string;
    };
    // 858 obf: bootstrap._bi
    js5ResourceProvider: unknown;
    // 858 obf: bootstrap._cmh
    field_1582: unknown;

    // 858 obf: bootstrap._clx
    getOptions: () =>
        | { field_1067: { getValue: () => number } }
        | {
              method_1038: (
                  arg0: {
                      field_930: unknown;
                      mainDraw: () => unknown;
                      setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                      getCanvasWidth: () => number;
                      getCanvasHeight: () => number;
                      setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                      method_1001: () => unknown;
                      getDebugEvents: () => unknown;
                      clearDebugEvents: () => unknown;
                      getEnabledVAttArrCount: () => number;
                      getDisabledVAttArrCount: () => number;
                      method_508: () => number;
                      method_524: () => number;
                      method_1007: () => number;
                      method_1006: () => number;
                      method_1005: () => number;
                      method_500: () => number;
                      getActiveBatchesCount: () => number;
                      getTotalBatchesCount: () => number;
                      getTrianglesCount: () => number;
                      getTexBindsCount: () => number;
                  },
                  arg1: unknown
              ) => void;
          };
    // 858 obf: bootstrap._cmc
    field_1194: typeof AssetBuilder;
    // 858 obf: bootstrap._cme
    field_1777: { service: () => void };
    // 858 obf: bootstrap._cpb
    mainLogicManager: {
        method_1432: (arg0: number, arg1: unknown) => void;
        method_1433: () => EffectState;
        method_2348: () => boolean;
        method_2188: () => string;
    };
    // 858 obf: bootstrap._bxu
    field_1434: typeof GameStateManager;
    // 858 obf: bootstrap._cmi
    sceneManager: { getActiveWorld: () => { method_1433: () => unknown } };
    // 858 obf: bootstrap.clientParameters
    clientParameters: { LANG: { value: { id: number } } };
    // 858 obf: bootstrap._cnd
    connectionManager: {
        getWorldConnection: () => {
            createGameMessage: (arg0: unknown) => { packet: unknown };
            sendClientMessage: (arg0: { packet: unknown }) => void;
        };
    };
    // 858 obf: bootstrap._cpt
    interfaceManager: typeof InterfaceManager;
    // 858 obf: bootstrap._cpn
    debugTopBar: { method_2799: () => boolean; method_2800: (arg0: unknown) => void };
};
// 858 obf: bootstrap.blf.d
let field_5285: unknown;
// 858 obf: bootstrap.blf.c
let field_5286 = 0;
// 858 obf: bootstrap.blf.g
let field_5287 = false;

// 858 obf: bootstrap.blf.i
const method_4200 = (arg0: {
    createGameMessage: (arg0: unknown) => {
        packet: Packet;
    };
    sendClientMessage: (arg0: { packet: Packet }) => void;
}): void => {
    DeferredActionQueue.method_2794({
        // 858 obf: bootstrap.blf._ybo
        method_2795(): void {
            const var1 = arg0.createGameMessage(ClientProt.AUTO_SETUP_HTML5_RESULT);
            var1.packet.p1_alt3((field_5284.getOptions() as { field_1067: { getValue: () => number } }).field_1067.getValue());
            var1.packet.p1_alt1(Math.min(Math.floor(GraphicsAutoSetup.method_971(GraphicsAutoSetup.FXAA)), 255));
            var1.packet.p1_alt1(Math.min(Math.floor(GraphicsAutoSetup.method_971(GraphicsAutoSetup.field_954)), 255));
            var1.packet.p1_alt1(Math.min(Math.floor(GraphicsAutoSetup.method_971(GraphicsAutoSetup.field_953)), 255));
            var1.packet.p1_alt2(Math.min(Math.floor(GraphicsAutoSetup.method_971(GraphicsAutoSetup.field_952)), 255));
            var1.packet.p2_alt2(Math.min(Math.floor(GraphicsAutoSetup.method_971(GraphicsAutoSetup.field_955)), 65535));
            var1.packet.p1_alt3(Math.min(Math.floor(GraphicsAutoSetup.method_971(GraphicsAutoSetup.field_951)), 255));
            var1.packet.p1_alt1(Math.min(Math.floor(GraphicsAutoSetup.method_971(GraphicsAutoSetup.field_345)), 255));
            arg0.sendClientMessage(var1);
        }
    });
};

// 858 obf: bootstrap.blf.e
// 858 obf: bootstrap.blf
export class GameActivityOverlay {
    private constructor() {}

    // 858 obf: bootstrap.blf._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._bg
        field_33: {
            field_930: unknown;
            mainDraw: () => void;
            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
            method_1001: () => void;
            getDebugEvents: () => unknown;
            clearDebugEvents: () => void;
            getEnabledVAttArrCount: () => string;
            getDisabledVAttArrCount: () => string;
            method_508: () => string;
            method_524: () => string;
            method_1007: () => string;
            method_1006: () => string;
            method_1005: () => string;
            method_500: () => string;
            getActiveBatchesCount: () => string;
            getTotalBatchesCount: () => string;
            getTrianglesCount: () => string;
            getTexBindsCount: () => string;
        };
        // 858 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 858 obf: bootstrap._cmh
        field_1582: typeof FontProvider;

        // 858 obf: bootstrap._clx
        getOptions: () =>
            | { field_1067: { getValue: () => number } }
            | {
                  method_1038: (
                      arg0: {
                          field_930: unknown;
                          mainDraw: () => unknown;
                          setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                          getCanvasWidth: () => number;
                          getCanvasHeight: () => number;
                          setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown;
                          method_1001: () => unknown;
                          getDebugEvents: () => unknown;
                          clearDebugEvents: () => unknown;
                          getEnabledVAttArrCount: () => number;
                          getDisabledVAttArrCount: () => number;
                          method_508: () => number;
                          method_524: () => number;
                          method_1007: () => number;
                          method_1006: () => number;
                          method_1005: () => number;
                          method_500: () => number;
                          getActiveBatchesCount: () => number;
                          getTotalBatchesCount: () => number;
                          getTrianglesCount: () => number;
                          getTexBindsCount: () => number;
                      },
                      arg1: unknown
                  ) => void;
              };
        // 858 obf: bootstrap._cmc
        field_1194: typeof AssetBuilder;
        // 858 obf: bootstrap._cme
        field_1777: AssetBuilder2;
        // 858 obf: bootstrap._cpb
        mainLogicManager: {
            method_1432: (arg0: number, arg1: unknown) => void;
            method_1433: () => EffectState;
            method_2348: () => boolean;
            method_2188: () => string;
        };
        // 858 obf: bootstrap._bxu
        field_1434: typeof GameStateManager;
        // 858 obf: bootstrap._cmi
        sceneManager: { getActiveWorld: () => { method_1433: () => unknown } };
        // 858 obf: bootstrap.clientParameters
        clientParameters: { LANG: { value: { id: number } } };
        // 858 obf: bootstrap._cnd
        connectionManager: {
            getWorldConnection: () => {
                createGameMessage: (arg0: unknown) => { packet: unknown };
                sendClientMessage: (arg0: { packet: unknown }) => void;
            };
        };
        // 858 obf: bootstrap._cpt
        interfaceManager: typeof InterfaceManager;
        // 858 obf: bootstrap._cpn
        debugTopBar: { method_2799: () => boolean; method_2800: (arg0: unknown) => void };
    }): void {
        field_5284 = arg0;
        {
            field_5285 = field_5284.field_33.field_930;
            (HardCodedSprites.method_7 as ((arg0: typeof field_5284) => void) & typeof HardCodedSprites.method_7)(field_5284);
            (MessageBox.method_7 as ((arg0: unknown, arg1: unknown, arg2: unknown) => void) & typeof MessageBox.method_7)(
                field_5284.field_33,
                field_5284.js5ResourceProvider,
                field_5284.field_1582
            );
        }
    }

    // 858 obf: bootstrap.blf._il
    static mainDraw(): void {
        {
            HardCodedSprites.mainDraw();
            field_5284.field_33.mainDraw();
            field_5284.field_33.setViewport(0, 0, field_5284.field_33.getCanvasWidth(), field_5284.field_33.getCanvasHeight());
            field_5284.field_33.setClipping(0, 0, field_5284.field_33.getCanvasWidth(), field_5284.field_33.getCanvasHeight());
            {
                field_5284.field_1194.service();
                field_5284.field_1777.service();
                field_5284.mainLogicManager.method_1432(field_5286, field_5284.field_1434.method_1634());
                const var1 = field_5284.sceneManager.getActiveWorld();
                if (var1 !== null) {
                    EffectManager.method_449(var1.method_1433() as EffectState);
                }
                if (GraphicsAutoSetup.isAutoSetupRunning()) {
                    field_5287 = true;
                    MessageBox.method_907(MessageBox.field_935, LocalisedText.field_604[field_5284.clientParameters.LANG.value.id]);
                    GraphicsAutoSetup.mainDraw();
                } else {
                    if (field_5287) {
                        MessageBox.method_908(MessageBox.field_935);
                        (field_5284.getOptions() as { method_1038: (arg0: unknown, arg1: unknown) => void }).method_1038(
                            field_5284.field_33,
                            field_5284.mainLogicManager.method_1433()
                        );
                        (
                            method_4200 as ((arg0: {
                                createGameMessage: (arg0: unknown) => { packet: unknown };
                                sendClientMessage: (arg0: { packet: unknown }) => void;
                            }) => void) &
                                typeof method_4200
                        )(field_5284.connectionManager.getWorldConnection());
                        field_5287 = false;
                    }
                    field_5284.interfaceManager.mainDraw(field_5286);
                }
                if (field_5284.mainLogicManager.method_2348()) {
                    MessageBox.method_907(
                        MessageBox.field_932,
                        LocalisedText._PRELOADING_WORLD[field_5284.clientParameters.LANG.value.id] +
                            field_5284.mainLogicManager.method_2188() +
                            '%'
                    );
                } else {
                    MessageBox.method_908(MessageBox.field_932);
                }
                if (ShaderManager.isPreloadingShaders()) {
                    MessageBox.method_907(
                        MessageBox.field_933,
                        LocalisedText._PRELOADING_SHADERS[field_5284.clientParameters.LANG.value.id] + ShaderManager.method_189() + '%'
                    );
                } else {
                    MessageBox.method_908(MessageBox.field_933);
                }
                if (ShaderManager.showShaderProgress()) {
                    MessageBox.method_907(MessageBox.field_934, LocalisedText._LOADING_SHADERS[field_5284.clientParameters.LANG.value.id]);
                } else {
                    MessageBox.method_908(MessageBox.field_934);
                }
                MessageBox.mainDraw();
                GameActivityOverlay.#method_4201();
            }
            field_5284.field_33.method_1001();
            field_5286++;
            {
                if (field_5284.debugTopBar.method_2799()) {
                    field_5284.debugTopBar.method_2800(field_5284.field_33.getDebugEvents());
                }
                field_5284.field_33.clearDebugEvents();
            }
        }
    }

    // 858 obf: bootstrap.blf.j
    static #method_4201(): void {
        {
            const var1 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('gameactivity');
            if (var1 !== null && field_5286 % 20 === 0) {
                const var2 = RenderResourceTracker.getStats();
                const var3 =
                    'Tex:' +
                    Math.floor(var2.texMemoryUsage / 1024 / 1024) +
                    ' (' +
                    Math.floor(var2.field_256 / 1024 / 1024) +
                    ',' +
                    Math.floor(var2.field_257 / 1024 / 1024) +
                    ')';
                const var4 =
                    'VBO:' +
                    Math.floor(var2.vboMemoryUsage / 1024 / 1024) +
                    ' (' +
                    Math.floor(var2.field_258 / 1024 / 1024) +
                    ',' +
                    Math.floor(var2.field_259 / 1024 / 1024) +
                    ',' +
                    Math.floor(var2.field_260 / 1024 / 1024) +
                    ')';
                const var5 = 'FBO:' + Math.floor(var2.fboMemoryUsage / 1024 / 1024) + ' (' + var2.allocatedFramebufferCount + ')';
                const var6 =
                    ' VAttArr: ' +
                    field_5284.field_33.getEnabledVAttArrCount() +
                    ' enabled, ' +
                    field_5284.field_33.getDisabledVAttArrCount() +
                    ' disabled';
                const var7 = ' OnCard: ' + var3 + ' ' + var4 + ' ' + var5 + ' MB (Entities: ' + var2.field_255 + ')';
                const var8 =
                    ' Particles: ' +
                    field_5284.field_33.method_508() +
                    ' (' +
                    field_5284.field_33.method_524() +
                    ',' +
                    field_5284.field_33.method_1007() +
                    ',' +
                    field_5284.field_33.method_1006() +
                    ',' +
                    field_5284.field_33.method_1005() +
                    ',' +
                    field_5284.field_33.method_500() +
                    ')';
                (var1 as typeof var1 & { textContent: string }).textContent =
                    'Batches: ' +
                    field_5284.field_33.getActiveBatchesCount() +
                    '/' +
                    field_5284.field_33.getTotalBatchesCount() +
                    ' Tris: ' +
                    field_5284.field_33.getTrianglesCount() +
                    ' TexBinds: ' +
                    field_5284.field_33.getTexBindsCount() +
                    var8 +
                    var7 +
                    var6;
            }
        }
    }
}
