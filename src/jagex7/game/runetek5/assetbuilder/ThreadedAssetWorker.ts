import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { GameShell } from '../../../framework/baseapp/GameShell';
import { MaterialManager } from '../../../graphics/runetek7/materials/MaterialManager';
import { TextureAtlasManager } from '../../../graphics/runetek7/materials/textures/TextureAtlasManager';
import { TextureAtlasSettings } from '../../../graphics/runetek7/materials/textures/TextureAtlasSettings';
import { TextureManager } from '../../../graphics/runetek7/materials/textures/TextureManager';
import { BillboardManager } from '../../../graphics/runetek7/model/billboards/BillboardManager';
import { ParticleManager } from '../../../graphics/runetek7/particles/ParticleManager';
import { class_84 } from '../../../unidentified/class_84';
import { AssetJobResult } from './AssetJobResult';
import { AssetJobStatus2 } from './AssetJobStatus2';
import { AssetTransferBuffer } from './AssetTransferBuffer';
import { AssetWorkerMessage2 } from './AssetWorkerMessage2';

const ThreadedAssetWorkerBase: new (...args: ConstructorParameters<typeof class_84>) => Omit<class_84, 'service'> = class_84;
// 854 obf: bootstrap.ws
export class ThreadedAssetWorker extends ThreadedAssetWorkerBase {
    // 854 obf: bootstrap.ws._vji
    field_4131!: (
        | {
              method_983: (arg0: { method_63: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;
              method_974: () => number;
              method_1536: (arg0: AssetTransferBuffer, arg1: number) => unknown;
          }
        | undefined
    )[];
    // 854 obf: bootstrap.ws._vjj
    field_4132: Worker;
    // 854 obf: bootstrap.ws._uxa
    field_4133: AssetTransferBuffer;
    // 854 obf: bootstrap.ws._uxb
    field_4134: number | undefined;
    // 854 obf: bootstrap.ws._uxc
    field_4135: number | undefined;
    // 854 obf: bootstrap.ws._vjk
    field_4136: boolean;

    // 854 obf: bootstrap.ws.<init>
    constructor(arg0: number, arg1: number) {
        let var1: ThreadedAssetWorker;

        super(arg0, arg1);
        (this.field_4131 as
            | (
                  | {
                        method_983: (arg0: { method_63: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;
                        method_974: () => number;
                        method_1536: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                    }
                  | undefined
              )[]
            | Record<
                  number,
                  | {
                        method_983: (arg0: { method_63: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;
                        method_974: () => number;
                        method_1536: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                    }
                  | undefined
              >) = {};
        this.field_4132 = new Worker(GameShell.method_1219().method_1186() + 'g.js?1441211939261');
        this.field_4132.postMessage = BrowserRuntime.method_17(this.field_4132, 'postMessage');
        var1 = this;
        this.field_4132.onmessage = (arg0: {
            // 854 obf: bootstrap.data
            data: ArrayBuffer;
        }): void => {
            var1.method_3978(arg0);
        };

        this.field_4132.onerror = (arg0: unknown): void => {
            (var1.method_3979 as ((arg0_2: typeof arg0) => void) & typeof var1.method_3979)(arg0);
        };
        var1 = this;
        this.field_4133 = new AssetTransferBuffer((arg0: unknown): void => {
            (var1.field_4132.postMessage as ((arg0_2: typeof arg0, arg1: unknown[]) => void) & typeof var1.field_4132.postMessage)(arg0, [
                arg0
            ]);
        });
        this.field_4134 = undefined;
        this.field_4135 = undefined;
        this.field_4136 = false;
    }

    // 854 obf: bootstrap.ws._jjj
    method_1800(arg0: {
        // 854 obf: bootstrap._dpk
        method_1529: () => number;

        // 854 obf: bootstrap._dpo
        method_1530: () => number;

        // 854 obf: bootstrap._dpz
        method_1534: (arg0: AssetTransferBuffer) => void;

        // 854 obf: bootstrap._dqn
        method_983: (arg0: { method_63: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;

        // 854 obf: bootstrap._dpl
        method_974: () => number;

        // 854 obf: bootstrap._dqc
        method_1536: (arg0: AssetTransferBuffer, arg1: number) => unknown;
    }): void {
        this.field_4133.method_3294();
        this.field_4133.method_149(arg0.method_1529());
        this.field_4133.method_3296(4);
        const var1 = this.field_4133.method_3295();
        this.field_4133.method_151(arg0.method_1530());
        arg0.method_1534(this.field_4133);
        const var2 = this.field_4133.method_3295() - var1;
        this.field_4133.method_3296(-(var2 + 4));
        this.field_4133.method_153(var2);
        this.field_4133.method_3296(var2);
        this.field_4133.method_3297();
        this.field_4131[arg0.method_1530()] = arg0;
        (this.method_2002 as ((arg0_2: typeof arg0) => void) & typeof this.method_2002)(arg0);
    }

    // 854 obf: bootstrap.ws._pu
    service(): undefined {
        if (!this.field_4136) {
            this.method_3976();
            if (!this.field_4136) {
                return;
            }
        }
        this.method_3977();
        this.field_4133.service();
        this.field_4133.method_3291();
    }

    // 854 obf: bootstrap.ws._vjm
    method_3976(): undefined {
        if (!MaterialManager.method_448() || !BillboardManager.method_883() || !ParticleManager.method_844() || !TextureAtlasSettings.method_356()) {
            return;
        }
        this.field_4132.postMessage({
            messageType: AssetWorkerMessage2.field_1011,
            materialSnapshot: MaterialManager.serialize(),
            textureFloatSupported: TextureManager.method_305()
        });
        this.field_4132.postMessage({
            messageType: AssetWorkerMessage2.field_1014,
            billboardSnapshot: BillboardManager.serialize()
        });
        this.field_4132.postMessage({
            messageType: AssetWorkerMessage2.field_1017,
            particleSnapshot: ParticleManager.serialize()
        });
        this.field_4132.postMessage({
            messageType: AssetWorkerMessage2.field_1018,
            textureAtlasSettings: TextureAtlasSettings.serialize()
        });
        this.field_4136 = true;
    }

    // 854 obf: bootstrap.ws._uxl
    method_3977(): void {
        while (true) {
            if (this.field_4134 === undefined) {
                if (!this.field_4133.method_3293(5)) {
                    break;
                }
                this.field_4134 = this.field_4133.g1();
                this.field_4135 = this.field_4133.g4();
            }
            if (!this.field_4133.method_3293(this.field_4135!)) {
                break;
            }
            if (this.field_4134 === AssetWorkerMessage2.LOG) {
                console.log('%c' + this.field_4133.method_111(), 'color:#bada55');
            } else if (this.field_4134 === AssetWorkerMessage2.field_1012) {
                const var1 = this.field_4133.method_112();
                const var2 = new Uint16Array(this.field_4133.method_112());
                for (let var3 = 0; var3 < var2.length; var3++) {
                    var2[var3] = this.field_4133.method_112();
                }
                const var4 = TextureAtlasManager.method_454(var2);
                (this.field_4131[var1]!.method_983 as (arg0: typeof var4) => void)(var4);
                this.field_4133.method_3294();
                this.field_4133.method_149(AssetWorkerMessage2.field_1012);
                this.field_4133.method_3296(4);
                const var5 = this.field_4133.method_3295();
                this.field_4133.method_151(var1);
                (var4 as { method_63: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }).method_63(
                    this.field_4133,
                    true,
                    true
                );
                const var6 = this.field_4133.method_3295() - var5;
                this.field_4133.method_3296(-(var6 + 4));
                this.field_4133.method_153(var6);
                this.field_4133.method_3296(var6);
                this.field_4133.method_3297();
            } else if (this.field_4134 === AssetWorkerMessage2.COMPLETE) {
                const var7 = this.field_4133.method_112();
                if (this.field_4131[var7]!.method_974() === AssetJobStatus2.field_1000) {
                    const var8 = this.field_4131[var7]!.method_1536(this.field_4133, this.field_4135! - 2);
                    (
                        this.method_2003 as ((
                            arg0:
                                | {
                                      method_983: (arg0: {
                                          method_63: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void;
                                      }) => void;
                                      method_974: () => number;
                                      method_1536: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                                  }
                                | undefined,
                            arg1: number,
                            arg2: typeof var8
                        ) => void) &
                            typeof this.method_2003
                    )(this.field_4131[var7], AssetJobResult.field_1570, var8);
                } else {
                    this.field_4133.method_3300(this.field_4135! - 2);
                    (
                        this.method_2003 as ((
                            arg0:
                                | {
                                      method_983: (arg0: {
                                          method_63: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void;
                                      }) => void;
                                      method_974: () => number;
                                      method_1536: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                                  }
                                | undefined,
                            arg1: number
                        ) => void) &
                            typeof this.method_2003
                    )(this.field_4131[var7], AssetJobResult.field_1571);
                }
                this.field_4131[var7] = undefined;
            } else if (this.field_4134 === AssetWorkerMessage2.ERROR) {
                const var9 = this.field_4133.method_112();
                (
                    this.method_2003 as ((
                        arg0:
                            | {
                                  method_983: (arg0: {
                                      method_63: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void;
                                  }) => void;
                                  method_974: () => number;
                                  method_1536: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                              }
                            | undefined,
                        arg1: number
                    ) => void) &
                        typeof this.method_2003
                )(this.field_4131[var9], AssetJobResult.field_1571);
                this.field_4131[var9] = undefined;
            } else {
                throw new Error('1853 ' + this.field_4134);
            }

            this.field_4134 = undefined;
            this.field_4135 = undefined;
        }
    }

    // 854 obf: bootstrap.ws._vjo
    method_3978(arg0: {
        // 854 obf: bootstrap.data
        data: ArrayBuffer;
    }): void {
        this.field_4133.method_3292(arg0.data);
    }

    // 854 obf: bootstrap.ws._vjp
    method_3979(): void {}
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
