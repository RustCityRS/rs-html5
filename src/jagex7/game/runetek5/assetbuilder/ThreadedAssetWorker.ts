import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { GameShell } from '../../../framework/baseapp/GameShell';
import { MaterialManager } from '../../../graphics/runetek7/materials/MaterialManager';
import { TextureAtlasManager } from '../../../graphics/runetek7/materials/textures/TextureAtlasManager';
import { TextureAtlasSettings } from '../../../graphics/runetek7/materials/textures/TextureAtlasSettings';
import { TextureManager } from '../../../graphics/runetek7/materials/textures/TextureManager';
import { BillboardManager } from '../../../graphics/runetek7/model/billboards/BillboardManager';
import { ParticleManager } from '../../../graphics/runetek7/particles/ParticleManager';
import { class_117 } from '../../../unidentified/class_117';
import { AssetJobResult } from './AssetJobResult';
import { AssetJobStatus2 } from './AssetJobStatus2';
import { AssetTransferBuffer } from './AssetTransferBuffer';
import { AssetWorkerMessage2 } from './AssetWorkerMessage2';

const ThreadedAssetWorkerBase: new (...args: ConstructorParameters<typeof class_117>) => Omit<class_117, 'method_46'> = class_117;
// 783 obf: bootstrap.bsw
export class ThreadedAssetWorker extends ThreadedAssetWorkerBase {
    // 783 obf: bootstrap.bsw._twj
    field_3090!: (
        | {
              method_1777: (arg0: { method_798: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;
              method_1769: () => number;
              method_2150: (arg0: AssetTransferBuffer, arg1: number) => unknown;
          }
        | undefined
    )[];
    // 783 obf: bootstrap.bsw._twk
    field_3091: Worker;
    // 783 obf: bootstrap.bsw._tkh
    field_3092: AssetTransferBuffer;
    // 783 obf: bootstrap.bsw._tki
    field_3093: number | undefined;
    // 783 obf: bootstrap.bsw._tkk
    field_3094: number | undefined;
    // 783 obf: bootstrap.bsw._twl
    field_3095: boolean;

    // 783 obf: bootstrap.bsw.<init>
    constructor(arg0: number, arg1: number) {
        let var1: ThreadedAssetWorker;

        super(arg0, arg1);
        (this.field_3090 as
            | (
                  | {
                        method_1777: (arg0: { method_798: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;
                        method_1769: () => number;
                        method_2150: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                    }
                  | undefined
              )[]
            | Record<
                  number,
                  | {
                        method_1777: (arg0: { method_798: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;
                        method_1769: () => number;
                        method_2150: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                    }
                  | undefined
              >) = {};
        this.field_3091 = new Worker(GameShell.method_382().method_348() + 'g.js');
        this.field_3091.postMessage = BrowserRuntime.method_17(this.field_3091, 'postMessage');
        var1 = this;
        this.field_3091.onmessage = (arg0: {
            // 783 obf: bootstrap.data
            data: ArrayBuffer;
        }): void => {
            var1.method_2699(arg0);
        };

        this.field_3091.onerror = (arg0: unknown): void => {
            (var1.method_2700 as ((arg0_2: typeof arg0) => void) & typeof var1.method_2700)(arg0);
        };
        var1 = this;
        this.field_3092 = new AssetTransferBuffer((arg0: unknown): void => {
            (var1.field_3091.postMessage as ((arg0_2: typeof arg0, arg1: unknown[]) => void) & typeof var1.field_3091.postMessage)(arg0, [
                arg0
            ]);
        });
        this.field_3093 = undefined;
        this.field_3094 = undefined;
        this.field_3095 = false;
    }

    // 783 obf: bootstrap.bsw._iym
    method_2202(arg0: {
        // 783 obf: bootstrap._dos
        method_2143: () => number;

        // 783 obf: bootstrap._dox
        method_2144: () => number;

        // 783 obf: bootstrap._dpi
        method_2148: (arg0: AssetTransferBuffer) => void;

        // 783 obf: bootstrap._dpx
        method_1777: (arg0: { method_798: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;

        // 783 obf: bootstrap._dou
        method_1769: () => number;

        // 783 obf: bootstrap._dpk
        method_2150: (arg0: AssetTransferBuffer, arg1: number) => unknown;
    }): void {
        this.field_3092.method_2686();
        this.field_3092.method_454(arg0.method_2143());
        this.field_3092.method_2688(4);
        const var1 = this.field_3092.method_2687();
        this.field_3092.method_456(arg0.method_2144());
        arg0.method_2148(this.field_3092);
        const var2 = this.field_3092.method_2687() - var1;
        this.field_3092.method_2688(-(var2 + 4));
        this.field_3092.method_458(var2);
        this.field_3092.method_2688(var2);
        this.field_3092.method_2689();
        this.field_3090[arg0.method_2144()] = arg0;
        (this.method_2679 as ((arg0_2: typeof arg0) => void) & typeof this.method_2679)(arg0);
    }

    // 783 obf: bootstrap.bsw._pf
    method_46(): undefined {
        if (!this.field_3095) {
            this.method_2697();
            if (!this.field_3095) {
                return;
            }
        }
        this.method_2698();
        this.field_3092.method_46();
        this.field_3092.method_2682();
    }

    // 783 obf: bootstrap.bsw._twm
    method_2697(): undefined {
        if (!MaterialManager.method_900() || !BillboardManager.method_1156() || !ParticleManager.method_1266() || !TextureAtlasSettings.method_803()) {
            return;
        }
        this.field_3091.postMessage({
            messageType: AssetWorkerMessage2.field_1752,
            materialSnapshot: MaterialManager.serialize(),
            textureFloatSupported: TextureManager.method_173()
        });
        this.field_3091.postMessage({
            messageType: AssetWorkerMessage2.field_1754,
            billboardSnapshot: BillboardManager.serialize()
        });
        this.field_3091.postMessage({
            messageType: AssetWorkerMessage2.field_1756,
            particleSnapshot: ParticleManager.serialize()
        });
        this.field_3091.postMessage({
            messageType: AssetWorkerMessage2.field_1757,
            textureAtlasSettings: TextureAtlasSettings.serialize()
        });
        this.field_3095 = true;
    }

    // 783 obf: bootstrap.bsw._tks
    method_2698(): void {
        while (true) {
            if (this.field_3093 === undefined) {
                if (!this.field_3092.method_2685(5)) {
                    break;
                }
                this.field_3093 = this.field_3092.g1();
                this.field_3094 = this.field_3092.g4();
            }
            if (!this.field_3092.method_2685(this.field_3094!)) {
                break;
            }
            if (this.field_3093 === AssetWorkerMessage2.LOG) {
                console.log('%c' + this.field_3092.method_190(), 'color:#bada55');
            } else if (this.field_3093 === AssetWorkerMessage2.field_1753) {
                const var1 = this.field_3092.method_171();
                const var2 = new Uint16Array(this.field_3092.method_171());
                for (let var3 = 0; var3 < var2.length; var3++) {
                    var2[var3] = this.field_3092.method_171();
                }
                const var4 = TextureAtlasManager.method_1060(var2);
                (this.field_3090[var1]!.method_1777 as (arg0: typeof var4) => void)(var4);
                this.field_3092.method_2686();
                this.field_3092.method_454(AssetWorkerMessage2.field_1753);
                this.field_3092.method_2688(4);
                const var5 = this.field_3092.method_2687();
                this.field_3092.method_456(var1);
                (var4 as { method_798: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }).method_798(
                    this.field_3092,
                    true,
                    true
                );
                const var6 = this.field_3092.method_2687() - var5;
                this.field_3092.method_2688(-(var6 + 4));
                this.field_3092.method_458(var6);
                this.field_3092.method_2688(var6);
                this.field_3092.method_2689();
            } else if (this.field_3093 === AssetWorkerMessage2.COMPLETE) {
                const var7 = this.field_3092.method_171();
                if (this.field_3090[var7]!.method_1769() === AssetJobStatus2.field_1746) {
                    const var8 = this.field_3090[var7]!.method_2150(this.field_3092, this.field_3094! - 2);
                    (
                        this.method_2680 as ((
                            arg0:
                                | {
                                      method_1777: (arg0: {
                                          method_798: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void;
                                      }) => void;
                                      method_1769: () => number;
                                      method_2150: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                                  }
                                | undefined,
                            arg1: number,
                            arg2: typeof var8
                        ) => void) &
                            typeof this.method_2680
                    )(this.field_3090[var7], AssetJobResult.field_2588, var8);
                } else {
                    this.field_3092.method_2692(this.field_3094! - 2);
                    (
                        this.method_2680 as ((
                            arg0:
                                | {
                                      method_1777: (arg0: {
                                          method_798: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void;
                                      }) => void;
                                      method_1769: () => number;
                                      method_2150: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                                  }
                                | undefined,
                            arg1: number
                        ) => void) &
                            typeof this.method_2680
                    )(this.field_3090[var7], AssetJobResult.field_2589);
                }
                this.field_3090[var7] = undefined;
            } else if (this.field_3093 === AssetWorkerMessage2.ERROR) {
                const var9 = this.field_3092.method_171();
                (
                    this.method_2680 as ((
                        arg0:
                            | {
                                  method_1777: (arg0: {
                                      method_798: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void;
                                  }) => void;
                                  method_1769: () => number;
                                  method_2150: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                              }
                            | undefined,
                        arg1: number
                    ) => void) &
                        typeof this.method_2680
                )(this.field_3090[var9], AssetJobResult.field_2589);
                this.field_3090[var9] = undefined;
            } else {
                throw new Error('1716 ' + this.field_3093);
            }

            this.field_3093 = undefined;
            this.field_3094 = undefined;
        }
    }

    // 783 obf: bootstrap.bsw._two
    method_2699(arg0: {
        // 783 obf: bootstrap.data
        data: ArrayBuffer;
    }): void {
        this.field_3092.method_2684(arg0.data);
    }

    // 783 obf: bootstrap.bsw._twq
    method_2700(): void {}
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
