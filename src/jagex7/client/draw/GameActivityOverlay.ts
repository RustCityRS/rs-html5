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

// 855 obf: bootstrap.cak.g
let field_6628: {
    // 855 obf: bootstrap._bi
    field_129: {
        field_1107: unknown;
        mainDraw: () => void;
        method_203: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        getCanvasWidth: () => unknown;
        getCanvasHeight: () => unknown;
        method_185: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        method_1081: () => void;
        method_1111: () => unknown;
        method_1110: () => void;
        method_1107: () => string;
        method_1108: () => string;
        method_895: () => string;
        method_750: () => string;
        method_1105: () => string;
        method_1103: () => string;
        method_1101: () => string;
        method_887: () => string;
        method_1096: () => string;
        method_1097: () => string;
        method_1098: () => string;
        method_1095: () => string;
    };
    // 855 obf: bootstrap._bj
    js5ResourceProvider: unknown;
    // 855 obf: bootstrap._cku
    field_1601: unknown;

    // 855 obf: bootstrap._ckn
    method_1315: () =>
        | { field_1927: { getValue: () => unknown } }
        | {
              method_1652: (
                  arg0: {
                      field_1107: unknown;
                      mainDraw: () => unknown;
                      method_203: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      getCanvasWidth: () => unknown;
                      getCanvasHeight: () => unknown;
                      method_185: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      method_1081: () => unknown;
                      method_1111: () => unknown;
                      method_1110: () => unknown;
                      method_1107: () => unknown;
                      method_1108: () => unknown;
                      method_895: () => unknown;
                      method_750: () => unknown;
                      method_1105: () => unknown;
                      method_1103: () => unknown;
                      method_1101: () => unknown;
                      method_887: () => unknown;
                      method_1096: () => unknown;
                      method_1097: () => unknown;
                      method_1098: () => unknown;
                      method_1095: () => unknown;
                  },
                  arg1: unknown
              ) => void;
          };
    // 855 obf: bootstrap._ckr
    field_2016: typeof AssetBuilder;
    // 855 obf: bootstrap._cks
    field_3949: { service: () => void };
    // 855 obf: bootstrap._cnr
    field_2774: {
        method_2378: (arg0: number, arg1: unknown) => void;
        method_2387: () => unknown;
        method_2405: () => unknown;
        method_2406: () => string;
    };
    // 855 obf: bootstrap._bwq
    field_1322: typeof GameStateManager;
    // 855 obf: bootstrap._ckv
    sceneManager: { method_1323: () => { method_2387: () => unknown } };
    // 855 obf: bootstrap.clientParameters
    clientParameters: { field_1633: { value: { id: number } } };
    // 855 obf: bootstrap._clt
    field_1579: {
        method_1155: () => { method_1157: (arg0: unknown) => { packet: unknown }; method_1156: (arg0: { packet: unknown }) => void };
    };
    // 855 obf: bootstrap._coj
    interfaceManager: typeof InterfaceManager;
    // 855 obf: bootstrap._coc
    field_3936: { method_3861: () => unknown; method_3862: (arg0: unknown) => void };
};
// 855 obf: bootstrap.cak.i
let field_6629: unknown;
// 855 obf: bootstrap.cak.c
let field_6630 = 0;
// 855 obf: bootstrap.cak.e
let field_6631 = false;

// 855 obf: bootstrap.cak.h
const method_5252 = (arg0: {
    method_1157: (arg0: unknown) => {
        packet: {
            method_179: (arg0: number) => void;
            method_676: (arg0: unknown) => void;
            method_675: (arg0: number) => void;
            method_683: (arg0: number) => void;
            method_674: (arg0: number) => void;
        };
    };
    method_1156: (arg0: {
        packet: {
            method_179: (arg0: number) => void;
            method_676: (arg0: number) => void;
            method_675: (arg0: number) => void;
            method_683: (arg0: number) => void;
            method_674: (arg0: number) => void;
        };
    }) => void;
}): void => {
    DeferredActionQueue.method_3545({
        // 855 obf: bootstrap.cak._yce
        method_3546(): void {
            const var1 = arg0.method_1157(ClientProt.field_1553);
            var1.packet.method_179(Math.min(Math.floor(GraphicsAutoSetup.method_1637(GraphicsAutoSetup.field_1893)), 255));
            var1.packet.method_179(Math.min(Math.floor(GraphicsAutoSetup.method_1637(GraphicsAutoSetup.field_1896)), 255));
            var1.packet.method_676((field_6628.method_1315() as { field_1927: { getValue: () => unknown } }).field_1927.getValue());
            var1.packet.method_675(Math.min(Math.floor(GraphicsAutoSetup.method_1637(GraphicsAutoSetup.field_744)), 255));
            var1.packet.method_179(Math.min(Math.floor(GraphicsAutoSetup.method_1637(GraphicsAutoSetup.field_1895)), 255));
            var1.packet.method_683(Math.min(Math.floor(GraphicsAutoSetup.method_1637(GraphicsAutoSetup.field_1897)), 65535));
            var1.packet.method_179(Math.min(Math.floor(GraphicsAutoSetup.method_1637(GraphicsAutoSetup.field_1894)), 255));
            var1.packet.method_674(Math.min(Math.floor(GraphicsAutoSetup.method_1637(GraphicsAutoSetup.FXAA)), 255));
            arg0.method_1156(var1);
        }
    });
};

// 855 obf: bootstrap.cak.d
// 855 obf: bootstrap.cak
export class GameActivityOverlay {
    private constructor() {}

    // 855 obf: bootstrap.cak._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._bi
        field_129: {
            field_1107: unknown;
            mainDraw: () => void;
            method_203: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            getCanvasWidth: () => unknown;
            getCanvasHeight: () => unknown;
            method_185: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            method_1081: () => void;
            method_1111: () => unknown;
            method_1110: () => void;
            method_1107: () => string;
            method_1108: () => string;
            method_895: () => string;
            method_750: () => string;
            method_1105: () => string;
            method_1103: () => string;
            method_1101: () => string;
            method_887: () => string;
            method_1096: () => string;
            method_1097: () => string;
            method_1098: () => string;
            method_1095: () => string;
        };
        // 855 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 855 obf: bootstrap._cku
        field_1601: typeof FontProvider;

        // 855 obf: bootstrap._ckn
        method_1315: () =>
            | { field_1927: { getValue: () => unknown } }
            | {
                  method_1652: (
                      arg0: {
                          field_1107: unknown;
                          mainDraw: () => unknown;
                          method_203: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                          getCanvasWidth: () => unknown;
                          getCanvasHeight: () => unknown;
                          method_185: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                          method_1081: () => unknown;
                          method_1111: () => unknown;
                          method_1110: () => unknown;
                          method_1107: () => unknown;
                          method_1108: () => unknown;
                          method_895: () => unknown;
                          method_750: () => unknown;
                          method_1105: () => unknown;
                          method_1103: () => unknown;
                          method_1101: () => unknown;
                          method_887: () => unknown;
                          method_1096: () => unknown;
                          method_1097: () => unknown;
                          method_1098: () => unknown;
                          method_1095: () => unknown;
                      },
                      arg1: unknown
                  ) => void;
              };
        // 855 obf: bootstrap._ckr
        field_2016: typeof AssetBuilder;
        // 855 obf: bootstrap._cks
        field_3949: AssetBuilder2;
        // 855 obf: bootstrap._cnr
        field_2774: {
            method_2378: (arg0: number, arg1: unknown) => void;
            method_2387: () => unknown;
            method_2405: () => unknown;
            method_2406: () => string;
        };
        // 855 obf: bootstrap._bwq
        field_1322: typeof GameStateManager;
        // 855 obf: bootstrap._ckv
        sceneManager: { method_1323: () => { method_2387: () => unknown } };
        // 855 obf: bootstrap.clientParameters
        clientParameters: { field_1633: { value: { id: number } } };
        // 855 obf: bootstrap._clt
        field_1579: {
            method_1155: () => { method_1157: (arg0: unknown) => { packet: unknown }; method_1156: (arg0: { packet: unknown }) => void };
        };
        // 855 obf: bootstrap._coj
        interfaceManager: typeof InterfaceManager;
        // 855 obf: bootstrap._coc
        field_3936: { method_3861: () => unknown; method_3862: (arg0: unknown) => void };
    }): void {
        field_6628 = arg0;
        {
            field_6629 = field_6628.field_129.field_1107;
            (HardCodedSprites.method_1 as ((arg0: typeof field_6628) => void) & typeof HardCodedSprites.method_1)(field_6628);
            (MessageBox.method_1 as ((arg0: unknown, arg1: unknown, arg2: unknown) => void) & typeof MessageBox.method_1)(
                field_6628.field_129,
                field_6628.js5ResourceProvider,
                field_6628.field_1601
            );
        }
    }

    // 855 obf: bootstrap.cak._iu
    static mainDraw(): void {
        {
            HardCodedSprites.mainDraw();
            field_6628.field_129.mainDraw();
            field_6628.field_129.method_203(0, 0, field_6628.field_129.getCanvasWidth(), field_6628.field_129.getCanvasHeight());
            field_6628.field_129.method_185(0, 0, field_6628.field_129.getCanvasWidth(), field_6628.field_129.getCanvasHeight());
            {
                field_6628.field_2016.service();
                field_6628.field_3949.service();
                field_6628.field_2774.method_2378(field_6630, field_6628.field_1322.method_2287());
                const var1 = field_6628.sceneManager.method_1323();
                if (var1 !== null) {
                    EffectManager.method_754(var1.method_2387() as EffectState);
                }
                if (GraphicsAutoSetup.isAutoSetupRunning()) {
                    field_6631 = true;
                    MessageBox.method_1627(
                        MessageBox.field_1892,
                        LocalisedText.field_1234[field_6628.clientParameters.field_1633.value.id]
                    );
                    GraphicsAutoSetup.mainDraw();
                } else {
                    if (field_6631) {
                        MessageBox.method_1628(MessageBox.field_1892);
                        (field_6628.method_1315() as { method_1652: (arg0: unknown, arg1: unknown) => void }).method_1652(
                            field_6628.field_129,
                            field_6628.field_2774.method_2387()
                        );
                        (
                            method_5252 as ((arg0: {
                                method_1157: (arg0: unknown) => { packet: unknown };
                                method_1156: (arg0: { packet: unknown }) => void;
                            }) => void) &
                                typeof method_5252
                        )(field_6628.field_1579.method_1155());
                        field_6631 = false;
                    }
                    field_6628.interfaceManager.mainDraw(field_6630);
                }
                if (field_6628.field_2774.method_2405()) {
                    MessageBox.method_1627(
                        MessageBox.field_1889,
                        LocalisedText.field_1233[field_6628.clientParameters.field_1633.value.id] +
                            field_6628.field_2774.method_2406() +
                            '%'
                    );
                } else {
                    MessageBox.method_1628(MessageBox.field_1889);
                }
                if (ShaderManager.isPreloadingShaders()) {
                    MessageBox.method_1627(
                        MessageBox.field_1890,
                        LocalisedText.field_1232[field_6628.clientParameters.field_1633.value.id] + ShaderManager.method_423() + '%'
                    );
                } else {
                    MessageBox.method_1628(MessageBox.field_1890);
                }
                if (ShaderManager.showShaderProgress()) {
                    MessageBox.method_1627(
                        MessageBox.field_1891,
                        LocalisedText.field_1231[field_6628.clientParameters.field_1633.value.id]
                    );
                } else {
                    MessageBox.method_1628(MessageBox.field_1891);
                }
                MessageBox.mainDraw();
                GameActivityOverlay.#method_5253();
            }
            field_6628.field_129.method_1081();
            field_6630++;
            {
                if (field_6628.field_3936.method_3861()) {
                    field_6628.field_3936.method_3862(field_6628.field_129.method_1111());
                }
                field_6628.field_129.method_1110();
            }
        }
    }

    // 855 obf: bootstrap.cak.j
    static #method_5253(): void {
        {
            const var1 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('gameactivity');
            if (var1 !== null && field_6630 % 20 === 0) {
                const var2 = RenderResourceTracker.method_85();
                const var3 =
                    'Tex:' +
                    Math.floor(var2.texMemoryUsage / 1024 / 1024) +
                    ' (' +
                    Math.floor(var2.field_119 / 1024 / 1024) +
                    ',' +
                    Math.floor(var2.field_120 / 1024 / 1024) +
                    ')';
                const var4 =
                    'VBO:' +
                    Math.floor(var2.vboMemoryUsage / 1024 / 1024) +
                    ' (' +
                    Math.floor(var2.field_121 / 1024 / 1024) +
                    ',' +
                    Math.floor(var2.field_122 / 1024 / 1024) +
                    ',' +
                    Math.floor(var2.field_123 / 1024 / 1024) +
                    ')';
                const var5 = 'FBO:' + Math.floor(var2.fboMemoryUsage / 1024 / 1024) + ' (' + var2.allocatedFramebufferCount + ')';
                const var6 =
                    ' VAttArr: ' + field_6628.field_129.method_1107() + ' enabled, ' + field_6628.field_129.method_1108() + ' disabled';
                const var7 = ' OnCard: ' + var3 + ' ' + var4 + ' ' + var5 + ' MB (Entities: ' + var2.field_117 + ')';
                const var8 =
                    ' Particles: ' +
                    field_6628.field_129.method_895() +
                    ' (' +
                    field_6628.field_129.method_750() +
                    ',' +
                    field_6628.field_129.method_1105() +
                    ',' +
                    field_6628.field_129.method_1103() +
                    ',' +
                    field_6628.field_129.method_1101() +
                    ',' +
                    field_6628.field_129.method_887() +
                    ')';
                (var1 as typeof var1 & { textContent: string }).textContent =
                    'Batches: ' +
                    field_6628.field_129.method_1096() +
                    '/' +
                    field_6628.field_129.method_1097() +
                    ' Tris: ' +
                    field_6628.field_129.method_1098() +
                    ' TexBinds: ' +
                    field_6628.field_129.method_1095() +
                    var8 +
                    var7 +
                    var6;
            }
        }
    }
}
