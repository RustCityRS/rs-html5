import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { GameShell } from '../../../framework/baseapp/GameShell';
import { MaterialManager } from '../../../graphics/runetek7/materials/MaterialManager';
import { TextureAtlasManager } from '../../../graphics/runetek7/materials/textures/TextureAtlasManager';
import { TextureAtlasSettings } from '../../../graphics/runetek7/materials/textures/TextureAtlasSettings';
import { TextureManager } from '../../../graphics/runetek7/materials/textures/TextureManager';
import { BillboardManager } from '../../../graphics/runetek7/model/billboards/BillboardManager';
import { ParticleManager } from '../../../graphics/runetek7/particles/ParticleManager';
import { class_18 } from '../../../unidentified/class_18';
import { AssetJobResult } from './AssetJobResult';
import { AssetJobStatus2 } from './AssetJobStatus2';
import { AssetTransferBuffer } from './AssetTransferBuffer';
import { AssetWorkerMessage2 } from './AssetWorkerMessage2';

const ThreadedAssetWorkerBase: new (...args: ConstructorParameters<typeof class_18>) => Omit<class_18, 'service'> = class_18;
// 855 obf: bootstrap.bqx
export class ThreadedAssetWorker extends ThreadedAssetWorkerBase {
    // 855 obf: bootstrap.bqx._vjf
    field_3062!: (
        | {
              method_1794: (arg0: { method_201: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;
              method_1507: () => number;
              method_1961: (arg0: AssetTransferBuffer, arg1: number) => unknown;
          }
        | undefined
    )[];
    // 855 obf: bootstrap.bqx._vjh
    field_3063: Worker;
    // 855 obf: bootstrap.bqx._uwy
    field_3064: AssetTransferBuffer;
    // 855 obf: bootstrap.bqx._uxa
    field_3065: number | undefined;
    // 855 obf: bootstrap.bqx._uxc
    field_3066: number | undefined;
    // 855 obf: bootstrap.bqx._vjj
    field_3067: boolean;

    // 855 obf: bootstrap.bqx.<init>
    constructor(arg0: number, arg1: number) {
        let var1: ThreadedAssetWorker;

        super(arg0, arg1);
        (this.field_3062 as
            | (
                  | {
                        method_1794: (arg0: { method_201: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;
                        method_1507: () => number;
                        method_1961: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                    }
                  | undefined
              )[]
            | Record<
                  number,
                  | {
                        method_1794: (arg0: { method_201: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;
                        method_1507: () => number;
                        method_1961: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                    }
                  | undefined
              >) = {};
        this.field_3063 = new Worker(GameShell.method_307().method_258() + 'h.js?1441641582545');
        this.field_3063.postMessage = BrowserRuntime.method_17(this.field_3063, 'postMessage');
        var1 = this;
        this.field_3063.onmessage = (arg0: {
            // 855 obf: bootstrap.data
            data: ArrayBuffer;
        }): void => {
            var1.method_2823(arg0);
        };

        this.field_3063.onerror = (arg0: unknown): void => {
            (var1.method_2824 as ((arg0_2: typeof arg0) => void) & typeof var1.method_2824)(arg0);
        };
        var1 = this;
        this.field_3064 = new AssetTransferBuffer((arg0: unknown): void => {
            (var1.field_3063.postMessage as ((arg0_2: typeof arg0, arg1: unknown[]) => void) & typeof var1.field_3063.postMessage)(arg0, [
                arg0
            ]);
        });
        this.field_3065 = undefined;
        this.field_3066 = undefined;
        this.field_3067 = false;
    }

    // 855 obf: bootstrap.bqx._jjm
    method_2001(arg0: {
        // 855 obf: bootstrap._dop
        method_1955: () => number;

        // 855 obf: bootstrap._dou
        method_1956: () => number;

        // 855 obf: bootstrap._dpd
        method_1954: (arg0: AssetTransferBuffer) => void;

        // 855 obf: bootstrap._dpu
        method_1794: (arg0: { method_201: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;

        // 855 obf: bootstrap._dor
        method_1507: () => number;

        // 855 obf: bootstrap._dph
        method_1961: (arg0: AssetTransferBuffer, arg1: number) => unknown;
    }): void {
        this.field_3064.method_2810();
        this.field_3064.method_179(arg0.method_1955());
        this.field_3064.method_2812(4);
        const var1 = this.field_3064.method_2811();
        this.field_3064.method_178(arg0.method_1956());
        arg0.method_1954(this.field_3064);
        const var2 = this.field_3064.method_2811() - var1;
        this.field_3064.method_2812(-(var2 + 4));
        this.field_3064.method_188(var2);
        this.field_3064.method_2812(var2);
        this.field_3064.method_2813();
        this.field_3062[arg0.method_1956()] = arg0;
        (this.method_2805 as ((arg0_2: typeof arg0) => void) & typeof this.method_2805)(arg0);
    }

    // 855 obf: bootstrap.bqx._pn
    service(): undefined {
        if (!this.field_3067) {
            this.method_2821();
            if (!this.field_3067) {
                return;
            }
        }
        this.method_2822();
        this.field_3064.service();
        this.field_3064.method_2807();
    }

    // 855 obf: bootstrap.bqx._vjk
    method_2821(): undefined {
        if (!MaterialManager.method_176() || !BillboardManager.method_756() || !ParticleManager.method_888() || !TextureAtlasSettings.method_78()) {
            return;
        }
        this.field_3063.postMessage({
            messageType: AssetWorkerMessage2.field_2082,
            materialSnapshot: MaterialManager.serialize(),
            textureFloatSupported: TextureManager.method_94()
        });
        this.field_3063.postMessage({
            messageType: AssetWorkerMessage2.field_2084,
            billboardSnapshot: BillboardManager.serialize()
        });
        this.field_3063.postMessage({
            messageType: AssetWorkerMessage2.field_2086,
            particleSnapshot: ParticleManager.serialize()
        });
        this.field_3063.postMessage({
            messageType: AssetWorkerMessage2.field_2087,
            textureAtlasSettings: TextureAtlasSettings.serialize()
        });
        this.field_3067 = true;
    }

    // 855 obf: bootstrap.bqx._uxj
    method_2822(): void {
        while (true) {
            if (this.field_3065 === undefined) {
                if (!this.field_3064.method_2809(5)) {
                    break;
                }
                this.field_3065 = this.field_3064.g1();
                this.field_3066 = this.field_3064.g4();
            }
            if (!this.field_3064.method_2809(this.field_3066!)) {
                break;
            }
            if (this.field_3065 === AssetWorkerMessage2.LOG) {
                console.log('%c' + this.field_3064.method_661(), 'color:#bada55');
            } else if (this.field_3065 === AssetWorkerMessage2.field_2083) {
                const var1 = this.field_3064.method_142();
                const var2 = new Uint16Array(this.field_3064.method_142());
                for (let var3 = 0; var3 < var2.length; var3++) {
                    var2[var3] = this.field_3064.method_142();
                }
                const var4 = TextureAtlasManager.method_765(var2);
                (this.field_3062[var1]!.method_1794 as (arg0: typeof var4) => void)(var4);
                this.field_3064.method_2810();
                this.field_3064.method_179(AssetWorkerMessage2.field_2083);
                this.field_3064.method_2812(4);
                const var5 = this.field_3064.method_2811();
                this.field_3064.method_178(var1);
                (var4 as { method_201: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }).method_201(
                    this.field_3064,
                    true,
                    true
                );
                const var6 = this.field_3064.method_2811() - var5;
                this.field_3064.method_2812(-(var6 + 4));
                this.field_3064.method_188(var6);
                this.field_3064.method_2812(var6);
                this.field_3064.method_2813();
            } else if (this.field_3065 === AssetWorkerMessage2.COMPLETE) {
                const var7 = this.field_3064.method_142();
                if (this.field_3062[var7]!.method_1507() === AssetJobStatus2.field_2073) {
                    const var8 = this.field_3062[var7]!.method_1961(this.field_3064, this.field_3066! - 2);
                    (
                        this.method_2806 as ((
                            arg0:
                                | {
                                      method_1794: (arg0: {
                                          method_201: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void;
                                      }) => void;
                                      method_1507: () => number;
                                      method_1961: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                                  }
                                | undefined,
                            arg1: number,
                            arg2: typeof var8
                        ) => void) &
                            typeof this.method_2806
                    )(this.field_3062[var7], AssetJobResult.field_2159, var8);
                } else {
                    this.field_3064.method_2816(this.field_3066! - 2);
                    (
                        this.method_2806 as ((
                            arg0:
                                | {
                                      method_1794: (arg0: {
                                          method_201: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void;
                                      }) => void;
                                      method_1507: () => number;
                                      method_1961: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                                  }
                                | undefined,
                            arg1: number
                        ) => void) &
                            typeof this.method_2806
                    )(this.field_3062[var7], AssetJobResult.field_2160);
                }
                this.field_3062[var7] = undefined;
            } else if (this.field_3065 === AssetWorkerMessage2.ERROR) {
                const var9 = this.field_3064.method_142();
                (
                    this.method_2806 as ((
                        arg0:
                            | {
                                  method_1794: (arg0: {
                                      method_201: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void;
                                  }) => void;
                                  method_1507: () => number;
                                  method_1961: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                              }
                            | undefined,
                        arg1: number
                    ) => void) &
                        typeof this.method_2806
                )(this.field_3062[var9], AssetJobResult.field_2160);
                this.field_3062[var9] = undefined;
            } else {
                throw new Error('1644 ' + this.field_3065);
            }

            this.field_3065 = undefined;
            this.field_3066 = undefined;
        }
    }

    // 855 obf: bootstrap.bqx._vjl
    method_2823(arg0: {
        // 855 obf: bootstrap.data
        data: ArrayBuffer;
    }): void {
        this.field_3064.method_2808(arg0.data);
    }

    // 855 obf: bootstrap.bqx._vjm
    method_2824(): void {}
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
