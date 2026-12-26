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

// 783 obf: bootstrap.zp.g
let field_5986: {
    // 783 obf: bootstrap._bh
    field_159: {
        field_215: unknown;
        mainDraw: () => void;
        method_710: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        getCanvasWidth: () => unknown;
        getCanvasHeight: () => unknown;
        method_808: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        method_1552: () => void;
        method_1580: () => unknown;
        method_1579: () => void;
        method_1576: () => string;
        method_1577: () => string;
        method_1273: () => string;
        method_1136: () => string;
        method_1574: () => string;
        method_1572: () => string;
        method_1570: () => string;
        method_1265: () => string;
        method_1565: () => string;
        method_1566: () => string;
        method_1567: () => string;
        method_1564: () => string;
    };
    // 783 obf: bootstrap._bi
    js5ResourceProvider: unknown;
    // 783 obf: bootstrap._cjx
    field_2677: unknown;

    // 783 obf: bootstrap._cjm
    method_2116: () =>
        | { field_1628: { getValue: () => unknown } }
        | {
              method_1596: (
                  arg0: {
                      field_215: unknown;
                      mainDraw: () => unknown;
                      method_710: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      getCanvasWidth: () => unknown;
                      getCanvasHeight: () => unknown;
                      method_808: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      method_1552: () => unknown;
                      method_1580: () => unknown;
                      method_1579: () => unknown;
                      method_1576: () => unknown;
                      method_1577: () => unknown;
                      method_1273: () => unknown;
                      method_1136: () => unknown;
                      method_1574: () => unknown;
                      method_1572: () => unknown;
                      method_1570: () => unknown;
                      method_1265: () => unknown;
                      method_1565: () => unknown;
                      method_1566: () => unknown;
                      method_1567: () => unknown;
                      method_1564: () => unknown;
                  },
                  arg1: unknown
              ) => void;
          };

    // 783 obf: bootstrap._cjs
    method_2660: () => unknown;
    // 783 obf: bootstrap._cju
    field_2517: typeof AssetBuilder;
    // 783 obf: bootstrap._cjv
    field_3663: { method_46: () => void };
    // 783 obf: bootstrap._cmu
    field_1691: {
        method_644: (arg0: number, arg1: unknown) => void;
        method_2665: () => unknown;
        method_3398: () => unknown;
        method_3399: () => string;
    };
    // 783 obf: bootstrap._bwm
    field_1693: typeof GameStateManager;
    // 783 obf: bootstrap._cjz
    sceneManager: { method_1745: () => { method_2665: () => unknown } };
    // 783 obf: bootstrap.clientParameters
    clientParameters: { field_2271: { value: { id: number } } };
    // 783 obf: bootstrap._clb
    field_2649: {
        method_2258: () => { method_2172: (arg0: unknown) => { packet: unknown }; method_2173: (arg0: { packet: unknown }) => void };
    };
    // 783 obf: bootstrap._ckj
    field_1694: typeof InterfaceManager;
    // 783 obf: bootstrap._cnb
    field_2679: { method_3400: () => unknown; method_3401: (arg0: unknown) => void };
};
// 783 obf: bootstrap.zp.f
let field_5987: unknown;
// 783 obf: bootstrap.zp.b
let field_5988 = 0;
// 783 obf: bootstrap.zp.e
let field_5989 = false;

// 783 obf: bootstrap.zp.h
const method_4701 = (arg0: {
    method_2172: (arg0: unknown) => {
        packet: {
            method_454: (arg0: number) => void;
            method_497: (arg0: unknown) => void;
            method_495: (arg0: number) => void;
            method_496: (arg0: number) => void;
            method_506: (arg0: number) => void;
        };
    };
    method_2173: (arg0: {
        packet: {
            method_454: (arg0: number) => void;
            method_497: (arg0: number) => void;
            method_495: (arg0: number) => void;
            method_496: (arg0: number) => void;
            method_506: (arg0: number) => void;
        };
    }) => void;
}): void => {
    DeferredActionQueue.method_2594({
        // 783 obf: bootstrap.zp._who
        method_2595(): void {
            const var1 = arg0.method_2172(ClientProt.field_2484);
            var1.packet.method_454(Math.min(Math.floor(GraphicsAutoSetup.method_1322(GraphicsAutoSetup.field_1411)), 255));
            var1.packet.method_454(Math.min(Math.floor(GraphicsAutoSetup.method_1322(GraphicsAutoSetup.field_1410)), 255));
            var1.packet.method_497(Math.min(Math.floor(GraphicsAutoSetup.method_1322(GraphicsAutoSetup.field_372)), 255));
            var1.packet.method_495(Math.min(Math.floor(GraphicsAutoSetup.method_1322(GraphicsAutoSetup.field_1413)), 255));
            var1.packet.method_497(Math.min(Math.floor(GraphicsAutoSetup.method_1322(GraphicsAutoSetup.field_1412)), 255));
            var1.packet.method_497((field_5986.method_2116() as { field_1628: { getValue: () => unknown } }).field_1628.getValue());
            var1.packet.method_496(Math.min(Math.floor(GraphicsAutoSetup.method_1322(GraphicsAutoSetup.FXAA)), 255));
            var1.packet.method_506(Math.min(Math.floor(GraphicsAutoSetup.method_1322(GraphicsAutoSetup.field_1414)), 65535));
            arg0.method_2173(var1);
        }
    });
};

// 783 obf: bootstrap.zp.d
// 783 obf: bootstrap.zp
export class GameActivityOverlay {
    private constructor() {}

    // 783 obf: bootstrap.zp._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._bh
        field_159: {
            field_215: unknown;
            mainDraw: () => void;
            method_710: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            getCanvasWidth: () => unknown;
            getCanvasHeight: () => unknown;
            method_808: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            method_1552: () => void;
            method_1580: () => unknown;
            method_1579: () => void;
            method_1576: () => string;
            method_1577: () => string;
            method_1273: () => string;
            method_1136: () => string;
            method_1574: () => string;
            method_1572: () => string;
            method_1570: () => string;
            method_1265: () => string;
            method_1565: () => string;
            method_1566: () => string;
            method_1567: () => string;
            method_1564: () => string;
        };
        // 783 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 783 obf: bootstrap._cjx
        field_2677: typeof FontProvider;

        // 783 obf: bootstrap._cjm
        method_2116: () =>
            | { field_1628: { getValue: () => unknown } }
            | {
                  method_1596: (
                      arg0: {
                          field_215: unknown;
                          mainDraw: () => unknown;
                          method_710: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                          getCanvasWidth: () => unknown;
                          getCanvasHeight: () => unknown;
                          method_808: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                          method_1552: () => unknown;
                          method_1580: () => unknown;
                          method_1579: () => unknown;
                          method_1576: () => unknown;
                          method_1577: () => unknown;
                          method_1273: () => unknown;
                          method_1136: () => unknown;
                          method_1574: () => unknown;
                          method_1572: () => unknown;
                          method_1570: () => unknown;
                          method_1265: () => unknown;
                          method_1565: () => unknown;
                          method_1566: () => unknown;
                          method_1567: () => unknown;
                          method_1564: () => unknown;
                      },
                      arg1: unknown
                  ) => void;
              };

        // 783 obf: bootstrap._cjs
        method_2660: () => unknown;
        // 783 obf: bootstrap._cju
        field_2517: typeof AssetBuilder;
        // 783 obf: bootstrap._cjv
        field_3663: AssetBuilder2;
        // 783 obf: bootstrap._cmu
        field_1691: {
            method_644: (arg0: number, arg1: unknown) => void;
            method_2665: () => unknown;
            method_3398: () => unknown;
            method_3399: () => string;
        };
        // 783 obf: bootstrap._bwm
        field_1693: typeof GameStateManager;
        // 783 obf: bootstrap._cjz
        sceneManager: { method_1745: () => { method_2665: () => unknown } };
        // 783 obf: bootstrap.clientParameters
        clientParameters: { field_2271: { value: { id: number } } };
        // 783 obf: bootstrap._clb
        field_2649: {
            method_2258: () => { method_2172: (arg0: unknown) => { packet: unknown }; method_2173: (arg0: { packet: unknown }) => void };
        };
        // 783 obf: bootstrap._ckj
        field_1694: typeof InterfaceManager;
        // 783 obf: bootstrap._cnb
        field_2679: { method_3400: () => unknown; method_3401: (arg0: unknown) => void };
    }): void {
        field_5986 = arg0;
        field_5987 = field_5986.field_159.field_215;
        (HardCodedSprites.method_1 as ((arg0: typeof field_5986) => void) & typeof HardCodedSprites.method_1)(field_5986);
        (MessageBox.method_1 as ((arg0: unknown, arg1: unknown, arg2: unknown) => void) & typeof MessageBox.method_1)(
            field_5986.field_159,
            field_5986.js5ResourceProvider,
            field_5986.field_2677
        );
    }

    // 783 obf: bootstrap.zp._io
    static mainDraw(): void {
        HardCodedSprites.mainDraw();
        field_5986.field_159.mainDraw();
        field_5986.field_159.method_710(0, 0, field_5986.field_159.getCanvasWidth(), field_5986.field_159.getCanvasHeight());
        field_5986.field_159.method_808(0, 0, field_5986.field_159.getCanvasWidth(), field_5986.field_159.getCanvasHeight());
        if (field_5986.method_2660()) {
            field_5986.field_2517.method_46();
            field_5986.field_3663.method_46();
            field_5986.field_1691.method_644(field_5988, field_5986.field_1693.method_1746());
            const var1 = field_5986.sceneManager.method_1745();
            if (var1 !== null) {
                EffectManager.method_1056(var1.method_2665() as EffectState);
            }
            if (GraphicsAutoSetup.isAutoSetupRunning()) {
                field_5989 = true;
                MessageBox.method_1149(MessageBox.field_1273, LocalisedText.field_594[field_5986.clientParameters.field_2271.value.id]);
                GraphicsAutoSetup.mainDraw();
            } else {
                if (field_5989) {
                    MessageBox.method_1150(MessageBox.field_1273);
                    (field_5986.method_2116() as { method_1596: (arg0: unknown, arg1: unknown) => void }).method_1596(
                        field_5986.field_159,
                        field_5986.field_1691.method_2665()
                    );
                    (
                        method_4701 as ((arg0: {
                            method_2172: (arg0: unknown) => { packet: unknown };
                            method_2173: (arg0: { packet: unknown }) => void;
                        }) => void) &
                            typeof method_4701
                    )(field_5986.field_2649.method_2258());
                    field_5989 = false;
                }
                field_5986.field_1694.mainDraw(field_5988);
            }
            if (field_5986.field_1691.method_3398()) {
                MessageBox.method_1149(
                    MessageBox.field_1270,
                    LocalisedText.field_1975[field_5986.clientParameters.field_2271.value.id] + field_5986.field_1691.method_3399() + '%'
                );
            } else {
                MessageBox.method_1150(MessageBox.field_1270);
            }
            if (ShaderManager.isPreloadingShaders()) {
                MessageBox.method_1149(
                    MessageBox.field_1271,
                    LocalisedText.field_1974[field_5986.clientParameters.field_2271.value.id] + ShaderManager.method_693() + '%'
                );
            } else {
                MessageBox.method_1150(MessageBox.field_1271);
            }
            if (ShaderManager.showShaderProgress()) {
                MessageBox.method_1149(MessageBox.field_1272, LocalisedText.field_1973[field_5986.clientParameters.field_2271.value.id]);
            } else {
                MessageBox.method_1150(MessageBox.field_1272);
            }
            MessageBox.mainDraw();
            GameActivityOverlay.#method_4702();
        } else {
            field_5986.field_1694.mainDraw(field_5988);
        }
        field_5986.field_159.method_1552();
        field_5988++;
        {
            if (field_5986.field_2679.method_3400()) {
                field_5986.field_2679.method_3401(field_5986.field_159.method_1580());
            }
            field_5986.field_159.method_1579();
        }
    }

    // 783 obf: bootstrap.zp.i
    static #method_4702(): void {
        {
            const var1 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('gameactivity');
            if (var1 !== null && field_5988 % 20 === 0) {
                const var2 = RenderResourceTracker.method_49();
                const var3 =
                    'Tex:' +
                    Math.floor(var2.texMemoryUsage / 1024 / 1024) +
                    ' (' +
                    Math.floor(var2.field_66 / 1024 / 1024) +
                    ',' +
                    Math.floor(var2.field_67 / 1024 / 1024) +
                    ')';
                const var4 =
                    'VBO:' +
                    Math.floor(var2.vboMemoryUsage / 1024 / 1024) +
                    ' (' +
                    Math.floor(var2.field_68 / 1024 / 1024) +
                    ',' +
                    Math.floor(var2.field_69 / 1024 / 1024) +
                    ',' +
                    Math.floor(var2.field_70 / 1024 / 1024) +
                    ')';
                const var5 = 'FBO:' + Math.floor(var2.fboMemoryUsage / 1024 / 1024) + ' (' + var2.allocatedFramebufferCount + ')';
                const var6 =
                    ' VAttArr: ' + field_5986.field_159.method_1576() + ' enabled, ' + field_5986.field_159.method_1577() + ' disabled';
                const var7 = ' OnCard: ' + var3 + ' ' + var4 + ' ' + var5 + ' MB (Entities: ' + var2.field_64 + ')';
                const var8 =
                    ' Particles: ' +
                    field_5986.field_159.method_1273() +
                    ' (' +
                    field_5986.field_159.method_1136() +
                    ',' +
                    field_5986.field_159.method_1574() +
                    ',' +
                    field_5986.field_159.method_1572() +
                    ',' +
                    field_5986.field_159.method_1570() +
                    ',' +
                    field_5986.field_159.method_1265() +
                    ')';
                (var1 as typeof var1 & { textContent: string }).textContent =
                    'Batches: ' +
                    field_5986.field_159.method_1565() +
                    '/' +
                    field_5986.field_159.method_1566() +
                    ' Tris: ' +
                    field_5986.field_159.method_1567() +
                    ' TexBinds: ' +
                    field_5986.field_159.method_1564() +
                    var8 +
                    var7 +
                    var6;
            }
        }
    }
}
