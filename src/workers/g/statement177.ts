import { BrowserRuntime } from './jagex7/core/platform/BrowserRuntime';
import { BufferHeap } from './jagex7/core/memory/BufferHeap';
import { AssetTransferBuffer } from './jagex7/game/runetek5/assetbuilder/AssetTransferBuffer';
import { AssetWorkerMessage2 } from './jagex7/game/runetek5/assetbuilder/AssetWorkerMessage2';
import { BuildCombinedLocationWorker } from './jagex7/game/runetek5/assetbuilder/jobs/buildcombinedlocation/BuildCombinedLocationWorker';
import { BuildModelWorker } from './jagex7/game/runetek5/assetbuilder/jobs/buildmodel/BuildModelWorker';
import { MaterialManager } from './jagex7/graphics/runetek7/materials/MaterialManager';
import { TextureAtlasSettings } from './jagex7/graphics/runetek7/materials/textures/TextureAtlasSettings';
import { TextureAtlasesInfo } from './jagex7/graphics/runetek7/materials/textures/TextureAtlasesInfo';
import { TextureManager } from './jagex7/graphics/runetek7/materials/textures/TextureManager';
import { BillboardManager } from './jagex7/graphics/runetek7/model/billboards/BillboardManager';
import { ParticleManager } from './jagex7/graphics/runetek7/particles/ParticleManager';
import { console } from './statement176';

// 780 obf: g.run.a
type runAInstance = runAInstanceImpl;
// 780 obf: g.run.b
let method_7028: () => void;

BufferHeap.init(0xa00000);
// 780 obf: g.run.c
let field_9429: runAInstance;
// 780 obf: g.run.postMessage
self.postMessage = BrowserRuntime.method_6152(self, 'postMessage');

// 780 obf: g.run.onmessage
(self.onmessage as
    | typeof self.onmessage
    | ((arg0: {
          // 780 obf: g.data
          data: {
              messageType: number;
              materialSnapshot: unknown;
              textureFloatSupported: unknown;
              billboardSnapshot: unknown;
              particleSnapshot: unknown;
              textureAtlasSettings: unknown;
          };
          // 780 obf: g._dxd
          messageType: string;
      }) => void)) = (arg0: {
    // 780 obf: g.data
    data: {
        messageType: number;
        materialSnapshot: unknown;
        textureFloatSupported: unknown;
        billboardSnapshot: unknown;
        particleSnapshot: unknown;
        textureAtlasSettings: unknown;
    };
    // 780 obf: g._dxd
    messageType: string;
}): void => {
    field_9429.method_6750(arg0);
};

// 780 obf: g.console.log
(console as typeof console & { log: (arg0: string) => void }).log = (arg0: string): void => {
    if (field_9429 !== undefined) {
        field_9429.log(arg0);
    }
};

// 780 obf: g.console._nwd
(console as typeof console & { method_6749: (arg0: string) => void }).method_6749 = (arg0: string): void => {
    if (field_9429 !== undefined) {
        field_9429.method_6749(arg0);
    }
};

// 780 obf: g.console.error
(console as typeof console & { error: (arg0: string) => void }).error = (arg0: string): void => {
    if (field_9429 !== undefined) {
        field_9429.method_6749(arg0);
    }
};
// 780 obf: g.run.a
class runAInstanceImpl {
    // 780 obf: g.run.a._nwe
    field_8864!: (BuildModelWorker | BuildCombinedLocationWorker | undefined)[];
    // 780 obf: g.run.a._nwg
    private readonly field_8865: number;
    // 780 obf: g.run.a._nwi
    private field_8866: number;
    // 780 obf: g.run.a._nwj
    private readonly field_8867: AssetTransferBuffer;
    // 780 obf: g.run.a._nwl
    private field_8868: number | undefined;
    // 780 obf: g.run.a._nwn
    private field_8869: number | undefined;
    // 780 obf: g.run.a._nwp
    private readonly field_8870: string[];
    // 780 obf: g.run.a._nwr
    private field_8871: number;

    // 780 obf: g.run.a.<init>
    constructor() {
        (this.field_8864 as
            | (BuildCombinedLocationWorker | BuildModelWorker | undefined)[]
            | Record<number, BuildCombinedLocationWorker | BuildModelWorker | undefined>) = {};
        this.field_8865 = Date.now();
        this.field_8866 = 0;
        this.field_8867 = new AssetTransferBuffer((arg0: unknown): void => {
            (self.postMessage as ((arg0_2: typeof arg0, arg1: unknown[]) => void) & typeof self.postMessage)(arg0, [arg0]);
        });
        this.field_8868 = undefined;
        this.field_8869 = undefined;
        this.field_8870 = new Array<string>(20);
        this.field_8871 = 0;
        setInterval(method_7028, 20);
    }

    // 780 obf: g.run.a._nws
    method_6748(): void {
        if (Date.now() - this.field_8865 > 1e3) {
            for (let var1 = 0; var1 < this.field_8871; var1++) {
                let var2 = this.field_8870[var1];
                if ((typeof var2 as string | typeof String) !== String) {
                    var2 = String(var2);
                }
                this.field_8867.p1(AssetWorkerMessage2.LOG);
                this.field_8867.p4(AssetTransferBuffer.sizejstr(var2));
                this.field_8867.pjstr(var2);
            }
        }
        this.field_8871 = 0;
        this.method_6751();
        this.field_8867.service();
        this.field_8867.method_6732();
    }

    // 780 obf: g.run.a.log
    log(arg0: string): void {
        this.field_8870[this.field_8871++] = arg0;
    }

    // 780 obf: g.run.a._nwd
    method_6749(arg0: string): void {
        this.field_8870[this.field_8871++] = arg0;
    }

    // 780 obf: g.run.a._nwt
    method_6750(arg0: {
        // 780 obf: g.data
        data: {
            messageType: number;
            materialSnapshot: unknown;
            textureFloatSupported: unknown;
            billboardSnapshot: unknown;
            particleSnapshot: unknown;
            textureAtlasSettings: unknown;
        };
        // 780 obf: g._dxd
        messageType: string;
    }): undefined {
        if (arg0.data.messageType !== undefined) {
            if (arg0.data.messageType === AssetWorkerMessage2.MATERIALS) {
                MaterialManager.init(
                    arg0.data.materialSnapshot as {
                        js5ResourceProvider: unknown;
                        materialsJs5: unknown;
                        materialCount: unknown;
                        materialArrayLength: number;
                        materials: unknown;
                    }
                );
                (TextureManager as typeof TextureManager & { init: (arg0: { textureFloatSupported: unknown }) => void }).init({
                    textureFloatSupported: arg0.data.textureFloatSupported
                });
                this.field_8866++;
            } else if (arg0.data.messageType === AssetWorkerMessage2.BILLBOARDS) {
                BillboardManager.init(
                    arg0.data.billboardSnapshot as {
                        js5ResourceProvider: unknown;
                        configBillboardJs5: unknown;
                        field_8618: unknown;
                        billboardCount: number;
                        billboardTypes: unknown;
                    }
                );
                this.field_8866++;
            } else if (arg0.data.messageType === AssetWorkerMessage2.PARTICLES) {
                ParticleManager.init(
                    arg0.data.particleSnapshot as {
                        js5ResourceProvider: unknown;
                        configParticleJs5: unknown;
                        field_8696: unknown;
                        field_8697: unknown;
                        field_8698: number;
                        emitterCount: number;
                        emitterTemplates: unknown;
                        effectorCount: number;
                        effectorTemplates: unknown;
                    }
                );
                this.field_8866++;
            } else if (arg0.data.messageType === AssetWorkerMessage2.TEXTURE_ATLAS_SETTINGS) {
                TextureAtlasSettings.init(
                    arg0.data.textureAtlasSettings as {
                        atlasConfigMode: number;
                        textureScale: number;
                        atlasCellSize: number;
                        atlasWidth: number;
                        atlasHeight: number;
                    }
                );
                this.field_8866++;
            } else {
                throw new Error('2712 ' + arg0.messageType);
            }

            return;
        }
        this.field_8867.method_6734(arg0.data);
    }

    // 780 obf: g.run.a._nwv
    method_6751(): undefined {
        if (this.field_8866 < 4) {
            return;
        }
        while (true) {
            if (this.field_8868 === undefined) {
                if (!this.field_8867.method_6735(5)) {
                    break;
                }
                this.field_8868 = this.field_8867.g1();
                this.field_8869 = this.field_8867.g4();
            }
            if (!this.field_8867.method_6735(this.field_8869!)) {
                break;
            }
            if (this.field_8868 === AssetWorkerMessage2.BUILD_MODEL) {
                const var1 = this.field_8867.g2();
                this.method_6752(var1, new BuildModelWorker(this.field_8867));
                this.method_6753(var1);
            } else if (this.field_8868 === AssetWorkerMessage2.BUILD_COMBINED_LOCATION) {
                const var2 = this.field_8867.g2();
                this.method_6752(var2, new BuildCombinedLocationWorker(this.field_8867));
                this.method_6753(var2);
            } else if (this.field_8868 === AssetWorkerMessage2.TEXTURE_ATLASES) {
                const var3 = this.field_8867.g2();
                const var4 = (
                    TextureAtlasesInfo as ((arg0: { serialisedPacket: AssetTransferBuffer }) => TextureAtlasesInfo) &
                        typeof TextureAtlasesInfo
                )({ serialisedPacket: this.field_8867 });
                this.field_8864[var3]!.method_6722(var4);
                this.method_6753(var3);
            } else {
                throw new Error('2713 ' + this.field_8868);
            }

            this.field_8868 = undefined;
            this.field_8869 = undefined;
        }
    }

    // 780 obf: g.run.a._nww
    method_6752(arg0: number, arg1: BuildModelWorker | BuildCombinedLocationWorker): void {
        this.field_8864[arg0] = arg1;
    }

    // 780 obf: g.run.a._nwx
    method_6753(arg0: number): undefined;
    method_6753(this: runAInstance, arg0: number): undefined {
        const var1 = this.field_8864[arg0];
        const var2 = (var1!.service as (arg0: runAInstance, arg1: number) => boolean | null)(this, arg0);
        if (var2 === null) {
            return;
        } else if (var2 === undefined) {
            this.field_8867.p1(AssetWorkerMessage2.ERROR);
            this.field_8867.p4(2);
            this.field_8867.p2(arg0);
            this.field_8864[arg0] = undefined;
            return;
        } else {
            this.field_8867.method_6736();
            this.field_8867.p1(AssetWorkerMessage2.COMPLETE);
            this.field_8867.method_6738(4);
            const var3 = this.field_8867.method_6737();
            this.field_8867.p2(arg0);
            var1!.serializeForTransfer(this.field_8867);
            const var4 = this.field_8867.method_6737() - var3;
            this.field_8867.method_6738(-(var4 + 4));
            this.field_8867.p4(var4);
            this.field_8867.method_6738(var4);
            this.field_8867.method_6739();
            this.field_8864[arg0] = undefined;
            return;
        }
    }

    // 780 obf: g.run.a._btp
    method_6747(arg0: number[], arg1: number): void {
        this.field_8867.p1(AssetWorkerMessage2.TEXTURE_ATLASES);
        this.field_8867.p4(4 + 2 * arg0.length);
        this.field_8867.p2(arg1);
        this.field_8867.p2(arg0.length);
        for (let var1 = 0; var1 < arg0.length; var1++) {
            this.field_8867.p2(arg0[var1]);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: g.run.b
method_7028 = (): void => {
    field_9429.method_6748();
};

// 780 obf: g.run.c
field_9429 = new runAInstanceImpl();

// 780 obf: g.run
export const run = undefined;
