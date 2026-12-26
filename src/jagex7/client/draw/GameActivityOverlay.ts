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

// 780 obf: bootstrap.kw.a
let field_6675: {
    // 780 obf: bootstrap._bk
    field_266: {
        field_927: unknown;
        mainDraw: () => void;
        method_572: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        getCanvasWidth: () => unknown;
        getCanvasHeight: () => unknown;
        method_750: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        method_1277: () => void;
        method_1305: () => unknown;
        method_1304: () => void;
        method_1301: () => string;
        method_1302: () => string;
        method_858: () => string;
        method_886: () => string;
        method_1299: () => string;
        method_1297: () => string;
        method_1295: () => string;
        method_850: () => string;
        method_1290: () => string;
        method_1291: () => string;
        method_1292: () => string;
        method_1289: () => string;
    };
    // 780 obf: bootstrap._bo
    js5ResourceProvider: unknown;
    // 780 obf: bootstrap._cki
    field_3046: unknown;

    // 780 obf: bootstrap._cjx
    method_2625: () =>
        | { field_1328: { getValue: () => unknown } }
        | {
              method_1332: (
                  arg0: {
                      field_927: unknown;
                      mainDraw: () => unknown;
                      method_572: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      getCanvasWidth: () => unknown;
                      getCanvasHeight: () => unknown;
                      method_750: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      method_1277: () => unknown;
                      method_1305: () => unknown;
                      method_1304: () => unknown;
                      method_1301: () => unknown;
                      method_1302: () => unknown;
                      method_858: () => unknown;
                      method_886: () => unknown;
                      method_1299: () => unknown;
                      method_1297: () => unknown;
                      method_1295: () => unknown;
                      method_850: () => unknown;
                      method_1290: () => unknown;
                      method_1291: () => unknown;
                      method_1292: () => unknown;
                      method_1289: () => unknown;
                  },
                  arg1: unknown
              ) => void;
          };

    // 780 obf: bootstrap._cke
    method_2624: () => unknown;
    // 780 obf: bootstrap._ckf
    field_1458: typeof AssetBuilder;
    // 780 obf: bootstrap._ckh
    field_3941: { method_452: () => void };
    // 780 obf: bootstrap._cnh
    field_1689: {
        method_1551: (arg0: number, arg1: unknown) => void;
        method_2637: () => unknown;
        method_2653: () => unknown;
        method_2654: () => string;
    };
    // 780 obf: bootstrap._bwp
    field_1459: typeof GameStateManager;
    // 780 obf: bootstrap._ckk
    sceneManager: { method_1518: () => { method_2637: () => unknown } };
    // 780 obf: bootstrap.clientParameters
    clientParameters: { field_2010: { value: { id: number } } };
    // 780 obf: bootstrap._clm
    field_2013: {
        method_2633: () => { method_1557: (arg0: unknown) => { packet: unknown }; method_1558: (arg0: { packet: unknown }) => void };
    };
    // 780 obf: bootstrap._cku
    field_3094: typeof InterfaceManager;
    // 780 obf: bootstrap._cnp
    field_3830: { method_3795: () => unknown; method_3796: (arg0: unknown) => void };
};
// 780 obf: bootstrap.kw.f
let field_6676: unknown;
// 780 obf: bootstrap.kw.b
let field_6677 = 0;
// 780 obf: bootstrap.kw.d
let field_6678 = false;

// 780 obf: bootstrap.kw.g
const method_5134 = (arg0: {
    method_1557: (arg0: unknown) => {
        packet: {
            method_328: (arg0: number) => void;
            method_339: (arg0: number) => void;
            method_286: (arg0: unknown) => void;
            method_329: (arg0: number) => void;
        };
    };
    method_1558: (arg0: {
        packet: {
            method_328: (arg0: number) => void;
            method_339: (arg0: number) => void;
            method_286: (arg0: number) => void;
            method_329: (arg0: number) => void;
        };
    }) => void;
}): void => {
    DeferredActionQueue.method_2790({
        // 780 obf: bootstrap.kw._whb
        method_2791(): void {
            const var1 = arg0.method_1557(ClientProt.field_1842);
            var1.packet.method_328(Math.min(Math.floor(GraphicsAutoSetup.method_1315(GraphicsAutoSetup.FXAA)), 255));
            var1.packet.method_339(Math.min(Math.floor(GraphicsAutoSetup.method_1315(GraphicsAutoSetup.field_1295)), 65535));
            var1.packet.method_328(Math.min(Math.floor(GraphicsAutoSetup.method_1315(GraphicsAutoSetup.field_388)), 255));
            var1.packet.method_286((field_6675.method_2625() as { field_1328: { getValue: () => unknown } }).field_1328.getValue());
            var1.packet.method_328(Math.min(Math.floor(GraphicsAutoSetup.method_1315(GraphicsAutoSetup.field_1291)), 255));
            var1.packet.method_286(Math.min(Math.floor(GraphicsAutoSetup.method_1315(GraphicsAutoSetup.field_1294)), 255));
            var1.packet.method_329(Math.min(Math.floor(GraphicsAutoSetup.method_1315(GraphicsAutoSetup.field_1293)), 255));
            var1.packet.method_286(Math.min(Math.floor(GraphicsAutoSetup.method_1315(GraphicsAutoSetup.field_1292)), 255));
            arg0.method_1558(var1);
        }
    });
};

// 780 obf: bootstrap.kw.c
// 780 obf: bootstrap.kw
export class GameActivityOverlay {
    private constructor() {}

    // 780 obf: bootstrap.kw._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._bk
        field_266: {
            field_927: unknown;
            mainDraw: () => void;
            method_572: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            getCanvasWidth: () => unknown;
            getCanvasHeight: () => unknown;
            method_750: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            method_1277: () => void;
            method_1305: () => unknown;
            method_1304: () => void;
            method_1301: () => string;
            method_1302: () => string;
            method_858: () => string;
            method_886: () => string;
            method_1299: () => string;
            method_1297: () => string;
            method_1295: () => string;
            method_850: () => string;
            method_1290: () => string;
            method_1291: () => string;
            method_1292: () => string;
            method_1289: () => string;
        };
        // 780 obf: bootstrap._bo
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 780 obf: bootstrap._cki
        field_3046: typeof FontProvider;

        // 780 obf: bootstrap._cjx
        method_2625: () =>
            | { field_1328: { getValue: () => unknown } }
            | {
                  method_1332: (
                      arg0: {
                          field_927: unknown;
                          mainDraw: () => unknown;
                          method_572: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                          getCanvasWidth: () => unknown;
                          getCanvasHeight: () => unknown;
                          method_750: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                          method_1277: () => unknown;
                          method_1305: () => unknown;
                          method_1304: () => unknown;
                          method_1301: () => unknown;
                          method_1302: () => unknown;
                          method_858: () => unknown;
                          method_886: () => unknown;
                          method_1299: () => unknown;
                          method_1297: () => unknown;
                          method_1295: () => unknown;
                          method_850: () => unknown;
                          method_1290: () => unknown;
                          method_1291: () => unknown;
                          method_1292: () => unknown;
                          method_1289: () => unknown;
                      },
                      arg1: unknown
                  ) => void;
              };

        // 780 obf: bootstrap._cke
        method_2624: () => unknown;
        // 780 obf: bootstrap._ckf
        field_1458: typeof AssetBuilder;
        // 780 obf: bootstrap._ckh
        field_3941: AssetBuilder2;
        // 780 obf: bootstrap._cnh
        field_1689: {
            method_1551: (arg0: number, arg1: unknown) => void;
            method_2637: () => unknown;
            method_2653: () => unknown;
            method_2654: () => string;
        };
        // 780 obf: bootstrap._bwp
        field_1459: typeof GameStateManager;
        // 780 obf: bootstrap._ckk
        sceneManager: { method_1518: () => { method_2637: () => unknown } };
        // 780 obf: bootstrap.clientParameters
        clientParameters: { field_2010: { value: { id: number } } };
        // 780 obf: bootstrap._clm
        field_2013: {
            method_2633: () => { method_1557: (arg0: unknown) => { packet: unknown }; method_1558: (arg0: { packet: unknown }) => void };
        };
        // 780 obf: bootstrap._cku
        field_3094: typeof InterfaceManager;
        // 780 obf: bootstrap._cnp
        field_3830: { method_3795: () => unknown; method_3796: (arg0: unknown) => void };
    }): void {
        field_6675 = arg0;
        field_6676 = field_6675.field_266.field_927;
        (HardCodedSprites.method_7 as ((arg0: typeof field_6675) => void) & typeof HardCodedSprites.method_7)(field_6675);
        (MessageBox.method_7 as ((arg0: unknown, arg1: unknown, arg2: unknown) => void) & typeof MessageBox.method_7)(
            field_6675.field_266,
            field_6675.js5ResourceProvider,
            field_6675.field_3046
        );
    }

    // 780 obf: bootstrap.kw._ij
    static mainDraw(): void {
        HardCodedSprites.mainDraw();
        field_6675.field_266.mainDraw();
        field_6675.field_266.method_572(0, 0, field_6675.field_266.getCanvasWidth(), field_6675.field_266.getCanvasHeight());
        field_6675.field_266.method_750(0, 0, field_6675.field_266.getCanvasWidth(), field_6675.field_266.getCanvasHeight());
        if (field_6675.method_2624()) {
            field_6675.field_1458.method_452();
            field_6675.field_3941.method_452();
            field_6675.field_1689.method_1551(field_6677, field_6675.field_1459.method_1480());
            const var1 = field_6675.sceneManager.method_1518();
            if (var1 !== null) {
                EffectManager.method_890(var1.method_2637() as EffectState);
            }
            if (GraphicsAutoSetup.isAutoSetupRunning()) {
                field_6678 = true;
                MessageBox.method_771(MessageBox.field_932, LocalisedText.field_665[field_6675.clientParameters.field_2010.value.id]);
                GraphicsAutoSetup.mainDraw();
            } else {
                if (field_6678) {
                    MessageBox.method_772(MessageBox.field_932);
                    (field_6675.method_2625() as { method_1332: (arg0: unknown, arg1: unknown) => void }).method_1332(
                        field_6675.field_266,
                        field_6675.field_1689.method_2637()
                    );
                    (
                        method_5134 as ((arg0: {
                            method_1557: (arg0: unknown) => { packet: unknown };
                            method_1558: (arg0: { packet: unknown }) => void;
                        }) => void) &
                            typeof method_5134
                    )(field_6675.field_2013.method_2633());
                    field_6678 = false;
                }
                field_6675.field_3094.mainDraw(field_6677);
            }
            if (field_6675.field_1689.method_2653()) {
                MessageBox.method_771(
                    MessageBox.field_929,
                    LocalisedText.field_2455[field_6675.clientParameters.field_2010.value.id] + field_6675.field_1689.method_2654() + '%'
                );
            } else {
                MessageBox.method_772(MessageBox.field_929);
            }
            if (ShaderManager.isPreloadingShaders()) {
                MessageBox.method_771(
                    MessageBox.field_930,
                    LocalisedText.field_2454[field_6675.clientParameters.field_2010.value.id] + ShaderManager.method_562() + '%'
                );
            } else {
                MessageBox.method_772(MessageBox.field_930);
            }
            if (ShaderManager.showShaderProgress()) {
                MessageBox.method_771(MessageBox.field_931, LocalisedText.field_2453[field_6675.clientParameters.field_2010.value.id]);
            } else {
                MessageBox.method_772(MessageBox.field_931);
            }
            MessageBox.mainDraw();
            GameActivityOverlay.#method_5135();
        } else {
            field_6675.field_3094.mainDraw(field_6677);
        }
        field_6675.field_266.method_1277();
        field_6677++;
        {
            if (field_6675.field_3830.method_3795()) {
                field_6675.field_3830.method_3796(field_6675.field_266.method_1305());
            }
            field_6675.field_266.method_1304();
        }
    }

    // 780 obf: bootstrap.kw.h
    static #method_5135(): void {
        {
            const var1 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('gameactivity');
            if (var1 !== null && field_6677 % 20 === 0) {
                const var2 = RenderResourceTracker.method_600();
                const var3 =
                    'Tex:' +
                    Math.floor(var2.texMemoryUsage / 1024 / 1024) +
                    ' (' +
                    Math.floor(var2.field_840 / 1024 / 1024) +
                    ',' +
                    Math.floor(var2.field_841 / 1024 / 1024) +
                    ')';
                const var4 =
                    'VBO:' +
                    Math.floor(var2.vboMemoryUsage / 1024 / 1024) +
                    ' (' +
                    Math.floor(var2.field_842 / 1024 / 1024) +
                    ',' +
                    Math.floor(var2.field_843 / 1024 / 1024) +
                    ',' +
                    Math.floor(var2.field_844 / 1024 / 1024) +
                    ')';
                const var5 = 'FBO:' + Math.floor(var2.fboMemoryUsage / 1024 / 1024) + ' (' + var2.allocatedFramebufferCount + ')';
                const var6 =
                    ' VAttArr: ' + field_6675.field_266.method_1301() + ' enabled, ' + field_6675.field_266.method_1302() + ' disabled';
                const var7 = ' OnCard: ' + var3 + ' ' + var4 + ' ' + var5 + ' MB (Entities: ' + var2.field_838 + ')';
                const var8 =
                    ' Particles: ' +
                    field_6675.field_266.method_858() +
                    ' (' +
                    field_6675.field_266.method_886() +
                    ',' +
                    field_6675.field_266.method_1299() +
                    ',' +
                    field_6675.field_266.method_1297() +
                    ',' +
                    field_6675.field_266.method_1295() +
                    ',' +
                    field_6675.field_266.method_850() +
                    ')';
                (var1 as typeof var1 & { textContent: string }).textContent =
                    'Batches: ' +
                    field_6675.field_266.method_1290() +
                    '/' +
                    field_6675.field_266.method_1291() +
                    ' Tris: ' +
                    field_6675.field_266.method_1292() +
                    ' TexBinds: ' +
                    field_6675.field_266.method_1289() +
                    var8 +
                    var7 +
                    var6;
            }
        }
    }
}
