import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { GameShell } from '../../../framework/baseapp/GameShell';
import { MaterialManager } from '../../../graphics/runetek7/materials/MaterialManager';
import { TextureAtlasManager } from '../../../graphics/runetek7/materials/textures/TextureAtlasManager';
import { TextureAtlasSettings } from '../../../graphics/runetek7/materials/textures/TextureAtlasSettings';
import { TextureManager } from '../../../graphics/runetek7/materials/textures/TextureManager';
import { BillboardManager } from '../../../graphics/runetek7/model/billboards/BillboardManager';
import { ParticleManager } from '../../../graphics/runetek7/particles/ParticleManager';
import { class_184 } from '../../../unidentified/class_184';
import { AssetJobResult } from './AssetJobResult';
import { AssetJobStatus2 } from './AssetJobStatus2';
import { AssetTransferBuffer } from './AssetTransferBuffer';
import { AssetWorkerMessage2 } from './AssetWorkerMessage2';

const ThreadedAssetWorkerBase: new (...args: ConstructorParameters<typeof class_184>) => Omit<class_184, 'method_138'> = class_184;
// 789 obf: bootstrap.bak
export class ThreadedAssetWorker extends ThreadedAssetWorkerBase {
    // 789 obf: bootstrap.bak._uhd
    field_4216!: (
        | {
              method_2685: (arg0: { method_209: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;
              method_2213: () => number;
              method_2680: (arg0: AssetTransferBuffer, arg1: number) => unknown;
          }
        | undefined
    )[];
    // 789 obf: bootstrap.bak._uhf
    field_4217: Worker;
    // 789 obf: bootstrap.bak._tvj
    field_4218: AssetTransferBuffer;
    // 789 obf: bootstrap.bak._tvl
    field_4219: number | undefined;
    // 789 obf: bootstrap.bak._tvm
    field_4220: number | undefined;
    // 789 obf: bootstrap.bak._uhg
    field_4221: boolean;

    // 789 obf: bootstrap.bak.<init>
    constructor(arg0: number, arg1: number) {
        let var1: ThreadedAssetWorker;

        super(arg0, arg1);
        (this.field_4216 as
            | (
                  | {
                        method_2685: (arg0: { method_209: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;
                        method_2213: () => number;
                        method_2680: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                    }
                  | undefined
              )[]
            | Record<
                  number,
                  | {
                        method_2685: (arg0: { method_209: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;
                        method_2213: () => number;
                        method_2680: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                    }
                  | undefined
              >) = {};
        this.field_4217 = new Worker(GameShell.method_962().method_836() + 'f.js');
        this.field_4217.postMessage = BrowserRuntime.method_37(this.field_4217, 'postMessage');
        var1 = this;
        this.field_4217.onmessage = (arg0: {
            // 789 obf: bootstrap.data
            data: ArrayBuffer;
        }): void => {
            var1.method_3968(arg0);
        };

        this.field_4217.onerror = (arg0: unknown): void => {
            (var1.method_3969 as ((arg0_2: typeof arg0) => void) & typeof var1.method_3969)(arg0);
        };
        var1 = this;
        this.field_4218 = new AssetTransferBuffer((arg0: unknown): void => {
            (var1.field_4217.postMessage as ((arg0_2: typeof arg0, arg1: unknown[]) => void) & typeof var1.field_4217.postMessage)(arg0, [
                arg0
            ]);
        });
        this.field_4219 = undefined;
        this.field_4220 = undefined;
        this.field_4221 = false;
    }

    // 789 obf: bootstrap.bak._jao
    method_2743(arg0: {
        // 789 obf: bootstrap._dpv
        method_2671: () => number;

        // 789 obf: bootstrap._dqa
        method_2672: () => number;

        // 789 obf: bootstrap._dqk
        method_2678: (arg0: AssetTransferBuffer) => void;

        // 789 obf: bootstrap._dra
        method_2685: (arg0: { method_209: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;

        // 789 obf: bootstrap._dpx
        method_2213: () => number;

        // 789 obf: bootstrap._dqn
        method_2680: (arg0: AssetTransferBuffer, arg1: number) => unknown;
    }): void {
        this.field_4218.method_3768();
        this.field_4218.method_187(arg0.method_2671());
        this.field_4218.method_3770(4);
        const var1 = this.field_4218.method_3769();
        this.field_4218.method_186(arg0.method_2672());
        arg0.method_2678(this.field_4218);
        const var2 = this.field_4218.method_3769() - var1;
        this.field_4218.method_3770(-(var2 + 4));
        this.field_4218.method_196(var2);
        this.field_4218.method_3770(var2);
        this.field_4218.method_3771();
        this.field_4216[arg0.method_2672()] = arg0;
        (this.method_3838 as ((arg0_2: typeof arg0) => void) & typeof this.method_3838)(arg0);
    }

    // 789 obf: bootstrap.bak._ph
    method_138(): undefined {
        if (!this.field_4221) {
            this.method_3966();
            if (!this.field_4221) {
                return;
            }
        }
        this.method_3967();
        this.field_4218.method_138();
        this.field_4218.method_3765();
    }

    // 789 obf: bootstrap.bak._uhi
    method_3966(): undefined {
        if (!MaterialManager.method_140() || !BillboardManager.method_935() || !ParticleManager.method_965() || !TextureAtlasSettings.method_144()) {
            return;
        }
        this.field_4217.postMessage({
            messageType: AssetWorkerMessage2.field_3082,
            materialSnapshot: MaterialManager.serialize(),
            textureFloatSupported: TextureManager.method_171()
        });
        this.field_4217.postMessage({
            messageType: AssetWorkerMessage2.field_3084,
            billboardSnapshot: BillboardManager.serialize()
        });
        this.field_4217.postMessage({
            messageType: AssetWorkerMessage2.field_3086,
            particleSnapshot: ParticleManager.serialize()
        });
        this.field_4217.postMessage({
            messageType: AssetWorkerMessage2.field_3087,
            textureAtlasSettings: TextureAtlasSettings.serialize()
        });
        this.field_4221 = true;
    }

    // 789 obf: bootstrap.bak._tvu
    method_3967(): void {
        while (true) {
            if (this.field_4219 === undefined) {
                if (!this.field_4218.method_3767(5)) {
                    break;
                }
                this.field_4219 = this.field_4218.g1();
                this.field_4220 = this.field_4218.g4();
            }
            if (!this.field_4218.method_3767(this.field_4220!)) {
                break;
            }
            if (this.field_4219 === AssetWorkerMessage2.LOG) {
                console.log('%c' + this.field_4218.method_305(), 'color:#bada55');
            } else if (this.field_4219 === AssetWorkerMessage2.field_3083) {
                const var1 = this.field_4218.method_46();
                const var2 = new Uint16Array(this.field_4218.method_46());
                for (let var3 = 0; var3 < var2.length; var3++) {
                    var2[var3] = this.field_4218.method_46();
                }
                const var4 = TextureAtlasManager.method_550(var2);
                (this.field_4216[var1]!.method_2685 as (arg0: typeof var4) => void)(var4);
                this.field_4218.method_3768();
                this.field_4218.method_187(AssetWorkerMessage2.field_3083);
                this.field_4218.method_3770(4);
                const var5 = this.field_4218.method_3769();
                this.field_4218.method_186(var1);
                (var4 as { method_209: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }).method_209(
                    this.field_4218,
                    true,
                    true
                );
                const var6 = this.field_4218.method_3769() - var5;
                this.field_4218.method_3770(-(var6 + 4));
                this.field_4218.method_196(var6);
                this.field_4218.method_3770(var6);
                this.field_4218.method_3771();
            } else if (this.field_4219 === AssetWorkerMessage2.COMPLETE) {
                const var7 = this.field_4218.method_46();
                if (this.field_4216[var7]!.method_2213() === AssetJobStatus2.field_3103) {
                    const var8 = this.field_4216[var7]!.method_2680(this.field_4218, this.field_4220! - 2);
                    (
                        this.method_3839 as ((
                            arg0:
                                | {
                                      method_2685: (arg0: {
                                          method_209: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void;
                                      }) => void;
                                      method_2213: () => number;
                                      method_2680: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                                  }
                                | undefined,
                            arg1: number,
                            arg2: typeof var8
                        ) => void) &
                            typeof this.method_3839
                    )(this.field_4216[var7], AssetJobResult.field_3098, var8);
                } else {
                    this.field_4218.method_3774(this.field_4220! - 2);
                    (
                        this.method_3839 as ((
                            arg0:
                                | {
                                      method_2685: (arg0: {
                                          method_209: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void;
                                      }) => void;
                                      method_2213: () => number;
                                      method_2680: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                                  }
                                | undefined,
                            arg1: number
                        ) => void) &
                            typeof this.method_3839
                    )(this.field_4216[var7], AssetJobResult.field_3099);
                }
                this.field_4216[var7] = undefined;
            } else if (this.field_4219 === AssetWorkerMessage2.ERROR) {
                const var9 = this.field_4218.method_46();
                (
                    this.method_3839 as ((
                        arg0:
                            | {
                                  method_2685: (arg0: {
                                      method_209: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void;
                                  }) => void;
                                  method_2213: () => number;
                                  method_2680: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                              }
                            | undefined,
                        arg1: number
                    ) => void) &
                        typeof this.method_3839
                )(this.field_4216[var9], AssetJobResult.field_3099);
                this.field_4216[var9] = undefined;
            } else {
                throw new Error('1257 ' + this.field_4219);
            }

            this.field_4219 = undefined;
            this.field_4220 = undefined;
        }
    }

    // 789 obf: bootstrap.bak._uhj
    method_3968(arg0: {
        // 789 obf: bootstrap.data
        data: ArrayBuffer;
    }): void {
        this.field_4218.method_3766(arg0.data);
    }

    // 789 obf: bootstrap.bak._uhl
    method_3969(): void {}
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
