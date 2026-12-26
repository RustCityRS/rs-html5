import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { FontProvider } from './FontProvider';
import type { AssetBuilder } from '../../game/runetek5/assetbuilder/AssetBuilder';
import type { AssetBuilder2 } from '../../game/runetek5/assetbuilder/AssetBuilder2';
import type { GameStateManager } from '../GameStateManager';
import type { InterfaceManager } from '../interface/InterfaceManager';
import type { EffectState } from '../../graphics/runetek7/effects/EffectState';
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

// 854 obf: bootstrap.zx.h
let field_6959: {
    // 854 obf: bootstrap._bi
    field_261: {
        field_1369: unknown;
        mainDraw: () => void;
        method_323: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        getCanvasWidth: () => unknown;
        getCanvasHeight: () => unknown;
        method_432: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        method_1289: () => void;
        method_1319: () => unknown;
        method_1318: () => void;
        method_1315: () => string;
        method_1316: () => string;
        method_851: () => string;
        method_872: () => string;
        method_1313: () => string;
        method_1311: () => string;
        method_1309: () => string;
        method_843: () => string;
        method_1304: () => string;
        method_1305: () => string;
        method_1306: () => string;
        method_1303: () => string;
    };
    // 854 obf: bootstrap._bj
    js5ResourceProvider: unknown;
    // 854 obf: bootstrap._clm
    field_2343: unknown;

    // 854 obf: bootstrap._cld
    method_1704: () =>
        | { field_1433: { getValue: () => unknown } }
        | {
              method_1367: (
                  arg0: {
                      field_1369: unknown;
                      mainDraw: () => unknown;
                      method_323: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      getCanvasWidth: () => unknown;
                      getCanvasHeight: () => unknown;
                      method_432: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      method_1289: () => unknown;
                      method_1319: () => unknown;
                      method_1318: () => unknown;
                      method_1315: () => unknown;
                      method_1316: () => unknown;
                      method_851: () => unknown;
                      method_872: () => unknown;
                      method_1313: () => unknown;
                      method_1311: () => unknown;
                      method_1309: () => unknown;
                      method_843: () => unknown;
                      method_1304: () => unknown;
                      method_1305: () => unknown;
                      method_1306: () => unknown;
                      method_1303: () => unknown;
                  },
                  arg1: unknown
              ) => void;
          };
    // 854 obf: bootstrap._cli
    field_1679: typeof AssetBuilder;
    // 854 obf: bootstrap._clk
    field_2679: { service: () => void };
    // 854 obf: bootstrap._coq
    field_2582: {
        method_2164: (arg0: number, arg1: unknown) => void;
        method_2194: () => unknown;
        method_3431: () => unknown;
        method_3432: () => string;
    };
    // 854 obf: bootstrap._bwz
    field_2329: typeof GameStateManager;
    // 854 obf: bootstrap._clo
    sceneManager: { method_2308: () => { method_2194: () => unknown } };
    // 854 obf: bootstrap.clientParameters
    clientParameters: { field_2597: { value: { id: number } } };
    // 854 obf: bootstrap._cmn
    field_3052: {
        getWorldConnection: () => { method_2435: (arg0: unknown) => { packet: unknown }; method_2436: (arg0: { packet: unknown }) => void };
    };
    // 854 obf: bootstrap._cpi
    interfaceManager: typeof InterfaceManager;
    // 854 obf: bootstrap._cpd
    field_3395: { method_2174: () => unknown; method_2175: (arg0: unknown) => void };
};
// 854 obf: bootstrap.zx.b
let field_6960: unknown;
// 854 obf: bootstrap.zx.c
let field_6961 = 0;
// 854 obf: bootstrap.zx.g
let field_6962 = false;

// 854 obf: bootstrap.zx.i
const method_5352 = (arg0: {
    method_2435: (arg0: unknown) => {
        packet: {
            method_189: (arg0: number) => void;
            method_187: (arg0: number) => void;
            method_188: (arg0: unknown) => void;
            method_149: (arg0: number) => void;
            method_197: (arg0: number) => void;
        };
    };
    method_2436: (arg0: {
        packet: {
            method_189: (arg0: number) => void;
            method_187: (arg0: number) => void;
            method_188: (arg0: number) => void;
            method_149: (arg0: number) => void;
            method_197: (arg0: number) => void;
        };
    }) => void;
}): void => {
    DeferredActionQueue.method_2973({
        // 854 obf: bootstrap.zx._ybg
        method_2974(): void {
            const var1 = arg0.method_2435(ClientProt.field_3049);
            var1.packet.method_189(Math.min(Math.floor(GraphicsAutoSetup.method_1351(GraphicsAutoSetup.FXAA)), 255));
            var1.packet.method_187(Math.min(Math.floor(GraphicsAutoSetup.method_1351(GraphicsAutoSetup.field_1398)), 255));
            var1.packet.method_188(Math.min(Math.floor(GraphicsAutoSetup.method_1351(GraphicsAutoSetup.field_1400)), 255));
            var1.packet.method_188((field_6959.method_1704() as { field_1433: { getValue: () => unknown } }).field_1433.getValue());
            var1.packet.method_149(Math.min(Math.floor(GraphicsAutoSetup.method_1351(GraphicsAutoSetup.field_1401)), 255));
            var1.packet.method_189(Math.min(Math.floor(GraphicsAutoSetup.method_1351(GraphicsAutoSetup.field_90)), 255));
            var1.packet.method_197(Math.min(Math.floor(GraphicsAutoSetup.method_1351(GraphicsAutoSetup.field_1402)), 65535));
            var1.packet.method_188(Math.min(Math.floor(GraphicsAutoSetup.method_1351(GraphicsAutoSetup.field_1399)), 255));
            arg0.method_2436(var1);
        }
    });
};

// 854 obf: bootstrap.zx.e
// 854 obf: bootstrap.zx
export class GameActivityOverlay {
    private constructor() {}

    // 854 obf: bootstrap.zx._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._bi
        field_261: {
            field_1369: unknown;
            mainDraw: () => void;
            method_323: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            getCanvasWidth: () => unknown;
            getCanvasHeight: () => unknown;
            method_432: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            method_1289: () => void;
            method_1319: () => unknown;
            method_1318: () => void;
            method_1315: () => string;
            method_1316: () => string;
            method_851: () => string;
            method_872: () => string;
            method_1313: () => string;
            method_1311: () => string;
            method_1309: () => string;
            method_843: () => string;
            method_1304: () => string;
            method_1305: () => string;
            method_1306: () => string;
            method_1303: () => string;
        };
        // 854 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 854 obf: bootstrap._clm
        field_2343: typeof FontProvider;

        // 854 obf: bootstrap._cld
        method_1704: () =>
            | { field_1433: { getValue: () => unknown } }
            | {
                  method_1367: (
                      arg0: {
                          field_1369: unknown;
                          mainDraw: () => unknown;
                          method_323: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                          getCanvasWidth: () => unknown;
                          getCanvasHeight: () => unknown;
                          method_432: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                          method_1289: () => unknown;
                          method_1319: () => unknown;
                          method_1318: () => unknown;
                          method_1315: () => unknown;
                          method_1316: () => unknown;
                          method_851: () => unknown;
                          method_872: () => unknown;
                          method_1313: () => unknown;
                          method_1311: () => unknown;
                          method_1309: () => unknown;
                          method_843: () => unknown;
                          method_1304: () => unknown;
                          method_1305: () => unknown;
                          method_1306: () => unknown;
                          method_1303: () => unknown;
                      },
                      arg1: unknown
                  ) => void;
              };
        // 854 obf: bootstrap._cli
        field_1679: typeof AssetBuilder;
        // 854 obf: bootstrap._clk
        field_2679: AssetBuilder2;
        // 854 obf: bootstrap._coq
        field_2582: {
            method_2164: (arg0: number, arg1: unknown) => void;
            method_2194: () => unknown;
            method_3431: () => unknown;
            method_3432: () => string;
        };
        // 854 obf: bootstrap._bwz
        field_2329: typeof GameStateManager;
        // 854 obf: bootstrap._clo
        sceneManager: { method_2308: () => { method_2194: () => unknown } };
        // 854 obf: bootstrap.clientParameters
        clientParameters: { field_2597: { value: { id: number } } };
        // 854 obf: bootstrap._cmn
        field_3052: {
            getWorldConnection: () => {
                method_2435: (arg0: unknown) => { packet: unknown };
                method_2436: (arg0: { packet: unknown }) => void;
            };
        };
        // 854 obf: bootstrap._cpi
        interfaceManager: typeof InterfaceManager;
        // 854 obf: bootstrap._cpd
        field_3395: { method_2174: () => unknown; method_2175: (arg0: unknown) => void };
    }): void {
        field_6959 = arg0;
        {
            field_6960 = field_6959.field_261.field_1369;
            (HardCodedSprites.method_1 as ((arg0: typeof field_6959) => void) & typeof HardCodedSprites.method_1)(field_6959);
            (MessageBox.method_1 as ((arg0: unknown, arg1: unknown, arg2: unknown) => void) & typeof MessageBox.method_1)(
                field_6959.field_261,
                field_6959.js5ResourceProvider,
                field_6959.field_2343
            );
        }
    }

    // 854 obf: bootstrap.zx._jg
    static mainDraw(): void {
        {
            HardCodedSprites.mainDraw();
            field_6959.field_261.mainDraw();
            field_6959.field_261.method_323(0, 0, field_6959.field_261.getCanvasWidth(), field_6959.field_261.getCanvasHeight());
            field_6959.field_261.method_432(0, 0, field_6959.field_261.getCanvasWidth(), field_6959.field_261.getCanvasHeight());
            {
                field_6959.field_1679.service();
                field_6959.field_2679.service();
                field_6959.field_2582.method_2164(field_6961, field_6959.field_2329.method_2107());
                const var1 = field_6959.sceneManager.method_2308();
                if (var1 !== null) {
                    EffectManager.method_704(var1.method_2194() as EffectState);
                }
                if (GraphicsAutoSetup.isAutoSetupRunning()) {
                    field_6962 = true;
                    MessageBox.method_1337(
                        MessageBox.field_1389,
                        LocalisedText.field_1009[field_6959.clientParameters.field_2597.value.id]
                    );
                    GraphicsAutoSetup.mainDraw();
                } else {
                    if (field_6962) {
                        MessageBox.method_1338(MessageBox.field_1389);
                        (field_6959.method_1704() as { method_1367: (arg0: unknown, arg1: unknown) => void }).method_1367(
                            field_6959.field_261,
                            field_6959.field_2582.method_2194()
                        );
                        (
                            method_5352 as ((arg0: {
                                method_2435: (arg0: unknown) => { packet: unknown };
                                method_2436: (arg0: { packet: unknown }) => void;
                            }) => void) &
                                typeof method_5352
                        )(field_6959.field_3052.getWorldConnection());
                        field_6962 = false;
                    }
                    field_6959.interfaceManager.mainDraw(field_6961);
                }
                if (field_6959.field_2582.method_3431()) {
                    MessageBox.method_1337(
                        MessageBox.field_1386,
                        LocalisedText.field_2114[field_6959.clientParameters.field_2597.value.id] +
                            field_6959.field_2582.method_3432() +
                            '%'
                    );
                } else {
                    MessageBox.method_1338(MessageBox.field_1386);
                }
                if (ShaderManager.isPreloadingShaders()) {
                    MessageBox.method_1337(
                        MessageBox.field_1387,
                        LocalisedText.field_2113[field_6959.clientParameters.field_2597.value.id] + ShaderManager.method_286() + '%'
                    );
                } else {
                    MessageBox.method_1338(MessageBox.field_1387);
                }
                if (ShaderManager.showShaderProgress()) {
                    MessageBox.method_1337(
                        MessageBox.field_1388,
                        LocalisedText.field_2112[field_6959.clientParameters.field_2597.value.id]
                    );
                } else {
                    MessageBox.method_1338(MessageBox.field_1388);
                }
                MessageBox.mainDraw();
                GameActivityOverlay.#method_5353();
            }
            field_6959.field_261.method_1289();
            field_6961++;
            {
                if (field_6959.field_3395.method_2174()) {
                    field_6959.field_3395.method_2175(field_6959.field_261.method_1319());
                }
                field_6959.field_261.method_1318();
            }
        }
    }

    // 854 obf: bootstrap.zx.j
    static #method_5353(): void {
        {
            const var1 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('gameactivity');
            if (var1 !== null && field_6961 % 20 === 0) {
                const var2 = RenderResourceTracker.method_296();
                const var3 =
                    'Tex:' +
                    Math.floor(var2.texMemoryUsage / 1024 / 1024) +
                    ' (' +
                    Math.floor(var2.field_427 / 1024 / 1024) +
                    ',' +
                    Math.floor(var2.field_428 / 1024 / 1024) +
                    ')';
                const var4 =
                    'VBO:' +
                    Math.floor(var2.vboMemoryUsage / 1024 / 1024) +
                    ' (' +
                    Math.floor(var2.field_429 / 1024 / 1024) +
                    ',' +
                    Math.floor(var2.field_430 / 1024 / 1024) +
                    ',' +
                    Math.floor(var2.field_431 / 1024 / 1024) +
                    ')';
                const var5 = 'FBO:' + Math.floor(var2.fboMemoryUsage / 1024 / 1024) + ' (' + var2.allocatedFramebufferCount + ')';
                const var6 =
                    ' VAttArr: ' + field_6959.field_261.method_1315() + ' enabled, ' + field_6959.field_261.method_1316() + ' disabled';
                const var7 = ' OnCard: ' + var3 + ' ' + var4 + ' ' + var5 + ' MB (Entities: ' + var2.field_425 + ')';
                const var8 =
                    ' Particles: ' +
                    field_6959.field_261.method_851() +
                    ' (' +
                    field_6959.field_261.method_872() +
                    ',' +
                    field_6959.field_261.method_1313() +
                    ',' +
                    field_6959.field_261.method_1311() +
                    ',' +
                    field_6959.field_261.method_1309() +
                    ',' +
                    field_6959.field_261.method_843() +
                    ')';
                (var1 as typeof var1 & { textContent: string }).textContent =
                    'Batches: ' +
                    field_6959.field_261.method_1304() +
                    '/' +
                    field_6959.field_261.method_1305() +
                    ' Tris: ' +
                    field_6959.field_261.method_1306() +
                    ' TexBinds: ' +
                    field_6959.field_261.method_1303() +
                    var8 +
                    var7 +
                    var6;
            }
        }
    }
}
