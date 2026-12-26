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

// 831 obf: f.run.a
type runAInstance = runAInstanceImpl;
// 831 obf: f.run.b
let method_7270: () => void;

BufferHeap.init(0xa00000);
// 831 obf: f.run.c
let field_9841: runAInstance;
// 831 obf: f.run.postMessage
self.postMessage = BrowserRuntime.method_6395(self, 'postMessage');

// 831 obf: f.run.onmessage
(self.onmessage as
    | typeof self.onmessage
    | ((arg0: {
          // 831 obf: f.data
          data: {
              messageType: number;
              materialSnapshot: unknown;
              textureFloatSupported: unknown;
              billboardSnapshot: unknown;
              particleSnapshot: unknown;
              textureAtlasSettings: unknown;
          };
          // 831 obf: f._eay
          messageType: string;
      }) => void)) = (arg0: {
    // 831 obf: f.data
    data: {
        messageType: number;
        materialSnapshot: unknown;
        textureFloatSupported: unknown;
        billboardSnapshot: unknown;
        particleSnapshot: unknown;
        textureAtlasSettings: unknown;
    };
    // 831 obf: f._eay
    messageType: string;
}): void => {
    field_9841.method_6992(arg0);
};

// 831 obf: f.console.log
(console as typeof console & { log: (arg0: string) => void }).log = (arg0: string): void => {
    if (field_9841 !== undefined) {
        field_9841.log(arg0);
    }
};

// 831 obf: f.console._nwd
(console as typeof console & { method_6991: (arg0: string) => void }).method_6991 = (arg0: string): void => {
    if (field_9841 !== undefined) {
        field_9841.method_6991(arg0);
    }
};

// 831 obf: f.console.error
(console as typeof console & { error: (arg0: string) => void }).error = (arg0: string): void => {
    if (field_9841 !== undefined) {
        field_9841.method_6991(arg0);
    }
};
// 831 obf: f.run.a
class runAInstanceImpl {
    // 831 obf: f.run.a._nwe
    field_9276!: (BuildModelWorker | BuildCombinedLocationWorker | undefined)[];
    // 831 obf: f.run.a._nwg
    private readonly field_9277: number;
    // 831 obf: f.run.a._nwi
    private field_9278: number;
    // 831 obf: f.run.a._nwj
    private readonly field_9279: AssetTransferBuffer;
    // 831 obf: f.run.a._nwl
    private field_9280: number | undefined;
    // 831 obf: f.run.a._nwn
    private field_9281: number | undefined;
    // 831 obf: f.run.a._nwp
    private readonly field_9282: string[];
    // 831 obf: f.run.a._nwr
    private field_9283: number;

    // 831 obf: f.run.a.<init>
    constructor() {
        (this.field_9276 as
            | (BuildCombinedLocationWorker | BuildModelWorker | undefined)[]
            | Record<number, BuildCombinedLocationWorker | BuildModelWorker | undefined>) = {};
        this.field_9277 = Date.now();
        this.field_9278 = 0;
        this.field_9279 = new AssetTransferBuffer((arg0: unknown): void => {
            (self.postMessage as ((arg0_2: typeof arg0, arg1: unknown[]) => void) & typeof self.postMessage)(arg0, [arg0]);
        });
        this.field_9280 = undefined;
        this.field_9281 = undefined;
        this.field_9282 = new Array<string>(20);
        this.field_9283 = 0;
        setInterval(method_7270, 20);
    }

    // 831 obf: f.run.a._nws
    method_6990(): void {
        if (Date.now() - this.field_9277 > 1e3) {
            for (let var1 = 0; var1 < this.field_9283; var1++) {
                let var2 = this.field_9282[var1];
                if ((typeof var2 as string | typeof String) !== String) {
                    var2 = String(var2);
                }
                this.field_9279.p1(AssetWorkerMessage2.LOG);
                this.field_9279.p4(AssetTransferBuffer.sizejstr(var2));
                this.field_9279.pjstr(var2);
            }
        }
        this.field_9283 = 0;
        this.method_6993();
        this.field_9279.service();
        this.field_9279.method_6974();
    }

    // 831 obf: f.run.a.log
    log(arg0: string): void {
        this.field_9282[this.field_9283++] = arg0;
    }

    // 831 obf: f.run.a._nwd
    method_6991(arg0: string): void {
        this.field_9282[this.field_9283++] = arg0;
    }

    // 831 obf: f.run.a._nwt
    method_6992(arg0: {
        // 831 obf: f.data
        data: {
            messageType: number;
            materialSnapshot: unknown;
            textureFloatSupported: unknown;
            billboardSnapshot: unknown;
            particleSnapshot: unknown;
            textureAtlasSettings: unknown;
        };
        // 831 obf: f._eay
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
                this.field_9278++;
            } else if (arg0.data.messageType === AssetWorkerMessage2.BILLBOARDS) {
                BillboardManager.init(
                    arg0.data.billboardSnapshot as {
                        js5ResourceProvider: unknown;
                        configBillboardJs5: unknown;
                        field_9025: unknown;
                        billboardCount: number;
                        billboardTypes: unknown;
                    }
                );
                this.field_9278++;
            } else if (arg0.data.messageType === AssetWorkerMessage2.PARTICLES) {
                ParticleManager.init(
                    arg0.data.particleSnapshot as {
                        js5ResourceProvider: unknown;
                        configParticleJs5: unknown;
                        field_9103: unknown;
                        field_9104: unknown;
                        field_9105: number;
                        emitterCount: number;
                        emitterTemplates: unknown;
                        effectorCount: number;
                        effectorTemplates: unknown;
                    }
                );
                this.field_9278++;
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
                this.field_9278++;
            } else {
                throw new Error('2712 ' + arg0.messageType);
            }

            return;
        }
        this.field_9279.method_6976(arg0.data);
    }

    // 831 obf: f.run.a._nwv
    method_6993(): undefined {
        if (this.field_9278 < 4) {
            return;
        }
        while (true) {
            if (this.field_9280 === undefined) {
                if (!this.field_9279.method_6977(5)) {
                    break;
                }
                this.field_9280 = this.field_9279.g1();
                this.field_9281 = this.field_9279.g4();
            }
            if (!this.field_9279.method_6977(this.field_9281!)) {
                break;
            }
            if (this.field_9280 === AssetWorkerMessage2.BUILD_MODEL) {
                const var1 = this.field_9279.g2();
                this.method_6994(var1, new BuildModelWorker(this.field_9279));
                this.method_6995(var1);
            } else if (this.field_9280 === AssetWorkerMessage2.BUILD_COMBINED_LOCATION) {
                const var2 = this.field_9279.g2();
                this.method_6994(var2, new BuildCombinedLocationWorker(this.field_9279));
                this.method_6995(var2);
            } else if (this.field_9280 === AssetWorkerMessage2.TEXTURE_ATLASES) {
                const var3 = this.field_9279.g2();
                const var4 = (
                    TextureAtlasesInfo as ((arg0: { serialisedPacket: AssetTransferBuffer }) => TextureAtlasesInfo) &
                        typeof TextureAtlasesInfo
                )({ serialisedPacket: this.field_9279 });
                this.field_9276[var3]!.method_6964(var4);
                this.method_6995(var3);
            } else {
                throw new Error('2713 ' + this.field_9280);
            }

            this.field_9280 = undefined;
            this.field_9281 = undefined;
        }
    }

    // 831 obf: f.run.a._nww
    method_6994(arg0: number, arg1: BuildModelWorker | BuildCombinedLocationWorker): void {
        this.field_9276[arg0] = arg1;
    }

    // 831 obf: f.run.a._nwx
    method_6995(arg0: number): undefined;
    method_6995(this: runAInstance, arg0: number): undefined {
        const var1 = this.field_9276[arg0];
        const var2 = (var1!.service as (arg0: runAInstance, arg1: number) => boolean | null)(this, arg0);
        if (var2 === null) {
            return;
        } else if (var2 === undefined) {
            this.field_9279.p1(AssetWorkerMessage2.ERROR);
            this.field_9279.p4(2);
            this.field_9279.p2(arg0);
            this.field_9276[arg0] = undefined;
            return;
        } else {
            this.field_9279.method_6978();
            this.field_9279.p1(AssetWorkerMessage2.COMPLETE);
            this.field_9279.method_6980(4);
            const var3 = this.field_9279.method_6979();
            this.field_9279.p2(arg0);
            var1!.serializeForTransfer(this.field_9279);
            const var4 = this.field_9279.method_6979() - var3;
            this.field_9279.method_6980(-(var4 + 4));
            this.field_9279.p4(var4);
            this.field_9279.method_6980(var4);
            this.field_9279.method_6981();
            this.field_9276[arg0] = undefined;
            return;
        }
    }

    // 831 obf: f.run.a._btp
    method_6989(arg0: number[], arg1: number): void {
        this.field_9279.p1(AssetWorkerMessage2.TEXTURE_ATLASES);
        this.field_9279.p4(4 + 2 * arg0.length);
        this.field_9279.p2(arg1);
        this.field_9279.p2(arg0.length);
        for (let var1 = 0; var1 < arg0.length; var1++) {
            this.field_9279.p2(arg0[var1]);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: f.run.b
method_7270 = (): void => {
    field_9841.method_6990();
};

// 831 obf: f.run.c
field_9841 = new runAInstanceImpl();

// 831 obf: f.run
export const run = undefined;
