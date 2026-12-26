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

// 783 obf: g.run.a
type runAInstance = runAInstanceImpl;
// 783 obf: g.run.b
let method_7055: () => void;

BufferHeap.init(0xa00000);
// 783 obf: g.run.c
let field_9458: runAInstance;
// 783 obf: g.run.postMessage
self.postMessage = BrowserRuntime.method_6179(self, 'postMessage');

// 783 obf: g.run.onmessage
(self.onmessage as
    | typeof self.onmessage
    | ((arg0: {
          // 783 obf: g.data
          data: {
              messageType: number;
              materialSnapshot: unknown;
              textureFloatSupported: unknown;
              billboardSnapshot: unknown;
              particleSnapshot: unknown;
              textureAtlasSettings: unknown;
          };
          // 783 obf: g._dwk
          messageType: string;
      }) => void)) = (arg0: {
    // 783 obf: g.data
    data: {
        messageType: number;
        materialSnapshot: unknown;
        textureFloatSupported: unknown;
        billboardSnapshot: unknown;
        particleSnapshot: unknown;
        textureAtlasSettings: unknown;
    };
    // 783 obf: g._dwk
    messageType: string;
}): void => {
    field_9458.method_6777(arg0);
};

// 783 obf: g.console.log
(console as typeof console & { log: (arg0: string) => void }).log = (arg0: string): void => {
    if (field_9458 !== undefined) {
        field_9458.log(arg0);
    }
};

// 783 obf: g.console._nwd
(console as typeof console & { method_6776: (arg0: string) => void }).method_6776 = (arg0: string): void => {
    if (field_9458 !== undefined) {
        field_9458.method_6776(arg0);
    }
};

// 783 obf: g.console.error
(console as typeof console & { error: (arg0: string) => void }).error = (arg0: string): void => {
    if (field_9458 !== undefined) {
        field_9458.method_6776(arg0);
    }
};
// 783 obf: g.run.a
class runAInstanceImpl {
    // 783 obf: g.run.a._nwe
    field_8893!: (BuildModelWorker | BuildCombinedLocationWorker | undefined)[];
    // 783 obf: g.run.a._nwg
    private readonly field_8894: number;
    // 783 obf: g.run.a._nwi
    private field_8895: number;
    // 783 obf: g.run.a._nwj
    private readonly field_8896: AssetTransferBuffer;
    // 783 obf: g.run.a._nwl
    private field_8897: number | undefined;
    // 783 obf: g.run.a._nwn
    private field_8898: number | undefined;
    // 783 obf: g.run.a._nwp
    private readonly field_8899: string[];
    // 783 obf: g.run.a._nwr
    private field_8900: number;

    // 783 obf: g.run.a.<init>
    constructor() {
        (this.field_8893 as
            | (BuildCombinedLocationWorker | BuildModelWorker | undefined)[]
            | Record<number, BuildCombinedLocationWorker | BuildModelWorker | undefined>) = {};
        this.field_8894 = Date.now();
        this.field_8895 = 0;
        this.field_8896 = new AssetTransferBuffer((arg0: unknown): void => {
            (self.postMessage as ((arg0_2: typeof arg0, arg1: unknown[]) => void) & typeof self.postMessage)(arg0, [arg0]);
        });
        this.field_8897 = undefined;
        this.field_8898 = undefined;
        this.field_8899 = new Array<string>(20);
        this.field_8900 = 0;
        setInterval(method_7055, 20);
    }

    // 783 obf: g.run.a._nws
    method_6775(): void {
        if (Date.now() - this.field_8894 > 1e3) {
            for (let var1 = 0; var1 < this.field_8900; var1++) {
                let var2 = this.field_8899[var1];
                if ((typeof var2 as string | typeof String) !== String) {
                    var2 = String(var2);
                }
                this.field_8896.p1(AssetWorkerMessage2.LOG);
                this.field_8896.p4(AssetTransferBuffer.sizejstr(var2));
                this.field_8896.pjstr(var2);
            }
        }
        this.field_8900 = 0;
        this.method_6778();
        this.field_8896.service();
        this.field_8896.method_6759();
    }

    // 783 obf: g.run.a.log
    log(arg0: string): void {
        this.field_8899[this.field_8900++] = arg0;
    }

    // 783 obf: g.run.a._nwd
    method_6776(arg0: string): void {
        this.field_8899[this.field_8900++] = arg0;
    }

    // 783 obf: g.run.a._nwt
    method_6777(arg0: {
        // 783 obf: g.data
        data: {
            messageType: number;
            materialSnapshot: unknown;
            textureFloatSupported: unknown;
            billboardSnapshot: unknown;
            particleSnapshot: unknown;
            textureAtlasSettings: unknown;
        };
        // 783 obf: g._dwk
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
                this.field_8895++;
            } else if (arg0.data.messageType === AssetWorkerMessage2.BILLBOARDS) {
                BillboardManager.init(
                    arg0.data.billboardSnapshot as {
                        js5ResourceProvider: unknown;
                        configBillboardJs5: unknown;
                        field_8647: unknown;
                        billboardCount: number;
                        billboardTypes: unknown;
                    }
                );
                this.field_8895++;
            } else if (arg0.data.messageType === AssetWorkerMessage2.PARTICLES) {
                ParticleManager.init(
                    arg0.data.particleSnapshot as {
                        js5ResourceProvider: unknown;
                        configParticleJs5: unknown;
                        field_8725: unknown;
                        field_8726: unknown;
                        field_8727: number;
                        emitterCount: number;
                        emitterTemplates: unknown;
                        effectorCount: number;
                        effectorTemplates: unknown;
                    }
                );
                this.field_8895++;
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
                this.field_8895++;
            } else {
                throw new Error('2712 ' + arg0.messageType);
            }

            return;
        }
        this.field_8896.method_6761(arg0.data);
    }

    // 783 obf: g.run.a._nwv
    method_6778(): undefined {
        if (this.field_8895 < 4) {
            return;
        }
        while (true) {
            if (this.field_8897 === undefined) {
                if (!this.field_8896.method_6762(5)) {
                    break;
                }
                this.field_8897 = this.field_8896.g1();
                this.field_8898 = this.field_8896.g4();
            }
            if (!this.field_8896.method_6762(this.field_8898!)) {
                break;
            }
            if (this.field_8897 === AssetWorkerMessage2.BUILD_MODEL) {
                const var1 = this.field_8896.g2();
                this.method_6779(var1, new BuildModelWorker(this.field_8896));
                this.method_6780(var1);
            } else if (this.field_8897 === AssetWorkerMessage2.BUILD_COMBINED_LOCATION) {
                const var2 = this.field_8896.g2();
                this.method_6779(var2, new BuildCombinedLocationWorker(this.field_8896));
                this.method_6780(var2);
            } else if (this.field_8897 === AssetWorkerMessage2.TEXTURE_ATLASES) {
                const var3 = this.field_8896.g2();
                const var4 = (
                    TextureAtlasesInfo as ((arg0: { serialisedPacket: AssetTransferBuffer }) => TextureAtlasesInfo) &
                        typeof TextureAtlasesInfo
                )({ serialisedPacket: this.field_8896 });
                this.field_8893[var3]!.method_6749(var4);
                this.method_6780(var3);
            } else {
                throw new Error('2713 ' + this.field_8897);
            }

            this.field_8897 = undefined;
            this.field_8898 = undefined;
        }
    }

    // 783 obf: g.run.a._nww
    method_6779(arg0: number, arg1: BuildModelWorker | BuildCombinedLocationWorker): void {
        this.field_8893[arg0] = arg1;
    }

    // 783 obf: g.run.a._nwx
    method_6780(arg0: number): undefined;
    method_6780(this: runAInstance, arg0: number): undefined {
        const var1 = this.field_8893[arg0];
        const var2 = (var1!.service as (arg0: runAInstance, arg1: number) => boolean | null)(this, arg0);
        if (var2 === null) {
            return;
        } else if (var2 === undefined) {
            this.field_8896.p1(AssetWorkerMessage2.ERROR);
            this.field_8896.p4(2);
            this.field_8896.p2(arg0);
            this.field_8893[arg0] = undefined;
            return;
        } else {
            this.field_8896.method_6763();
            this.field_8896.p1(AssetWorkerMessage2.COMPLETE);
            this.field_8896.method_6765(4);
            const var3 = this.field_8896.method_6764();
            this.field_8896.p2(arg0);
            var1!.serializeForTransfer(this.field_8896);
            const var4 = this.field_8896.method_6764() - var3;
            this.field_8896.method_6765(-(var4 + 4));
            this.field_8896.p4(var4);
            this.field_8896.method_6765(var4);
            this.field_8896.method_6766();
            this.field_8893[arg0] = undefined;
            return;
        }
    }

    // 783 obf: g.run.a._btp
    method_6774(arg0: number[], arg1: number): void {
        this.field_8896.p1(AssetWorkerMessage2.TEXTURE_ATLASES);
        this.field_8896.p4(4 + 2 * arg0.length);
        this.field_8896.p2(arg1);
        this.field_8896.p2(arg0.length);
        for (let var1 = 0; var1 < arg0.length; var1++) {
            this.field_8896.p2(arg0[var1]);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: g.run.b
method_7055 = (): void => {
    field_9458.method_6775();
};

// 783 obf: g.run.c
field_9458 = new runAInstanceImpl();

// 783 obf: g.run
export const run = undefined;
