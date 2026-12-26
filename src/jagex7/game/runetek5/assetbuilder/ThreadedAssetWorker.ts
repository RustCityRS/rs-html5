import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { GameShell } from '../../../framework/baseapp/GameShell';
import { MaterialManager } from '../../../graphics/runetek7/materials/MaterialManager';
import { TextureAtlasManager } from '../../../graphics/runetek7/materials/textures/TextureAtlasManager';
import { TextureAtlasSettings } from '../../../graphics/runetek7/materials/textures/TextureAtlasSettings';
import { TextureManager } from '../../../graphics/runetek7/materials/textures/TextureManager';
import { BillboardManager } from '../../../graphics/runetek7/model/billboards/BillboardManager';
import { ParticleManager } from '../../../graphics/runetek7/particles/ParticleManager';
import { class_164 } from '../../../unidentified/class_164';
import { AssetJobResult } from './AssetJobResult';
import { AssetJobStatus2 } from './AssetJobStatus2';
import { AssetTransferBuffer } from './AssetTransferBuffer';
import { AssetWorkerMessage2 } from './AssetWorkerMessage2';

const ThreadedAssetWorkerBase: new (...args: ConstructorParameters<typeof class_164>) => Omit<class_164, 'method_452'> = class_164;
// 780 obf: bootstrap.zs
export class ThreadedAssetWorker extends ThreadedAssetWorkerBase {
    // 780 obf: bootstrap.zs._tvb
    field_3267!: (
        | {
              method_1781: (arg0: { method_764: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;
              method_1771: () => number;
              method_1868: (arg0: AssetTransferBuffer, arg1: number) => unknown;
          }
        | undefined
    )[];
    // 780 obf: bootstrap.zs._tvc
    field_3268: Worker;
    // 780 obf: bootstrap.zs._tjc
    field_3269: AssetTransferBuffer;
    // 780 obf: bootstrap.zs._tjd
    field_3270: number | undefined;
    // 780 obf: bootstrap.zs._tjf
    field_3271: number | undefined;
    // 780 obf: bootstrap.zs._tvd
    field_3272: boolean;

    // 780 obf: bootstrap.zs.<init>
    constructor(arg0: number, arg1: number) {
        let var1: ThreadedAssetWorker;

        super(arg0, arg1);
        (this.field_3267 as
            | (
                  | {
                        method_1781: (arg0: { method_764: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;
                        method_1771: () => number;
                        method_1868: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                    }
                  | undefined
              )[]
            | Record<
                  number,
                  | {
                        method_1781: (arg0: { method_764: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;
                        method_1771: () => number;
                        method_1868: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                    }
                  | undefined
              >) = {};
        this.field_3268 = new Worker(GameShell.method_470().method_408() + 'g.js');
        this.field_3268.postMessage = BrowserRuntime.method_17(this.field_3268, 'postMessage');
        var1 = this;
        this.field_3268.onmessage = (arg0: {
            // 780 obf: bootstrap.data
            data: ArrayBuffer;
        }): void => {
            var1.method_2911(arg0);
        };

        this.field_3268.onerror = (arg0: unknown): void => {
            (var1.method_2912 as ((arg0_2: typeof arg0) => void) & typeof var1.method_2912)(arg0);
        };
        var1 = this;
        this.field_3269 = new AssetTransferBuffer((arg0: unknown): void => {
            (var1.field_3268.postMessage as ((arg0_2: typeof arg0, arg1: unknown[]) => void) & typeof var1.field_3268.postMessage)(arg0, [
                arg0
            ]);
        });
        this.field_3270 = undefined;
        this.field_3271 = undefined;
        this.field_3272 = false;
    }

    // 780 obf: bootstrap.zs._iys
    method_1979(arg0: {
        // 780 obf: bootstrap._dpo
        method_1861: () => number;

        // 780 obf: bootstrap._dps
        method_1862: () => number;

        // 780 obf: bootstrap._dqb
        method_1866: (arg0: AssetTransferBuffer) => void;

        // 780 obf: bootstrap._dqr
        method_1781: (arg0: { method_764: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;

        // 780 obf: bootstrap._dpp
        method_1771: () => number;

        // 780 obf: bootstrap._dqf
        method_1868: (arg0: AssetTransferBuffer, arg1: number) => unknown;
    }): void {
        this.field_3269.method_2895();
        this.field_3269.method_286(arg0.method_1861());
        this.field_3269.method_2897(4);
        const var1 = this.field_3269.method_2896();
        this.field_3269.method_288(arg0.method_1862());
        arg0.method_1866(this.field_3269);
        const var2 = this.field_3269.method_2896() - var1;
        this.field_3269.method_2897(-(var2 + 4));
        this.field_3269.method_290(var2);
        this.field_3269.method_2897(var2);
        this.field_3269.method_2898();
        this.field_3267[arg0.method_1862()] = arg0;
        (this.method_2907 as ((arg0_2: typeof arg0) => void) & typeof this.method_2907)(arg0);
    }

    // 780 obf: bootstrap.zs._oy
    method_452(): undefined {
        if (!this.field_3272) {
            this.method_2909();
            if (!this.field_3272) {
                return;
            }
        }
        this.method_2910();
        this.field_3269.method_452();
        this.field_3269.method_2891();
    }

    // 780 obf: bootstrap.zs._tvf
    method_2909(): undefined {
        if (!MaterialManager.method_831() || !BillboardManager.method_898() || !ParticleManager.method_851() || !TextureAtlasSettings.method_744()) {
            return;
        }
        this.field_3268.postMessage({
            messageType: AssetWorkerMessage2.field_2189,
            materialSnapshot: MaterialManager.serialize(),
            textureFloatSupported: TextureManager.method_608()
        });
        this.field_3268.postMessage({
            messageType: AssetWorkerMessage2.field_2191,
            billboardSnapshot: BillboardManager.serialize()
        });
        this.field_3268.postMessage({
            messageType: AssetWorkerMessage2.field_2193,
            particleSnapshot: ParticleManager.serialize()
        });
        this.field_3268.postMessage({
            messageType: AssetWorkerMessage2.field_2194,
            textureAtlasSettings: TextureAtlasSettings.serialize()
        });
        this.field_3272 = true;
    }

    // 780 obf: bootstrap.zs._tjo
    method_2910(): void {
        while (true) {
            if (this.field_3270 === undefined) {
                if (!this.field_3269.method_2894(5)) {
                    break;
                }
                this.field_3270 = this.field_3269.g1();
                this.field_3271 = this.field_3269.g4();
            }
            if (!this.field_3269.method_2894(this.field_3271!)) {
                break;
            }
            if (this.field_3270 === AssetWorkerMessage2.LOG) {
                console.log('%c' + this.field_3269.method_315(), 'color:#bada55');
            } else if (this.field_3270 === AssetWorkerMessage2.field_2190) {
                const var1 = this.field_3269.method_69();
                const var2 = new Uint16Array(this.field_3269.method_69());
                for (let var3 = 0; var3 < var2.length; var3++) {
                    var2[var3] = this.field_3269.method_69();
                }
                const var4 = TextureAtlasManager.method_966(var2);
                (this.field_3267[var1]!.method_1781 as (arg0: typeof var4) => void)(var4);
                this.field_3269.method_2895();
                this.field_3269.method_286(AssetWorkerMessage2.field_2190);
                this.field_3269.method_2897(4);
                const var5 = this.field_3269.method_2896();
                this.field_3269.method_288(var1);
                (var4 as { method_764: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }).method_764(
                    this.field_3269,
                    true,
                    true
                );
                const var6 = this.field_3269.method_2896() - var5;
                this.field_3269.method_2897(-(var6 + 4));
                this.field_3269.method_290(var6);
                this.field_3269.method_2897(var6);
                this.field_3269.method_2898();
            } else if (this.field_3270 === AssetWorkerMessage2.COMPLETE) {
                const var7 = this.field_3269.method_69();
                if (this.field_3267[var7]!.method_1771() === AssetJobStatus2.field_2183) {
                    const var8 = this.field_3267[var7]!.method_1868(this.field_3269, this.field_3271! - 2);
                    (
                        this.method_2908 as ((
                            arg0:
                                | {
                                      method_1781: (arg0: {
                                          method_764: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void;
                                      }) => void;
                                      method_1771: () => number;
                                      method_1868: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                                  }
                                | undefined,
                            arg1: number,
                            arg2: typeof var8
                        ) => void) &
                            typeof this.method_2908
                    )(this.field_3267[var7], AssetJobResult.field_2530, var8);
                } else {
                    this.field_3269.method_2901(this.field_3271! - 2);
                    (
                        this.method_2908 as ((
                            arg0:
                                | {
                                      method_1781: (arg0: {
                                          method_764: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void;
                                      }) => void;
                                      method_1771: () => number;
                                      method_1868: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                                  }
                                | undefined,
                            arg1: number
                        ) => void) &
                            typeof this.method_2908
                    )(this.field_3267[var7], AssetJobResult.field_2531);
                }
                this.field_3267[var7] = undefined;
            } else if (this.field_3270 === AssetWorkerMessage2.ERROR) {
                const var9 = this.field_3269.method_69();
                (
                    this.method_2908 as ((
                        arg0:
                            | {
                                  method_1781: (arg0: {
                                      method_764: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void;
                                  }) => void;
                                  method_1771: () => number;
                                  method_1868: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                              }
                            | undefined,
                        arg1: number
                    ) => void) &
                        typeof this.method_2908
                )(this.field_3267[var9], AssetJobResult.field_2531);
                this.field_3267[var9] = undefined;
            } else {
                throw new Error('1431 ' + this.field_3270);
            }

            this.field_3270 = undefined;
            this.field_3271 = undefined;
        }
    }

    // 780 obf: bootstrap.zs._tvh
    method_2911(arg0: {
        // 780 obf: bootstrap.data
        data: ArrayBuffer;
    }): void {
        this.field_3269.method_2893(arg0.data);
    }

    // 780 obf: bootstrap.zs._tvi
    method_2912(): void {}
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
