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

// 822 obf: bootstrap.bql.h
let field_6494: {
    // 822 obf: bootstrap._bi
    field_236: {
        field_844: unknown;
        mainDraw: () => void;
        method_380: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        getCanvasWidth: () => unknown;
        getCanvasHeight: () => unknown;
        method_178: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        method_1255: () => void;
        method_1278: () => unknown;
        method_1277: () => void;
        method_1274: () => string;
        method_1275: () => string;
        method_925: () => string;
        method_913: () => string;
        method_1273: () => string;
        method_1272: () => string;
        method_1271: () => string;
        method_917: () => string;
        method_1268: () => string;
        method_1269: () => string;
        method_1270: () => string;
        method_1267: () => string;
    };
    // 822 obf: bootstrap._bj
    js5ResourceProvider: unknown;
    // 822 obf: bootstrap._ckz
    field_2579: unknown;

    // 822 obf: bootstrap._ckr
    method_2034: () =>
        | { field_1051: { getValue: () => unknown } }
        | {
              method_1042: (
                  arg0: {
                      field_844: unknown;
                      mainDraw: () => unknown;
                      method_380: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      getCanvasWidth: () => unknown;
                      getCanvasHeight: () => unknown;
                      method_178: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      method_1255: () => unknown;
                      method_1278: () => unknown;
                      method_1277: () => unknown;
                      method_1274: () => unknown;
                      method_1275: () => unknown;
                      method_925: () => unknown;
                      method_913: () => unknown;
                      method_1273: () => unknown;
                      method_1272: () => unknown;
                      method_1271: () => unknown;
                      method_917: () => unknown;
                      method_1268: () => unknown;
                      method_1269: () => unknown;
                      method_1270: () => unknown;
                      method_1267: () => unknown;
                  },
                  arg1: unknown
              ) => void;
          };
    // 822 obf: bootstrap._ckv
    field_1503: typeof AssetBuilder;
    // 822 obf: bootstrap._ckx
    field_3827: { service: () => void };
    // 822 obf: bootstrap._coc
    field_1653: {
        method_2182: (arg0: number, arg1: unknown) => void;
        method_2354: () => unknown;
        method_3292: () => unknown;
        method_3293: () => string;
    };
    // 822 obf: bootstrap._bwx
    field_1612: typeof GameStateManager;
    // 822 obf: bootstrap._cla
    sceneManager: { method_1810: () => { method_2354: () => unknown } };
    // 822 obf: bootstrap.clientParameters
    clientParameters: { field_2564: { value: { id: number } } };
    // 822 obf: bootstrap._clv
    field_2356: {
        method_2173: () => { method_2087: (arg0: unknown) => { packet: unknown }; method_2088: (arg0: { packet: unknown }) => void };
    };
    // 822 obf: bootstrap._coy
    interfaceManager: typeof InterfaceManager;
    // 822 obf: bootstrap._cor
    field_2580: { method_2280: () => unknown; method_2281: (arg0: unknown) => void };
};
// 822 obf: bootstrap.bql.g
let field_6495: unknown;
// 822 obf: bootstrap.bql.b
let field_6496 = 0;
// 822 obf: bootstrap.bql.e
let field_6497 = false;

// 822 obf: bootstrap.bql.i
const method_5020 = (arg0: {
    method_2087: (arg0: unknown) => {
        packet: {
            method_855: (arg0: number) => void;
            method_854: (arg0: unknown) => void;
            method_118: (arg0: number) => void;
            method_119: (arg0: number) => void;
        };
    };
    method_2088: (arg0: {
        packet: {
            method_855: (arg0: number) => void;
            method_854: (arg0: number) => void;
            method_118: (arg0: number) => void;
            method_119: (arg0: number) => void;
        };
    }) => void;
}): void => {
    DeferredActionQueue.method_3009({
        // 822 obf: bootstrap.bql._xmz
        method_3010(): void {
            const var1 = arg0.method_2087(ClientProt.field_2020);
            var1.packet.method_855(Math.min(Math.floor(GraphicsAutoSetup.method_1020(GraphicsAutoSetup.field_1010)), 255));
            var1.packet.method_854((field_6494.method_2034() as { field_1051: { getValue: () => unknown } }).field_1051.getValue());
            var1.packet.method_855(Math.min(Math.floor(GraphicsAutoSetup.method_1020(GraphicsAutoSetup.field_1007)), 255));
            var1.packet.method_855(Math.min(Math.floor(GraphicsAutoSetup.method_1020(GraphicsAutoSetup.field_1009)), 255));
            var1.packet.method_854(Math.min(Math.floor(GraphicsAutoSetup.method_1020(GraphicsAutoSetup.field_386)), 255));
            var1.packet.method_118(Math.min(Math.floor(GraphicsAutoSetup.method_1020(GraphicsAutoSetup.field_1011)), 65535));
            var1.packet.method_119(Math.min(Math.floor(GraphicsAutoSetup.method_1020(GraphicsAutoSetup.FXAA)), 255));
            var1.packet.method_854(Math.min(Math.floor(GraphicsAutoSetup.method_1020(GraphicsAutoSetup.field_1008)), 255));
            arg0.method_2088(var1);
        }
    });
};

// 822 obf: bootstrap.bql.d
// 822 obf: bootstrap.bql
export class GameActivityOverlay {
    private constructor() {}

    // 822 obf: bootstrap.bql._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._bi
        field_236: {
            field_844: unknown;
            mainDraw: () => void;
            method_380: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            getCanvasWidth: () => unknown;
            getCanvasHeight: () => unknown;
            method_178: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            method_1255: () => void;
            method_1278: () => unknown;
            method_1277: () => void;
            method_1274: () => string;
            method_1275: () => string;
            method_925: () => string;
            method_913: () => string;
            method_1273: () => string;
            method_1272: () => string;
            method_1271: () => string;
            method_917: () => string;
            method_1268: () => string;
            method_1269: () => string;
            method_1270: () => string;
            method_1267: () => string;
        };
        // 822 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 822 obf: bootstrap._ckz
        field_2579: typeof FontProvider;

        // 822 obf: bootstrap._ckr
        method_2034: () =>
            | { field_1051: { getValue: () => unknown } }
            | {
                  method_1042: (
                      arg0: {
                          field_844: unknown;
                          mainDraw: () => unknown;
                          method_380: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                          getCanvasWidth: () => unknown;
                          getCanvasHeight: () => unknown;
                          method_178: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                          method_1255: () => unknown;
                          method_1278: () => unknown;
                          method_1277: () => unknown;
                          method_1274: () => unknown;
                          method_1275: () => unknown;
                          method_925: () => unknown;
                          method_913: () => unknown;
                          method_1273: () => unknown;
                          method_1272: () => unknown;
                          method_1271: () => unknown;
                          method_917: () => unknown;
                          method_1268: () => unknown;
                          method_1269: () => unknown;
                          method_1270: () => unknown;
                          method_1267: () => unknown;
                      },
                      arg1: unknown
                  ) => void;
              };
        // 822 obf: bootstrap._ckv
        field_1503: typeof AssetBuilder;
        // 822 obf: bootstrap._ckx
        field_3827: AssetBuilder2;
        // 822 obf: bootstrap._coc
        field_1653: {
            method_2182: (arg0: number, arg1: unknown) => void;
            method_2354: () => unknown;
            method_3292: () => unknown;
            method_3293: () => string;
        };
        // 822 obf: bootstrap._bwx
        field_1612: typeof GameStateManager;
        // 822 obf: bootstrap._cla
        sceneManager: { method_1810: () => { method_2354: () => unknown } };
        // 822 obf: bootstrap.clientParameters
        clientParameters: { field_2564: { value: { id: number } } };
        // 822 obf: bootstrap._clv
        field_2356: {
            method_2173: () => { method_2087: (arg0: unknown) => { packet: unknown }; method_2088: (arg0: { packet: unknown }) => void };
        };
        // 822 obf: bootstrap._coy
        interfaceManager: typeof InterfaceManager;
        // 822 obf: bootstrap._cor
        field_2580: { method_2280: () => unknown; method_2281: (arg0: unknown) => void };
    }): void {
        field_6494 = arg0;
        {
            field_6495 = field_6494.field_236.field_844;
            (HardCodedSprites.method_1 as ((arg0: typeof field_6494) => void) & typeof HardCodedSprites.method_1)(field_6494);
            (MessageBox.method_1 as ((arg0: unknown, arg1: unknown, arg2: unknown) => void) & typeof MessageBox.method_1)(
                field_6494.field_236,
                field_6494.js5ResourceProvider,
                field_6494.field_2579
            );
        }
    }

    // 822 obf: bootstrap.bql._jf
    static mainDraw(): void {
        {
            HardCodedSprites.mainDraw();
            field_6494.field_236.mainDraw();
            field_6494.field_236.method_380(0, 0, field_6494.field_236.getCanvasWidth(), field_6494.field_236.getCanvasHeight());
            field_6494.field_236.method_178(0, 0, field_6494.field_236.getCanvasWidth(), field_6494.field_236.getCanvasHeight());
            {
                field_6494.field_1503.service();
                field_6494.field_3827.service();
                field_6494.field_1653.method_2182(field_6496, field_6494.field_1612.method_1681());
                const var1 = field_6494.sceneManager.method_1810();
                if (var1 !== null) {
                    EffectManager.method_542(var1.method_2354() as EffectState);
                }
                if (GraphicsAutoSetup.isAutoSetupRunning()) {
                    field_6497 = true;
                    MessageBox.method_788(MessageBox.field_849, LocalisedText.field_1247[field_6494.clientParameters.field_2564.value.id]);
                    GraphicsAutoSetup.mainDraw();
                } else {
                    if (field_6497) {
                        MessageBox.method_789(MessageBox.field_849);
                        (field_6494.method_2034() as { method_1042: (arg0: unknown, arg1: unknown) => void }).method_1042(
                            field_6494.field_236,
                            field_6494.field_1653.method_2354()
                        );
                        (
                            method_5020 as ((arg0: {
                                method_2087: (arg0: unknown) => { packet: unknown };
                                method_2088: (arg0: { packet: unknown }) => void;
                            }) => void) &
                                typeof method_5020
                        )(field_6494.field_2356.method_2173());
                        field_6497 = false;
                    }
                    field_6494.interfaceManager.mainDraw(field_6496);
                }
                if (field_6494.field_1653.method_3292()) {
                    MessageBox.method_788(
                        MessageBox.field_846,
                        LocalisedText.field_2459[field_6494.clientParameters.field_2564.value.id] +
                            field_6494.field_1653.method_3293() +
                            '%'
                    );
                } else {
                    MessageBox.method_789(MessageBox.field_846);
                }
                if (ShaderManager.isPreloadingShaders()) {
                    MessageBox.method_788(
                        MessageBox.field_847,
                        LocalisedText.field_2458[field_6494.clientParameters.field_2564.value.id] + ShaderManager.method_322() + '%'
                    );
                } else {
                    MessageBox.method_789(MessageBox.field_847);
                }
                if (ShaderManager.showShaderProgress()) {
                    MessageBox.method_788(MessageBox.field_848, LocalisedText.field_2457[field_6494.clientParameters.field_2564.value.id]);
                } else {
                    MessageBox.method_789(MessageBox.field_848);
                }
                MessageBox.mainDraw();
                GameActivityOverlay.#method_5021();
            }
            field_6494.field_236.method_1255();
            field_6496++;
            {
                if (field_6494.field_2580.method_2280()) {
                    field_6494.field_2580.method_2281(field_6494.field_236.method_1278());
                }
                field_6494.field_236.method_1277();
            }
        }
    }

    // 822 obf: bootstrap.bql.j
    static #method_5021(): void {
        {
            const var1 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('gameactivity');
            if (var1 !== null && field_6496 % 20 === 0) {
                const var2 = RenderResourceTracker.method_125();
                const var3 =
                    'Tex:' +
                    Math.floor(var2.texMemoryUsage / 1024 / 1024) +
                    ' (' +
                    Math.floor(var2.field_165 / 1024 / 1024) +
                    ',' +
                    Math.floor(var2.field_166 / 1024 / 1024) +
                    ')';
                const var4 =
                    'VBO:' +
                    Math.floor(var2.vboMemoryUsage / 1024 / 1024) +
                    ' (' +
                    Math.floor(var2.field_167 / 1024 / 1024) +
                    ',' +
                    Math.floor(var2.field_168 / 1024 / 1024) +
                    ',' +
                    Math.floor(var2.field_169 / 1024 / 1024) +
                    ')';
                const var5 = 'FBO:' + Math.floor(var2.fboMemoryUsage / 1024 / 1024) + ' (' + var2.allocatedFramebufferCount + ')';
                const var6 =
                    ' VAttArr: ' + field_6494.field_236.method_1274() + ' enabled, ' + field_6494.field_236.method_1275() + ' disabled';
                const var7 = ' OnCard: ' + var3 + ' ' + var4 + ' ' + var5 + ' MB (Entities: ' + var2.field_163 + ')';
                const var8 =
                    ' Particles: ' +
                    field_6494.field_236.method_925() +
                    ' (' +
                    field_6494.field_236.method_913() +
                    ',' +
                    field_6494.field_236.method_1273() +
                    ',' +
                    field_6494.field_236.method_1272() +
                    ',' +
                    field_6494.field_236.method_1271() +
                    ',' +
                    field_6494.field_236.method_917() +
                    ')';
                (var1 as typeof var1 & { textContent: string }).textContent =
                    'Batches: ' +
                    field_6494.field_236.method_1268() +
                    '/' +
                    field_6494.field_236.method_1269() +
                    ' Tris: ' +
                    field_6494.field_236.method_1270() +
                    ' TexBinds: ' +
                    field_6494.field_236.method_1267() +
                    var8 +
                    var7 +
                    var6;
            }
        }
    }
}
