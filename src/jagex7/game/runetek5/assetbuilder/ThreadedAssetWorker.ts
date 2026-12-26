import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { GameShell } from '../../../framework/baseapp/GameShell';
import { MaterialManager } from '../../../graphics/runetek7/materials/MaterialManager';
import { TextureAtlasManager } from '../../../graphics/runetek7/materials/textures/TextureAtlasManager';
import { TextureAtlasSettings } from '../../../graphics/runetek7/materials/textures/TextureAtlasSettings';
import { TextureManager } from '../../../graphics/runetek7/materials/textures/TextureManager';
import { BillboardManager } from '../../../graphics/runetek7/model/billboards/BillboardManager';
import { ParticleManager } from '../../../graphics/runetek7/particles/ParticleManager';
import { AssetJobResult } from './AssetJobResult';
import { AssetJobStatus2 } from './AssetJobStatus2';
import { AssetTransferBuffer } from './AssetTransferBuffer';
import { AssetWorkerBase } from './AssetWorkerBase';
import { AssetWorkerMessage2 } from './AssetWorkerMessage2';

const ThreadedAssetWorkerBase: new (...args: ConstructorParameters<typeof AssetWorkerBase>) => Omit<AssetWorkerBase, 'service'> =
    AssetWorkerBase;
// 858 obf: bootstrap.bz
export class ThreadedAssetWorker extends ThreadedAssetWorkerBase {
    // 858 obf: bootstrap.bz._vhz
    field_2208!: (
        | {
              method_602: (arg0: { serializeToPacket: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;
              getStatus: () => number;
              method_1160: (arg0: AssetTransferBuffer, arg1: number) => unknown;
          }
        | undefined
    )[];
    // 858 obf: bootstrap.bz._vid
    field_2209: Worker;
    // 858 obf: bootstrap.bz._uvh
    field_2210: AssetTransferBuffer;
    // 858 obf: bootstrap.bz._uvi
    field_2211: number | undefined;
    // 858 obf: bootstrap.bz._uvj
    field_2212: number | undefined;
    // 858 obf: bootstrap.bz._vie
    field_2213: boolean;

    // 858 obf: bootstrap.bz.<init>
    constructor(arg0: number, arg1: number) {
        let var1: ThreadedAssetWorker;

        super(arg0, arg1);
        (this.field_2208 as
            | (
                  | {
                        method_602: (arg0: {
                            serializeToPacket: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void;
                        }) => void;
                        getStatus: () => number;
                        method_1160: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                    }
                  | undefined
              )[]
            | Record<
                  number,
                  | {
                        method_602: (arg0: {
                            serializeToPacket: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void;
                        }) => void;
                        getStatus: () => number;
                        method_1160: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                    }
                  | undefined
              >) = {};
        this.field_2209 = new Worker(GameShell.method_874().getWorkerPrefix() + 'g.js?1445359120716');
        this.field_2209.postMessage = BrowserRuntime.method_16(this.field_2209, 'postMessage');
        var1 = this;
        this.field_2209.onmessage = (arg0: {
            // 858 obf: bootstrap.data
            data: ArrayBuffer;
        }): void => {
            var1.method_2700(arg0);
        };

        this.field_2209.onerror = (arg0: unknown): void => {
            (var1.method_2701 as ((arg0_2: typeof arg0) => void) & typeof var1.method_2701)(arg0);
        };
        var1 = this;
        this.field_2210 = new AssetTransferBuffer((arg0: unknown): void => {
            (var1.field_2209.postMessage as ((arg0_2: typeof arg0, arg1: unknown[]) => void) & typeof var1.field_2209.postMessage)(arg0, [
                arg0
            ]);
        });
        this.field_2211 = undefined;
        this.field_2212 = undefined;
        this.field_2213 = false;
    }

    // 858 obf: bootstrap.bz._jjr
    method_1313(arg0: {
        // 858 obf: bootstrap._dpl
        method_1154: () => number;

        // 858 obf: bootstrap._dpo
        method_1155: () => number;

        // 858 obf: bootstrap._dpw
        serializeForTransfer: (arg0: AssetTransferBuffer) => void;

        // 858 obf: bootstrap._dqo
        method_602: (arg0: { serializeToPacket: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }) => void;

        // 858 obf: bootstrap._dpm
        getStatus: () => number;

        // 858 obf: bootstrap._dpy
        method_1160: (arg0: AssetTransferBuffer, arg1: number) => unknown;
    }): void {
        this.field_2210.method_2687();
        this.field_2210.p1(arg0.method_1154());
        this.field_2210.method_2689(4);
        const var1 = this.field_2210.method_2688();
        this.field_2210.p2(arg0.method_1155());
        arg0.serializeForTransfer(this.field_2210);
        const var2 = this.field_2210.method_2688() - var1;
        this.field_2210.method_2689(-(var2 + 4));
        this.field_2210.p4(var2);
        this.field_2210.method_2689(var2);
        this.field_2210.method_2690();
        this.field_2208[arg0.method_1155()] = arg0;
        (this.method_2618 as ((arg0_2: typeof arg0) => void) & typeof this.method_2618)(arg0);
    }

    // 858 obf: bootstrap.bz._pk
    service(): undefined {
        if (!this.field_2213) {
            this.method_2698();
            if (!this.field_2213) {
                return;
            }
        }
        this.method_2699();
        this.field_2210.service();
        this.field_2210.method_2684();
    }

    // 858 obf: bootstrap.bz._vif
    method_2698(): undefined {
        if (!MaterialManager.hasMaterials() || !BillboardManager.method_97() || !ParticleManager.method_501() || !TextureAtlasSettings.isConfigured()) {
            return;
        }
        this.field_2209.postMessage({
            messageType: AssetWorkerMessage2.MATERIALS,
            materialSnapshot: MaterialManager.serialize(),
            textureFloatSupported: TextureManager.isTextureFloatSupported()
        });
        this.field_2209.postMessage({
            messageType: AssetWorkerMessage2.BILLBOARDS,
            billboardSnapshot: BillboardManager.serialize()
        });
        this.field_2209.postMessage({
            messageType: AssetWorkerMessage2.PARTICLES,
            particleSnapshot: ParticleManager.serialize()
        });
        this.field_2209.postMessage({
            messageType: AssetWorkerMessage2.TEXTURE_ATLAS_SETTINGS,
            textureAtlasSettings: TextureAtlasSettings.serialize()
        });
        this.field_2213 = true;
    }

    // 858 obf: bootstrap.bz._uvr
    method_2699(): void {
        while (true) {
            if (this.field_2211 === undefined) {
                if (!this.field_2210.method_2686(5)) {
                    break;
                }
                this.field_2211 = this.field_2210.g1();
                this.field_2212 = this.field_2210.g4();
            }
            if (!this.field_2210.method_2686(this.field_2212!)) {
                break;
            }
            if (this.field_2211 === AssetWorkerMessage2.LOG) {
                console.log('%c' + this.field_2210.gjstr(), 'color:#bada55');
            } else if (this.field_2211 === AssetWorkerMessage2.TEXTURE_ATLASES) {
                const var1 = this.field_2210.g2();
                const var2 = new Uint16Array(this.field_2210.g2());
                for (let var3 = 0; var3 < var2.length; var3++) {
                    var2[var3] = this.field_2210.g2();
                }
                const var4 = TextureAtlasManager.createTextureAtlasesInfoFromMaterialIDList(var2);
                (this.field_2208[var1]!.method_602 as (arg0: typeof var4) => void)(var4);
                this.field_2210.method_2687();
                this.field_2210.p1(AssetWorkerMessage2.TEXTURE_ATLASES);
                this.field_2210.method_2689(4);
                const var5 = this.field_2210.method_2688();
                this.field_2210.p2(var1);
                (var4 as { serializeToPacket: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void }).serializeToPacket(
                    this.field_2210,
                    true,
                    true
                );
                const var6 = this.field_2210.method_2688() - var5;
                this.field_2210.method_2689(-(var6 + 4));
                this.field_2210.p4(var6);
                this.field_2210.method_2689(var6);
                this.field_2210.method_2690();
            } else if (this.field_2211 === AssetWorkerMessage2.COMPLETE) {
                const var7 = this.field_2210.g2();
                if (this.field_2208[var7]!.getStatus() === AssetJobStatus2.RUNNING) {
                    const var8 = this.field_2208[var7]!.method_1160(this.field_2210, this.field_2212! - 2);
                    (
                        this.method_2619 as ((
                            arg0:
                                | {
                                      method_602: (arg0: {
                                          serializeToPacket: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void;
                                      }) => void;
                                      getStatus: () => number;
                                      method_1160: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                                  }
                                | undefined,
                            arg1: number,
                            arg2: typeof var8
                        ) => void) &
                            typeof this.method_2619
                    )(this.field_2208[var7], AssetJobResult.field_1136, var8);
                } else {
                    this.field_2210.method_2693(this.field_2212! - 2);
                    (
                        this.method_2619 as ((
                            arg0:
                                | {
                                      method_602: (arg0: {
                                          serializeToPacket: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void;
                                      }) => void;
                                      getStatus: () => number;
                                      method_1160: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                                  }
                                | undefined,
                            arg1: number
                        ) => void) &
                            typeof this.method_2619
                    )(this.field_2208[var7], AssetJobResult.field_1137);
                }
                this.field_2208[var7] = undefined;
            } else if (this.field_2211 === AssetWorkerMessage2.ERROR) {
                const var9 = this.field_2210.g2();
                (
                    this.method_2619 as ((
                        arg0:
                            | {
                                  method_602: (arg0: {
                                      serializeToPacket: (arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean) => void;
                                  }) => void;
                                  getStatus: () => number;
                                  method_1160: (arg0: AssetTransferBuffer, arg1: number) => unknown;
                              }
                            | undefined,
                        arg1: number
                    ) => void) &
                        typeof this.method_2619
                )(this.field_2208[var9], AssetJobResult.field_1137);
                this.field_2208[var9] = undefined;
            } else {
                throw new Error('1717 ' + this.field_2211);
            }

            this.field_2211 = undefined;
            this.field_2212 = undefined;
        }
    }

    // 858 obf: bootstrap.bz._vig
    method_2700(arg0: {
        // 858 obf: bootstrap.data
        data: ArrayBuffer;
    }): void {
        this.field_2210.method_2685(arg0.data);
    }

    // 858 obf: bootstrap.bz._vii
    method_2701(): void {}
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
