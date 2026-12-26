import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { GameShell } from '../../../framework/baseapp/GameShell';
import { MaterialManager } from '../../../graphics/runetek7/materials/MaterialManager';
import { TextureAtlasManager } from '../../../graphics/runetek7/materials/textures/TextureAtlasManager';
import { TextureAtlasSettings } from '../../../graphics/runetek7/materials/textures/TextureAtlasSettings';
import { TextureManager } from '../../../graphics/runetek7/materials/textures/TextureManager';
import { BillboardManager } from '../../../graphics/runetek7/model/billboards/BillboardManager';
import { ParticleManager } from '../../../graphics/runetek7/particles/ParticleManager';
import { class_127 } from '../../../unidentified/class_127';
import { AssetJobResult } from './AssetJobResult';
import { AssetJobStatus2 } from './AssetJobStatus2';
import { AssetTransferBuffer } from './AssetTransferBuffer';
import { AssetWorkerMessage2 } from './AssetWorkerMessage2';

const ThreadedAssetWorkerBase: new (...args: ConstructorParameters<typeof class_127>) => Omit<class_127, 'service'> = class_127;
// 822 obf: bootstrap.bnp
export class ThreadedAssetWorker extends ThreadedAssetWorkerBase {
    // 822 obf: bootstrap.bnp._uwr
    field_2981!: (
        | {
              method_1987: (arg0: { method_117: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;
              method_1420: () => number;
              method_2050: (arg0: AssetTransferBuffer, arg1: number) => unknown;
          }
        | undefined
    )[];
    // 822 obf: bootstrap.bnp._uwt
    field_2982: Worker;
    // 822 obf: bootstrap.bnp._ujz
    field_2983: AssetTransferBuffer;
    // 822 obf: bootstrap.bnp._uka
    field_2984: number | undefined;
    // 822 obf: bootstrap.bnp._ukc
    field_2985: number | undefined;
    // 822 obf: bootstrap.bnp._uwu
    field_2986: boolean;

    // 822 obf: bootstrap.bnp.<init>
    constructor(arg0: number, arg1: number) {
        let var1: ThreadedAssetWorker;

        super(arg0, arg1);
        (this.field_2981 as
            | (
                  | {
                        method_1987: (arg0: { method_117: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;
                        method_1420: () => number;
                        method_2050: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                    }
                  | undefined
              )[]
            | Record<
                  number,
                  | {
                        method_1987: (arg0: { method_117: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;
                        method_1420: () => number;
                        method_2050: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                    }
                  | undefined
              >) = {};
        this.field_2982 = new Worker(GameShell.method_1013().method_970() + 'g.js?1410195012820');
        this.field_2982.postMessage = BrowserRuntime.method_17(this.field_2982, 'postMessage');
        var1 = this;
        this.field_2982.onmessage = (arg0: {
            // 822 obf: bootstrap.data
            data: ArrayBuffer;
        }): void => {
            var1.method_2485(arg0);
        };

        this.field_2982.onerror = (arg0: unknown): void => {
            (var1.method_2486 as ((arg0_2: typeof arg0) => void) & typeof var1.method_2486)(arg0);
        };
        var1 = this;
        this.field_2983 = new AssetTransferBuffer((arg0: unknown): void => {
            (var1.field_2982.postMessage as ((arg0_2: typeof arg0, arg1: unknown[]) => void) & typeof var1.field_2982.postMessage)(arg0, [
                arg0
            ]);
        });
        this.field_2984 = undefined;
        this.field_2985 = undefined;
        this.field_2986 = false;
    }

    // 822 obf: bootstrap.bnp._jfu
    method_2116(arg0: {
        // 822 obf: bootstrap._drl
        method_2043: () => number;

        // 822 obf: bootstrap._drq
        method_2044: () => number;

        // 822 obf: bootstrap._drz
        method_2048: (arg0: AssetTransferBuffer) => void;

        // 822 obf: bootstrap._dsr
        method_1987: (arg0: { method_117: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;

        // 822 obf: bootstrap._drm
        method_1420: () => number;

        // 822 obf: bootstrap._dsc
        method_2050: (arg0: AssetTransferBuffer, arg1: number) => unknown;
    }): void {
        this.field_2983.method_2467();
        this.field_2983.method_119(arg0.method_2043());
        this.field_2983.method_2469(4);
        const var1 = this.field_2983.method_2468();
        this.field_2983.method_118(arg0.method_2044());
        arg0.method_2048(this.field_2983);
        const var2 = this.field_2983.method_2468() - var1;
        this.field_2983.method_2469(-(var2 + 4));
        this.field_2983.method_120(var2);
        this.field_2983.method_2469(var2);
        this.field_2983.method_2470();
        this.field_2981[arg0.method_2044()] = arg0;
        (this.method_2480 as ((arg0_2: typeof arg0) => void) & typeof this.method_2480)(arg0);
    }

    // 822 obf: bootstrap.bnp._pj
    service(): undefined {
        if (!this.field_2986) {
            this.method_2483();
            if (!this.field_2986) {
                return;
            }
        }
        this.method_2484();
        this.field_2983.service();
        this.field_2983.method_2464();
    }

    // 822 obf: bootstrap.bnp._uwv
    method_2483(): undefined {
        if (!MaterialManager.method_194() || !BillboardManager.method_801() || !ParticleManager.method_918() || !TextureAtlasSettings.method_154()) {
            return;
        }
        this.field_2982.postMessage({
            messageType: AssetWorkerMessage2.field_2030,
            materialSnapshot: MaterialManager.serialize(),
            textureFloatSupported: TextureManager.method_158()
        });
        this.field_2982.postMessage({
            messageType: AssetWorkerMessage2.field_2032,
            billboardSnapshot: BillboardManager.serialize()
        });
        this.field_2982.postMessage({
            messageType: AssetWorkerMessage2.field_2034,
            particleSnapshot: ParticleManager.serialize()
        });
        this.field_2982.postMessage({
            messageType: AssetWorkerMessage2.field_2035,
            textureAtlasSettings: TextureAtlasSettings.serialize()
        });
        this.field_2986 = true;
    }

    // 822 obf: bootstrap.bnp._ukj
    method_2484(): void {
        while (true) {
            if (this.field_2984 === undefined) {
                if (!this.field_2983.method_2466(5)) {
                    break;
                }
                this.field_2984 = this.field_2983.g1();
                this.field_2985 = this.field_2983.g4();
            }
            if (!this.field_2983.method_2466(this.field_2985!)) {
                break;
            }
            if (this.field_2984 === AssetWorkerMessage2.LOG) {
                console.log('%c' + this.field_2983.method_841(), 'color:#bada55');
            } else if (this.field_2984 === AssetWorkerMessage2.field_2031) {
                const var1 = this.field_2983.method_116();
                const var2 = new Uint16Array(this.field_2983.method_116());
                for (let var3 = 0; var3 < var2.length; var3++) {
                    var2[var3] = this.field_2983.method_116();
                }
                const var4 = TextureAtlasManager.method_203(var2);
                (this.field_2981[var1]!.method_1987 as (arg0: typeof var4) => void)(var4);
                this.field_2983.method_2467();
                this.field_2983.method_119(AssetWorkerMessage2.field_2031);
                this.field_2983.method_2469(4);
                const var5 = this.field_2983.method_2468();
                this.field_2983.method_118(var1);
                (var4 as { method_117: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }).method_117(
                    this.field_2983,
                    true,
                    true
                );
                const var6 = this.field_2983.method_2468() - var5;
                this.field_2983.method_2469(-(var6 + 4));
                this.field_2983.method_120(var6);
                this.field_2983.method_2469(var6);
                this.field_2983.method_2470();
            } else if (this.field_2984 === AssetWorkerMessage2.COMPLETE) {
                const var7 = this.field_2983.method_116();
                if (this.field_2981[var7]!.method_1420() === AssetJobStatus2.field_1842) {
                    const var8 = this.field_2981[var7]!.method_2050(this.field_2983, this.field_2985! - 2);
                    (
                        this.method_2481 as ((
                            arg0:
                                | {
                                      method_1987: (arg0: {
                                          method_117: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void;
                                      }) => void;
                                      method_1420: () => number;
                                      method_2050: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                                  }
                                | undefined,
                            arg1: number,
                            arg2: typeof var8
                        ) => void) &
                            typeof this.method_2481
                    )(this.field_2981[var7], AssetJobResult.field_1859, var8);
                } else {
                    this.field_2983.method_2473(this.field_2985! - 2);
                    (
                        this.method_2481 as ((
                            arg0:
                                | {
                                      method_1987: (arg0: {
                                          method_117: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void;
                                      }) => void;
                                      method_1420: () => number;
                                      method_2050: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                                  }
                                | undefined,
                            arg1: number
                        ) => void) &
                            typeof this.method_2481
                    )(this.field_2981[var7], AssetJobResult.field_1860);
                }
                this.field_2981[var7] = undefined;
            } else if (this.field_2984 === AssetWorkerMessage2.ERROR) {
                const var9 = this.field_2983.method_116();
                (
                    this.method_2481 as ((
                        arg0:
                            | {
                                  method_1987: (arg0: {
                                      method_117: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void;
                                  }) => void;
                                  method_1420: () => number;
                                  method_2050: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                              }
                            | undefined,
                        arg1: number
                    ) => void) &
                        typeof this.method_2481
                )(this.field_2981[var9], AssetJobResult.field_1860);
                this.field_2981[var9] = undefined;
            } else {
                throw new Error('1574 ' + this.field_2984);
            }

            this.field_2984 = undefined;
            this.field_2985 = undefined;
        }
    }

    // 822 obf: bootstrap.bnp._uww
    method_2485(arg0: {
        // 822 obf: bootstrap.data
        data: ArrayBuffer;
    }): void {
        this.field_2983.method_2465(arg0.data);
    }

    // 822 obf: bootstrap.bnp._uwx
    method_2486(): void {}
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
