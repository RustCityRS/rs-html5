import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { GameShell } from '../../../framework/baseapp/GameShell';
import { MaterialManager } from '../../../graphics/runetek7/materials/MaterialManager';
import { TextureAtlasManager } from '../../../graphics/runetek7/materials/textures/TextureAtlasManager';
import { TextureAtlasSettings } from '../../../graphics/runetek7/materials/textures/TextureAtlasSettings';
import { TextureManager } from '../../../graphics/runetek7/materials/textures/TextureManager';
import { BillboardManager } from '../../../graphics/runetek7/model/billboards/BillboardManager';
import { ParticleManager } from '../../../graphics/runetek7/particles/ParticleManager';
import { class_112 } from '../../../unidentified/class_112';
import { AssetJobResult } from './AssetJobResult';
import { AssetJobStatus2 } from './AssetJobStatus2';
import { AssetTransferBuffer } from './AssetTransferBuffer';
import { AssetWorkerMessage2 } from './AssetWorkerMessage2';

const ThreadedAssetWorkerBase: new (...args: ConstructorParameters<typeof class_112>) => Omit<class_112, 'service'> = class_112;
// 831 obf: bootstrap.btb
export class ThreadedAssetWorker extends ThreadedAssetWorkerBase {
    // 831 obf: bootstrap.btb._vha
    field_3166!: (
        | {
              method_1971: (arg0: { method_780: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;
              method_1202: () => number;
              method_2699: (arg0: AssetTransferBuffer, arg1: number) => unknown;
          }
        | undefined
    )[];
    // 831 obf: bootstrap.btb._vhc
    field_3167: Worker;
    // 831 obf: bootstrap.btb._uuj
    field_3168: AssetTransferBuffer;
    // 831 obf: bootstrap.btb._uul
    field_3169: number | undefined;
    // 831 obf: bootstrap.btb._uum
    field_3170: number | undefined;
    // 831 obf: bootstrap.btb._vhe
    field_3171: boolean;

    // 831 obf: bootstrap.btb.<init>
    constructor(arg0: number, arg1: number) {
        let var1: ThreadedAssetWorker;

        super(arg0, arg1);
        (this.field_3166 as
            | (
                  | {
                        method_1971: (arg0: { method_780: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;
                        method_1202: () => number;
                        method_2699: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                    }
                  | undefined
              )[]
            | Record<
                  number,
                  | {
                        method_1971: (arg0: { method_780: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;
                        method_1202: () => number;
                        method_2699: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                    }
                  | undefined
              >) = {};
        this.field_3167 = new Worker(GameShell.method_138().method_72() + 'f.js?1417682697657');
        this.field_3167.postMessage = BrowserRuntime.method_37(this.field_3167, 'postMessage');
        var1 = this;
        this.field_3167.onmessage = (arg0: {
            // 831 obf: bootstrap.data
            data: ArrayBuffer;
        }): void => {
            var1.method_2703(arg0);
        };

        this.field_3167.onerror = (arg0: unknown): void => {
            (var1.method_2704 as ((arg0_2: typeof arg0) => void) & typeof var1.method_2704)(arg0);
        };
        var1 = this;
        this.field_3168 = new AssetTransferBuffer((arg0: unknown): void => {
            (var1.field_3167.postMessage as ((arg0_2: typeof arg0, arg1: unknown[]) => void) & typeof var1.field_3167.postMessage)(arg0, [
                arg0
            ]);
        });
        this.field_3169 = undefined;
        this.field_3170 = undefined;
        this.field_3171 = false;
    }

    // 831 obf: bootstrap.btb._jlv
    method_2700(arg0: {
        // 831 obf: bootstrap._drn
        method_2696: () => number;

        // 831 obf: bootstrap._drs
        method_2697: () => number;

        // 831 obf: bootstrap._dsb
        method_2698: (arg0: AssetTransferBuffer) => void;

        // 831 obf: bootstrap._dsq
        method_1971: (arg0: { method_780: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;

        // 831 obf: bootstrap._drp
        method_1202: () => number;

        // 831 obf: bootstrap._dse
        method_2699: (arg0: AssetTransferBuffer, arg1: number) => unknown;
    }): void {
        this.field_3168.method_2685();
        this.field_3168.method_210(arg0.method_2696());
        this.field_3168.method_2687(4);
        const var1 = this.field_3168.method_2686();
        this.field_3168.method_212(arg0.method_2697());
        arg0.method_2698(this.field_3168);
        const var2 = this.field_3168.method_2686() - var1;
        this.field_3168.method_2687(-(var2 + 4));
        this.field_3168.method_214(var2);
        this.field_3168.method_2687(var2);
        this.field_3168.method_2688();
        this.field_3166[arg0.method_2697()] = arg0;
        (this.method_2680 as ((arg0_2: typeof arg0) => void) & typeof this.method_2680)(arg0);
    }

    // 831 obf: bootstrap.btb._pz
    service(): undefined {
        if (!this.field_3171) {
            this.method_2701();
            if (!this.field_3171) {
                return;
            }
        }
        this.method_2702();
        this.field_3168.service();
        this.field_3168.method_2381();
    }

    // 831 obf: bootstrap.btb._vhf
    method_2701(): undefined {
        if (!MaterialManager.method_755() || !BillboardManager.method_674() || !ParticleManager.method_981() || !TextureAtlasSettings.method_333()) {
            return;
        }
        this.field_3167.postMessage({
            messageType: AssetWorkerMessage2.field_2428,
            materialSnapshot: MaterialManager.serialize(),
            textureFloatSupported: TextureManager.method_435()
        });
        this.field_3167.postMessage({
            messageType: AssetWorkerMessage2.field_2430,
            billboardSnapshot: BillboardManager.serialize()
        });
        this.field_3167.postMessage({
            messageType: AssetWorkerMessage2.field_2432,
            particleSnapshot: ParticleManager.serialize()
        });
        this.field_3167.postMessage({
            messageType: AssetWorkerMessage2.field_2433,
            textureAtlasSettings: TextureAtlasSettings.serialize()
        });
        this.field_3171 = true;
    }

    // 831 obf: bootstrap.btb._uuv
    method_2702(): void {
        while (true) {
            if (this.field_3169 === undefined) {
                if (!this.field_3168.method_2684(5)) {
                    break;
                }
                this.field_3169 = this.field_3168.g1();
                this.field_3170 = this.field_3168.g4();
            }
            if (!this.field_3168.method_2684(this.field_3170!)) {
                break;
            }
            if (this.field_3169 === AssetWorkerMessage2.LOG) {
                console.log('%c' + this.field_3168.method_241(), 'color:#bada55');
            } else if (this.field_3169 === AssetWorkerMessage2.field_2429) {
                const var1 = this.field_3168.method_226();
                const var2 = new Uint16Array(this.field_3168.method_226());
                for (let var3 = 0; var3 < var2.length; var3++) {
                    var2[var3] = this.field_3168.method_226();
                }
                const var4 = TextureAtlasManager.method_821(var2);
                (this.field_3166[var1]!.method_1971 as (arg0: typeof var4) => void)(var4);
                this.field_3168.method_2685();
                this.field_3168.method_210(AssetWorkerMessage2.field_2429);
                this.field_3168.method_2687(4);
                const var5 = this.field_3168.method_2686();
                this.field_3168.method_212(var1);
                (var4 as { method_780: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }).method_780(
                    this.field_3168,
                    true,
                    true
                );
                const var6 = this.field_3168.method_2686() - var5;
                this.field_3168.method_2687(-(var6 + 4));
                this.field_3168.method_214(var6);
                this.field_3168.method_2687(var6);
                this.field_3168.method_2688();
            } else if (this.field_3169 === AssetWorkerMessage2.COMPLETE) {
                const var7 = this.field_3168.method_226();
                if (this.field_3166[var7]!.method_1202() === AssetJobStatus2.field_2443) {
                    const var8 = this.field_3166[var7]!.method_2699(this.field_3168, this.field_3170! - 2);
                    (
                        this.method_2681 as ((
                            arg0:
                                | {
                                      method_1971: (arg0: {
                                          method_780: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void;
                                      }) => void;
                                      method_1202: () => number;
                                      method_2699: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                                  }
                                | undefined,
                            arg1: number,
                            arg2: typeof var8
                        ) => void) &
                            typeof this.method_2681
                    )(this.field_3166[var7], AssetJobResult.field_3150, var8);
                } else {
                    this.field_3168.method_2691(this.field_3170! - 2);
                    (
                        this.method_2681 as ((
                            arg0:
                                | {
                                      method_1971: (arg0: {
                                          method_780: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void;
                                      }) => void;
                                      method_1202: () => number;
                                      method_2699: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                                  }
                                | undefined,
                            arg1: number
                        ) => void) &
                            typeof this.method_2681
                    )(this.field_3166[var7], AssetJobResult.field_3151);
                }
                this.field_3166[var7] = undefined;
            } else if (this.field_3169 === AssetWorkerMessage2.ERROR) {
                const var9 = this.field_3168.method_226();
                (
                    this.method_2681 as ((
                        arg0:
                            | {
                                  method_1971: (arg0: {
                                      method_780: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void;
                                  }) => void;
                                  method_1202: () => number;
                                  method_2699: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                              }
                            | undefined,
                        arg1: number
                    ) => void) &
                        typeof this.method_2681
                )(this.field_3166[var9], AssetJobResult.field_3151);
                this.field_3166[var9] = undefined;
            } else {
                throw new Error('836 ' + this.field_3169);
            }

            this.field_3169 = undefined;
            this.field_3170 = undefined;
        }
    }

    // 831 obf: bootstrap.btb._vhh
    method_2703(arg0: {
        // 831 obf: bootstrap.data
        data: ArrayBuffer;
    }): void {
        this.field_3168.method_2683(arg0.data);
    }

    // 831 obf: bootstrap.btb._vhi
    method_2704(): void {}
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
