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

// 789 obf: bootstrap.bge.f
let field_6744: {
    // 789 obf: bootstrap._bj
    field_259: {
        field_928: unknown;
        mainDraw: () => void;
        method_248: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        getCanvasWidth: () => unknown;
        getCanvasHeight: () => unknown;
        method_193: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        method_1328: () => void;
        method_1356: () => unknown;
        method_1355: () => void;
        method_1352: () => string;
        method_1353: () => string;
        method_972: () => string;
        method_410: () => string;
        method_1350: () => string;
        method_1348: () => string;
        method_1346: () => string;
        method_964: () => string;
        method_1341: () => string;
        method_1342: () => string;
        method_1343: () => string;
        method_1340: () => string;
    };
    // 789 obf: bootstrap._bk
    js5ResourceProvider: unknown;
    // 789 obf: bootstrap._ckp
    field_1964: unknown;

    // 789 obf: bootstrap._cki
    method_2233: () =>
        | { field_1135: { getValue: () => unknown } }
        | {
              method_1062: (
                  arg0: {
                      field_928: unknown;
                      mainDraw: () => unknown;
                      method_248: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      getCanvasWidth: () => unknown;
                      getCanvasHeight: () => unknown;
                      method_193: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                      method_1328: () => unknown;
                      method_1356: () => unknown;
                      method_1355: () => unknown;
                      method_1352: () => unknown;
                      method_1353: () => unknown;
                      method_972: () => unknown;
                      method_410: () => unknown;
                      method_1350: () => unknown;
                      method_1348: () => unknown;
                      method_1346: () => unknown;
                      method_964: () => unknown;
                      method_1341: () => unknown;
                      method_1342: () => unknown;
                      method_1343: () => unknown;
                      method_1340: () => unknown;
                  },
                  arg1: unknown
              ) => void;
          };
    // 789 obf: bootstrap._ckn
    field_1585: typeof AssetBuilder;
    // 789 obf: bootstrap._cko
    field_3961: { method_138: () => void };
    // 789 obf: bootstrap._cnp
    field_1706: {
        method_1944: (arg0: number, arg1: unknown) => void;
        method_1998: () => unknown;
        method_3052: () => unknown;
        method_2829: () => string;
    };
    // 789 obf: bootstrap._bxb
    field_1482: typeof GameStateManager;
    // 789 obf: bootstrap._ckr
    sceneManager: { method_1785: () => { method_1998: () => unknown } };
    // 789 obf: bootstrap.clientParameters
    clientParameters: { field_2498: { value: { id: number } } };
    // 789 obf: bootstrap._clq
    field_2370: {
        method_2228: () => { method_2082: (arg0: unknown) => { packet: unknown }; method_2083: (arg0: { packet: unknown }) => void };
    };
    // 789 obf: bootstrap._coj
    interfaceManager: typeof InterfaceManager;
    // 789 obf: bootstrap._coc
    field_4151: { method_3153: () => unknown; method_3154: (arg0: unknown) => void };
};
// 789 obf: bootstrap.bge.e
let field_6745: unknown;
// 789 obf: bootstrap.bge.b
let field_6746 = 0;
// 789 obf: bootstrap.bge.d
let field_6747 = false;

// 789 obf: bootstrap.bge.g
const method_5225 = (arg0: {
    method_2082: (arg0: unknown) => {
        packet: {
            method_319: (arg0: number) => void;
            method_320: (arg0: unknown) => void;
            method_186: (arg0: number) => void;
            method_187: (arg0: number) => void;
        };
    };
    method_2083: (arg0: {
        packet: {
            method_319: (arg0: number) => void;
            method_320: (arg0: number) => void;
            method_186: (arg0: number) => void;
            method_187: (arg0: number) => void;
        };
    }) => void;
}): void => {
    DeferredActionQueue.method_2747({
        // 789 obf: bootstrap.bge._wuy
        method_2748(): void {
            const var1 = arg0.method_2082(ClientProt.field_2368);
            var1.packet.method_319(Math.min(Math.floor(GraphicsAutoSetup.method_1040(GraphicsAutoSetup.field_1097)), 255));
            var1.packet.method_319(Math.min(Math.floor(GraphicsAutoSetup.method_1040(GraphicsAutoSetup.field_1094)), 255));
            var1.packet.method_320(Math.min(Math.floor(GraphicsAutoSetup.method_1040(GraphicsAutoSetup.field_544)), 255));
            var1.packet.method_320(Math.min(Math.floor(GraphicsAutoSetup.method_1040(GraphicsAutoSetup.FXAA)), 255));
            var1.packet.method_186(Math.min(Math.floor(GraphicsAutoSetup.method_1040(GraphicsAutoSetup.field_1098)), 65535));
            var1.packet.method_187(Math.min(Math.floor(GraphicsAutoSetup.method_1040(GraphicsAutoSetup.field_1095)), 255));
            var1.packet.method_320(Math.min(Math.floor(GraphicsAutoSetup.method_1040(GraphicsAutoSetup.field_1096)), 255));
            var1.packet.method_320((field_6744.method_2233() as { field_1135: { getValue: () => unknown } }).field_1135.getValue());
            arg0.method_2083(var1);
        }
    });
};

// 789 obf: bootstrap.bge.c
// 789 obf: bootstrap.bge
export class GameActivityOverlay {
    private constructor() {}

    // 789 obf: bootstrap.bge._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._bj
        field_259: {
            field_928: unknown;
            mainDraw: () => void;
            method_248: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            getCanvasWidth: () => unknown;
            getCanvasHeight: () => unknown;
            method_193: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
            method_1328: () => void;
            method_1356: () => unknown;
            method_1355: () => void;
            method_1352: () => string;
            method_1353: () => string;
            method_972: () => string;
            method_410: () => string;
            method_1350: () => string;
            method_1348: () => string;
            method_1346: () => string;
            method_964: () => string;
            method_1341: () => string;
            method_1342: () => string;
            method_1343: () => string;
            method_1340: () => string;
        };
        // 789 obf: bootstrap._bk
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 789 obf: bootstrap._ckp
        field_1964: typeof FontProvider;

        // 789 obf: bootstrap._cki
        method_2233: () =>
            | { field_1135: { getValue: () => unknown } }
            | {
                  method_1062: (
                      arg0: {
                          field_928: unknown;
                          mainDraw: () => unknown;
                          method_248: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                          getCanvasWidth: () => unknown;
                          getCanvasHeight: () => unknown;
                          method_193: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                          method_1328: () => unknown;
                          method_1356: () => unknown;
                          method_1355: () => unknown;
                          method_1352: () => unknown;
                          method_1353: () => unknown;
                          method_972: () => unknown;
                          method_410: () => unknown;
                          method_1350: () => unknown;
                          method_1348: () => unknown;
                          method_1346: () => unknown;
                          method_964: () => unknown;
                          method_1341: () => unknown;
                          method_1342: () => unknown;
                          method_1343: () => unknown;
                          method_1340: () => unknown;
                      },
                      arg1: unknown
                  ) => void;
              };
        // 789 obf: bootstrap._ckn
        field_1585: typeof AssetBuilder;
        // 789 obf: bootstrap._cko
        field_3961: AssetBuilder2;
        // 789 obf: bootstrap._cnp
        field_1706: {
            method_1944: (arg0: number, arg1: unknown) => void;
            method_1998: () => unknown;
            method_3052: () => unknown;
            method_2829: () => string;
        };
        // 789 obf: bootstrap._bxb
        field_1482: typeof GameStateManager;
        // 789 obf: bootstrap._ckr
        sceneManager: { method_1785: () => { method_1998: () => unknown } };
        // 789 obf: bootstrap.clientParameters
        clientParameters: { field_2498: { value: { id: number } } };
        // 789 obf: bootstrap._clq
        field_2370: {
            method_2228: () => { method_2082: (arg0: unknown) => { packet: unknown }; method_2083: (arg0: { packet: unknown }) => void };
        };
        // 789 obf: bootstrap._coj
        interfaceManager: typeof InterfaceManager;
        // 789 obf: bootstrap._coc
        field_4151: { method_3153: () => unknown; method_3154: (arg0: unknown) => void };
    }): void {
        field_6744 = arg0;
        {
            field_6745 = field_6744.field_259.field_928;
            (HardCodedSprites.method_27 as ((arg0: typeof field_6744) => void) & typeof HardCodedSprites.method_27)(field_6744);
            (MessageBox.method_27 as ((arg0: unknown, arg1: unknown, arg2: unknown) => void) & typeof MessageBox.method_27)(
                field_6744.field_259,
                field_6744.js5ResourceProvider,
                field_6744.field_1964
            );
        }
    }

    // 789 obf: bootstrap.bge._it
    static mainDraw(): void {
        {
            HardCodedSprites.mainDraw();
            field_6744.field_259.mainDraw();
            field_6744.field_259.method_248(0, 0, field_6744.field_259.getCanvasWidth(), field_6744.field_259.getCanvasHeight());
            field_6744.field_259.method_193(0, 0, field_6744.field_259.getCanvasWidth(), field_6744.field_259.getCanvasHeight());
            {
                field_6744.field_1585.method_138();
                field_6744.field_3961.method_138();
                field_6744.field_1706.method_1944(field_6746, field_6744.field_1482.method_1492());
                const var1 = field_6744.sceneManager.method_1785();
                if (var1 !== null) {
                    EffectManager.method_716(var1.method_1998() as EffectState);
                }
                if (GraphicsAutoSetup.isAutoSetupRunning()) {
                    field_6747 = true;
                    MessageBox.method_929(MessageBox.field_933, LocalisedText.field_1255[field_6744.clientParameters.field_2498.value.id]);
                    GraphicsAutoSetup.mainDraw();
                } else {
                    if (field_6747) {
                        MessageBox.method_930(MessageBox.field_933);
                        (field_6744.method_2233() as { method_1062: (arg0: unknown, arg1: unknown) => void }).method_1062(
                            field_6744.field_259,
                            field_6744.field_1706.method_1998()
                        );
                        (
                            method_5225 as ((arg0: {
                                method_2082: (arg0: unknown) => { packet: unknown };
                                method_2083: (arg0: { packet: unknown }) => void;
                            }) => void) &
                                typeof method_5225
                        )(field_6744.field_2370.method_2228());
                        field_6747 = false;
                    }
                    field_6744.interfaceManager.mainDraw(field_6746);
                }
                if (field_6744.field_1706.method_3052()) {
                    MessageBox.method_929(
                        MessageBox.field_930,
                        LocalisedText.field_2861[field_6744.clientParameters.field_2498.value.id] +
                            field_6744.field_1706.method_2829() +
                            '%'
                    );
                } else {
                    MessageBox.method_930(MessageBox.field_930);
                }
                if (ShaderManager.isPreloadingShaders()) {
                    MessageBox.method_929(
                        MessageBox.field_931,
                        LocalisedText.field_2860[field_6744.clientParameters.field_2498.value.id] + ShaderManager.method_505() + '%'
                    );
                } else {
                    MessageBox.method_930(MessageBox.field_931);
                }
                if (ShaderManager.showShaderProgress()) {
                    MessageBox.method_929(MessageBox.field_932, LocalisedText.field_2859[field_6744.clientParameters.field_2498.value.id]);
                } else {
                    MessageBox.method_930(MessageBox.field_932);
                }
                MessageBox.mainDraw();
                GameActivityOverlay.#method_5226();
            }
            field_6744.field_259.method_1328();
            field_6746++;
            {
                if (field_6744.field_4151.method_3153()) {
                    field_6744.field_4151.method_3154(field_6744.field_259.method_1356());
                }
                field_6744.field_259.method_1355();
            }
        }
    }

    // 789 obf: bootstrap.bge.h
    static #method_5226(): void {
        {
            const var1 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('gameactivity');
            if (var1 !== null && field_6746 % 20 === 0) {
                const var2 = RenderResourceTracker.method_161();
                const var3 =
                    'Tex:' +
                    Math.floor(var2.texMemoryUsage / 1024 / 1024) +
                    ' (' +
                    Math.floor(var2.field_227 / 1024 / 1024) +
                    ',' +
                    Math.floor(var2.field_228 / 1024 / 1024) +
                    ')';
                const var4 =
                    'VBO:' +
                    Math.floor(var2.vboMemoryUsage / 1024 / 1024) +
                    ' (' +
                    Math.floor(var2.field_229 / 1024 / 1024) +
                    ',' +
                    Math.floor(var2.field_230 / 1024 / 1024) +
                    ',' +
                    Math.floor(var2.field_231 / 1024 / 1024) +
                    ')';
                const var5 = 'FBO:' + Math.floor(var2.fboMemoryUsage / 1024 / 1024) + ' (' + var2.allocatedFramebufferCount + ')';
                const var6 =
                    ' VAttArr: ' + field_6744.field_259.method_1352() + ' enabled, ' + field_6744.field_259.method_1353() + ' disabled';
                const var7 = ' OnCard: ' + var3 + ' ' + var4 + ' ' + var5 + ' MB (Entities: ' + var2.field_225 + ')';
                const var8 =
                    ' Particles: ' +
                    field_6744.field_259.method_972() +
                    ' (' +
                    field_6744.field_259.method_410() +
                    ',' +
                    field_6744.field_259.method_1350() +
                    ',' +
                    field_6744.field_259.method_1348() +
                    ',' +
                    field_6744.field_259.method_1346() +
                    ',' +
                    field_6744.field_259.method_964() +
                    ')';
                (var1 as typeof var1 & { textContent: string }).textContent =
                    'Batches: ' +
                    field_6744.field_259.method_1341() +
                    '/' +
                    field_6744.field_259.method_1342() +
                    ' Tris: ' +
                    field_6744.field_259.method_1343() +
                    ' TexBinds: ' +
                    field_6744.field_259.method_1340() +
                    var8 +
                    var7 +
                    var6;
            }
        }
    }
}
