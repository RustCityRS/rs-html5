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

// 831 obf: bootstrap.lz.g
let field_7162: {
    // 831 obf: bootstrap._bh
    field_936: {
        field_1543: unknown;
        mainDraw: () => void;
        method_452: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        getCanvasWidth: () => unknown;
        getCanvasHeight: () => unknown;
        method_766: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        method_1110: () => void;
        method_1140: () => unknown;
        method_1139: () => void;
        method_1136: () => string;
        method_1137: () => string;
        method_988: () => string;
        method_331: () => string;
        method_1134: () => string;
        method_1132: () => string;
        method_1130: () => string;
        method_980: () => string;
        method_1125: () => string;
        method_1126: () => string;
        method_1127: () => string;
        method_1124: () => string;
    };
    // 831 obf: bootstrap._bi
    js5ResourceProvider: unknown;
    // 831 obf: bootstrap._cls
    field_2884: unknown;

    // 831 obf: bootstrap._clk
    method_2743: () =>
        | { field_1903: { getValue: () => unknown } }
        | {
              method_1436: (
                  arg0: {
                      field_1543: unknown;
                      mainDraw: () => unknown;
                      method_452: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      getCanvasWidth: () => unknown;
                      getCanvasHeight: () => unknown;
                      method_766: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      method_1110: () => unknown;
                      method_1140: () => unknown;
                      method_1139: () => unknown;
                      method_1136: () => unknown;
                      method_1137: () => unknown;
                      method_988: () => unknown;
                      method_331: () => unknown;
                      method_1134: () => unknown;
                      method_1132: () => unknown;
                      method_1130: () => unknown;
                      method_980: () => unknown;
                      method_1125: () => unknown;
                      method_1126: () => unknown;
                      method_1127: () => unknown;
                      method_1124: () => unknown;
                  },
                  arg1: unknown
              ) => void;
          };
    // 831 obf: bootstrap._clp
    field_1973: typeof AssetBuilder;
    // 831 obf: bootstrap._clq
    field_3837: { service: () => void };
    // 831 obf: bootstrap._coy
    field_2255: {
        method_140: (arg0: number, arg1: unknown) => void;
        method_2744: () => unknown;
        method_3076: () => unknown;
        method_3077: () => string;
    };
    // 831 obf: bootstrap._bxs
    field_2119: typeof GameStateManager;
    // 831 obf: bootstrap._clu
    sceneManager: { method_1811: () => { method_2744: () => unknown } };
    // 831 obf: bootstrap.clientParameters
    clientParameters: { field_2699: { value: { id: number } } };
    // 831 obf: bootstrap._cms
    field_3318: {
        method_3069: () => { method_2384: (arg0: unknown) => { packet: unknown }; method_2385: (arg0: { packet: unknown }) => void };
    };
    // 831 obf: bootstrap._cpq
    interfaceManager: typeof InterfaceManager;
    // 831 obf: bootstrap._cpl
    field_4063: { method_3873: () => unknown; method_3874: (arg0: unknown) => void };
};
// 831 obf: bootstrap.lz.c
let field_7163: unknown;
// 831 obf: bootstrap.lz.b
let field_7164 = 0;
// 831 obf: bootstrap.lz.e
let field_7165 = false;

// 831 obf: bootstrap.lz.h
const method_5411 = (arg0: {
    method_2384: (arg0: unknown) => {
        packet: {
            method_263: (arg0: number) => void;
            method_210: (arg0: number) => void;
            method_256: (arg0: unknown) => void;
            method_254: (arg0: number) => void;
            method_255: (arg0: number) => void;
        };
    };
    method_2385: (arg0: {
        packet: {
            method_263: (arg0: number) => void;
            method_210: (arg0: number) => void;
            method_256: (arg0: number) => void;
            method_254: (arg0: number) => void;
            method_255: (arg0: number) => void;
        };
    }) => void;
}): void => {
    DeferredActionQueue.method_3815({
        // 831 obf: bootstrap.lz._xxs
        method_3816(): void {
            const var1 = arg0.method_2384(ClientProt.field_3314);
            var1.packet.method_263(Math.min(Math.floor(GraphicsAutoSetup.method_1419(GraphicsAutoSetup.field_1863)), 65535));
            var1.packet.method_210(Math.min(Math.floor(GraphicsAutoSetup.method_1419(GraphicsAutoSetup.field_1859)), 255));
            var1.packet.method_256((field_7162.method_2743() as { field_1903: { getValue: () => unknown } }).field_1903.getValue());
            var1.packet.method_254(Math.min(Math.floor(GraphicsAutoSetup.method_1419(GraphicsAutoSetup.field_1861)), 255));
            var1.packet.method_210(Math.min(Math.floor(GraphicsAutoSetup.method_1419(GraphicsAutoSetup.field_1862)), 255));
            var1.packet.method_256(Math.min(Math.floor(GraphicsAutoSetup.method_1419(GraphicsAutoSetup.field_648)), 255));
            var1.packet.method_254(Math.min(Math.floor(GraphicsAutoSetup.method_1419(GraphicsAutoSetup.field_1860)), 255));
            var1.packet.method_255(Math.min(Math.floor(GraphicsAutoSetup.method_1419(GraphicsAutoSetup.FXAA)), 255));
            arg0.method_2385(var1);
        }
    });
};

// 831 obf: bootstrap.lz.d
// 831 obf: bootstrap.lz
export class GameActivityOverlay {
    private constructor() {}

    // 831 obf: bootstrap.lz._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._bh
        field_936: {
            field_1543: unknown;
            mainDraw: () => void;
            method_452: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            getCanvasWidth: () => unknown;
            getCanvasHeight: () => unknown;
            method_766: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            method_1110: () => void;
            method_1140: () => unknown;
            method_1139: () => void;
            method_1136: () => string;
            method_1137: () => string;
            method_988: () => string;
            method_331: () => string;
            method_1134: () => string;
            method_1132: () => string;
            method_1130: () => string;
            method_980: () => string;
            method_1125: () => string;
            method_1126: () => string;
            method_1127: () => string;
            method_1124: () => string;
        };
        // 831 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 831 obf: bootstrap._cls
        field_2884: typeof FontProvider;

        // 831 obf: bootstrap._clk
        method_2743: () =>
            | { field_1903: { getValue: () => unknown } }
            | {
                  method_1436: (
                      arg0: {
                          field_1543: unknown;
                          mainDraw: () => unknown;
                          method_452: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                          getCanvasWidth: () => unknown;
                          getCanvasHeight: () => unknown;
                          method_766: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                          method_1110: () => unknown;
                          method_1140: () => unknown;
                          method_1139: () => unknown;
                          method_1136: () => unknown;
                          method_1137: () => unknown;
                          method_988: () => unknown;
                          method_331: () => unknown;
                          method_1134: () => unknown;
                          method_1132: () => unknown;
                          method_1130: () => unknown;
                          method_980: () => unknown;
                          method_1125: () => unknown;
                          method_1126: () => unknown;
                          method_1127: () => unknown;
                          method_1124: () => unknown;
                      },
                      arg1: unknown
                  ) => void;
              };
        // 831 obf: bootstrap._clp
        field_1973: typeof AssetBuilder;
        // 831 obf: bootstrap._clq
        field_3837: AssetBuilder2;
        // 831 obf: bootstrap._coy
        field_2255: {
            method_140: (arg0: number, arg1: unknown) => void;
            method_2744: () => unknown;
            method_3076: () => unknown;
            method_3077: () => string;
        };
        // 831 obf: bootstrap._bxs
        field_2119: typeof GameStateManager;
        // 831 obf: bootstrap._clu
        sceneManager: { method_1811: () => { method_2744: () => unknown } };
        // 831 obf: bootstrap.clientParameters
        clientParameters: { field_2699: { value: { id: number } } };
        // 831 obf: bootstrap._cms
        field_3318: {
            method_3069: () => { method_2384: (arg0: unknown) => { packet: unknown }; method_2385: (arg0: { packet: unknown }) => void };
        };
        // 831 obf: bootstrap._cpq
        interfaceManager: typeof InterfaceManager;
        // 831 obf: bootstrap._cpl
        field_4063: { method_3873: () => unknown; method_3874: (arg0: unknown) => void };
    }): void {
        field_7162 = arg0;
        {
            field_7163 = field_7162.field_936.field_1543;
            (HardCodedSprites.method_21 as ((arg0: typeof field_7162) => void) & typeof HardCodedSprites.method_21)(field_7162);
            (MessageBox.method_21 as ((arg0: unknown, arg1: unknown, arg2: unknown) => void) & typeof MessageBox.method_21)(
                field_7162.field_936,
                field_7162.js5ResourceProvider,
                field_7162.field_2884
            );
        }
    }

    // 831 obf: bootstrap.lz._iv
    static mainDraw(): void {
        {
            HardCodedSprites.mainDraw();
            field_7162.field_936.mainDraw();
            field_7162.field_936.method_452(0, 0, field_7162.field_936.getCanvasWidth(), field_7162.field_936.getCanvasHeight());
            field_7162.field_936.method_766(0, 0, field_7162.field_936.getCanvasWidth(), field_7162.field_936.getCanvasHeight());
            {
                field_7162.field_1973.service();
                field_7162.field_3837.service();
                field_7162.field_2255.method_140(field_7164, field_7162.field_2119.method_1607());
                const var1 = field_7162.sceneManager.method_1811();
                if (var1 !== null) {
                    EffectManager.method_759(var1.method_2744() as EffectState);
                }
                if (GraphicsAutoSetup.isAutoSetupRunning()) {
                    field_7165 = true;
                    MessageBox.method_1407(
                        MessageBox.field_1849,
                        LocalisedText.field_1765[field_7162.clientParameters.field_2699.value.id]
                    );
                    GraphicsAutoSetup.mainDraw();
                } else {
                    if (field_7165) {
                        MessageBox.method_1408(MessageBox.field_1849);
                        (field_7162.method_2743() as { method_1436: (arg0: unknown, arg1: unknown) => void }).method_1436(
                            field_7162.field_936,
                            field_7162.field_2255.method_2744()
                        );
                        (
                            method_5411 as ((arg0: {
                                method_2384: (arg0: unknown) => { packet: unknown };
                                method_2385: (arg0: { packet: unknown }) => void;
                            }) => void) &
                                typeof method_5411
                        )(field_7162.field_3318.method_3069());
                        field_7165 = false;
                    }
                    field_7162.interfaceManager.mainDraw(field_7164);
                }
                if (field_7162.field_2255.method_3076()) {
                    MessageBox.method_1407(
                        MessageBox.field_1846,
                        LocalisedText.field_2602[field_7162.clientParameters.field_2699.value.id] +
                            field_7162.field_2255.method_3077() +
                            '%'
                    );
                } else {
                    MessageBox.method_1408(MessageBox.field_1846);
                }
                if (ShaderManager.isPreloadingShaders()) {
                    MessageBox.method_1407(
                        MessageBox.field_1847,
                        LocalisedText.field_2601[field_7162.clientParameters.field_2699.value.id] + ShaderManager.method_429() + '%'
                    );
                } else {
                    MessageBox.method_1408(MessageBox.field_1847);
                }
                if (ShaderManager.showShaderProgress()) {
                    MessageBox.method_1407(
                        MessageBox.field_1848,
                        LocalisedText.field_2600[field_7162.clientParameters.field_2699.value.id]
                    );
                } else {
                    MessageBox.method_1408(MessageBox.field_1848);
                }
                MessageBox.mainDraw();
                GameActivityOverlay.#method_5412();
            }
            field_7162.field_936.method_1110();
            field_7164++;
            {
                if (field_7162.field_4063.method_3873()) {
                    field_7162.field_4063.method_3874(field_7162.field_936.method_1140());
                }
                field_7162.field_936.method_1139();
            }
        }
    }

    // 831 obf: bootstrap.lz.i
    static #method_5412(): void {
        {
            const var1 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('gameactivity');
            if (var1 !== null && field_7164 % 20 === 0) {
                const var2 = RenderResourceTracker.method_177();
                const var3 =
                    'Tex:' +
                    Math.floor(var2.texMemoryUsage / 1024 / 1024) +
                    ' (' +
                    Math.floor(var2.field_866 / 1024 / 1024) +
                    ',' +
                    Math.floor(var2.field_867 / 1024 / 1024) +
                    ')';
                const var4 =
                    'VBO:' +
                    Math.floor(var2.vboMemoryUsage / 1024 / 1024) +
                    ' (' +
                    Math.floor(var2.field_868 / 1024 / 1024) +
                    ',' +
                    Math.floor(var2.field_869 / 1024 / 1024) +
                    ',' +
                    Math.floor(var2.field_870 / 1024 / 1024) +
                    ')';
                const var5 = 'FBO:' + Math.floor(var2.fboMemoryUsage / 1024 / 1024) + ' (' + var2.allocatedFramebufferCount + ')';
                const var6 =
                    ' VAttArr: ' + field_7162.field_936.method_1136() + ' enabled, ' + field_7162.field_936.method_1137() + ' disabled';
                const var7 = ' OnCard: ' + var3 + ' ' + var4 + ' ' + var5 + ' MB (Entities: ' + var2.field_864 + ')';
                const var8 =
                    ' Particles: ' +
                    field_7162.field_936.method_988() +
                    ' (' +
                    field_7162.field_936.method_331() +
                    ',' +
                    field_7162.field_936.method_1134() +
                    ',' +
                    field_7162.field_936.method_1132() +
                    ',' +
                    field_7162.field_936.method_1130() +
                    ',' +
                    field_7162.field_936.method_980() +
                    ')';
                (var1 as typeof var1 & { textContent: string }).textContent =
                    'Batches: ' +
                    field_7162.field_936.method_1125() +
                    '/' +
                    field_7162.field_936.method_1126() +
                    ' Tris: ' +
                    field_7162.field_936.method_1127() +
                    ' TexBinds: ' +
                    field_7162.field_936.method_1124() +
                    var8 +
                    var7 +
                    var6;
            }
        }
    }
}
