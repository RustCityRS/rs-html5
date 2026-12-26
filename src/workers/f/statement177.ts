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

// 789 obf: f.run.a
type runAInstance = runAInstanceImpl;
// 789 obf: f.run.b
let method_7139: () => void;

BufferHeap.init(0xa00000);
// 789 obf: f.run.c
let field_9569: runAInstance;
// 789 obf: f.run.postMessage
self.postMessage = BrowserRuntime.method_6263(self, 'postMessage');

// 789 obf: f.run.onmessage
(self.onmessage as
    | typeof self.onmessage
    | ((arg0: {
          // 789 obf: f.data
          data: {
              messageType: number;
              materialSnapshot: unknown;
              textureFloatSupported: unknown;
              billboardSnapshot: unknown;
              particleSnapshot: unknown;
              textureAtlasSettings: unknown;
          };
          // 789 obf: f._dyn
          messageType: string;
      }) => void)) = (arg0: {
    // 789 obf: f.data
    data: {
        messageType: number;
        materialSnapshot: unknown;
        textureFloatSupported: unknown;
        billboardSnapshot: unknown;
        particleSnapshot: unknown;
        textureAtlasSettings: unknown;
    };
    // 789 obf: f._dyn
    messageType: string;
}): void => {
    field_9569.method_6861(arg0);
};

// 789 obf: f.console.log
(console as typeof console & { log: (arg0: string) => void }).log = (arg0: string): void => {
    if (field_9569 !== undefined) {
        field_9569.log(arg0);
    }
};

// 789 obf: f.console._nwd
(console as typeof console & { method_6860: (arg0: string) => void }).method_6860 = (arg0: string): void => {
    if (field_9569 !== undefined) {
        field_9569.method_6860(arg0);
    }
};

// 789 obf: f.console.error
(console as typeof console & { error: (arg0: string) => void }).error = (arg0: string): void => {
    if (field_9569 !== undefined) {
        field_9569.method_6860(arg0);
    }
};
// 789 obf: f.run.a
class runAInstanceImpl {
    // 789 obf: f.run.a._nwe
    field_9004!: (BuildModelWorker | BuildCombinedLocationWorker | undefined)[];
    // 789 obf: f.run.a._nwg
    private readonly field_9005: number;
    // 789 obf: f.run.a._nwi
    private field_9006: number;
    // 789 obf: f.run.a._nwj
    private readonly field_9007: AssetTransferBuffer;
    // 789 obf: f.run.a._nwl
    private field_9008: number | undefined;
    // 789 obf: f.run.a._nwn
    private field_9009: number | undefined;
    // 789 obf: f.run.a._nwp
    private readonly field_9010: string[];
    // 789 obf: f.run.a._nwr
    private field_9011: number;

    // 789 obf: f.run.a.<init>
    constructor() {
        (this.field_9004 as
            | (BuildCombinedLocationWorker | BuildModelWorker | undefined)[]
            | Record<number, BuildCombinedLocationWorker | BuildModelWorker | undefined>) = {};
        this.field_9005 = Date.now();
        this.field_9006 = 0;
        this.field_9007 = new AssetTransferBuffer((arg0: unknown): void => {
            (self.postMessage as ((arg0_2: typeof arg0, arg1: unknown[]) => void) & typeof self.postMessage)(arg0, [arg0]);
        });
        this.field_9008 = undefined;
        this.field_9009 = undefined;
        this.field_9010 = new Array<string>(20);
        this.field_9011 = 0;
        setInterval(method_7139, 20);
    }

    // 789 obf: f.run.a._nws
    method_6859(): void {
        if (Date.now() - this.field_9005 > 1e3) {
            for (let var1 = 0; var1 < this.field_9011; var1++) {
                let var2 = this.field_9010[var1];
                if ((typeof var2 as string | typeof String) !== String) {
                    var2 = String(var2);
                }
                this.field_9007.p1(AssetWorkerMessage2.LOG);
                this.field_9007.p4(AssetTransferBuffer.sizejstr(var2));
                this.field_9007.pjstr(var2);
            }
        }
        this.field_9011 = 0;
        this.method_6862();
        this.field_9007.service();
        this.field_9007.method_6843();
    }

    // 789 obf: f.run.a.log
    log(arg0: string): void {
        this.field_9010[this.field_9011++] = arg0;
    }

    // 789 obf: f.run.a._nwd
    method_6860(arg0: string): void {
        this.field_9010[this.field_9011++] = arg0;
    }

    // 789 obf: f.run.a._nwt
    method_6861(arg0: {
        // 789 obf: f.data
        data: {
            messageType: number;
            materialSnapshot: unknown;
            textureFloatSupported: unknown;
            billboardSnapshot: unknown;
            particleSnapshot: unknown;
            textureAtlasSettings: unknown;
        };
        // 789 obf: f._dyn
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
                this.field_9006++;
            } else if (arg0.data.messageType === AssetWorkerMessage2.BILLBOARDS) {
                BillboardManager.init(
                    arg0.data.billboardSnapshot as {
                        js5ResourceProvider: unknown;
                        configBillboardJs5: unknown;
                        field_8753: unknown;
                        billboardCount: number;
                        billboardTypes: unknown;
                    }
                );
                this.field_9006++;
            } else if (arg0.data.messageType === AssetWorkerMessage2.PARTICLES) {
                ParticleManager.init(
                    arg0.data.particleSnapshot as {
                        js5ResourceProvider: unknown;
                        configParticleJs5: unknown;
                        field_8831: unknown;
                        field_8832: unknown;
                        field_8833: number;
                        emitterCount: number;
                        emitterTemplates: unknown;
                        effectorCount: number;
                        effectorTemplates: unknown;
                    }
                );
                this.field_9006++;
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
                this.field_9006++;
            } else {
                throw new Error('2712 ' + arg0.messageType);
            }

            return;
        }
        this.field_9007.method_6845(arg0.data);
    }

    // 789 obf: f.run.a._nwv
    method_6862(): undefined {
        if (this.field_9006 < 4) {
            return;
        }
        while (true) {
            if (this.field_9008 === undefined) {
                if (!this.field_9007.method_6846(5)) {
                    break;
                }
                this.field_9008 = this.field_9007.g1();
                this.field_9009 = this.field_9007.g4();
            }
            if (!this.field_9007.method_6846(this.field_9009!)) {
                break;
            }
            if (this.field_9008 === AssetWorkerMessage2.BUILD_MODEL) {
                const var1 = this.field_9007.g2();
                this.method_6863(var1, new BuildModelWorker(this.field_9007));
                this.method_6864(var1);
            } else if (this.field_9008 === AssetWorkerMessage2.BUILD_COMBINED_LOCATION) {
                const var2 = this.field_9007.g2();
                this.method_6863(var2, new BuildCombinedLocationWorker(this.field_9007));
                this.method_6864(var2);
            } else if (this.field_9008 === AssetWorkerMessage2.TEXTURE_ATLASES) {
                const var3 = this.field_9007.g2();
                const var4 = (
                    TextureAtlasesInfo as ((arg0: { serialisedPacket: AssetTransferBuffer }) => TextureAtlasesInfo) &
                        typeof TextureAtlasesInfo
                )({ serialisedPacket: this.field_9007 });
                this.field_9004[var3]!.method_6833(var4);
                this.method_6864(var3);
            } else {
                throw new Error('2713 ' + this.field_9008);
            }

            this.field_9008 = undefined;
            this.field_9009 = undefined;
        }
    }

    // 789 obf: f.run.a._nww
    method_6863(arg0: number, arg1: BuildModelWorker | BuildCombinedLocationWorker): void {
        this.field_9004[arg0] = arg1;
    }

    // 789 obf: f.run.a._nwx
    method_6864(arg0: number): undefined;
    method_6864(this: runAInstance, arg0: number): undefined {
        const var1 = this.field_9004[arg0];
        const var2 = (var1!.service as (arg0: runAInstance, arg1: number) => boolean | null)(this, arg0);
        if (var2 === null) {
            return;
        } else if (var2 === undefined) {
            this.field_9007.p1(AssetWorkerMessage2.ERROR);
            this.field_9007.p4(2);
            this.field_9007.p2(arg0);
            this.field_9004[arg0] = undefined;
            return;
        } else {
            this.field_9007.method_6847();
            this.field_9007.p1(AssetWorkerMessage2.COMPLETE);
            this.field_9007.method_6849(4);
            const var3 = this.field_9007.method_6848();
            this.field_9007.p2(arg0);
            var1!.serializeForTransfer(this.field_9007);
            const var4 = this.field_9007.method_6848() - var3;
            this.field_9007.method_6849(-(var4 + 4));
            this.field_9007.p4(var4);
            this.field_9007.method_6849(var4);
            this.field_9007.method_6850();
            this.field_9004[arg0] = undefined;
            return;
        }
    }

    // 789 obf: f.run.a._btp
    method_6858(arg0: number[], arg1: number): void {
        this.field_9007.p1(AssetWorkerMessage2.TEXTURE_ATLASES);
        this.field_9007.p4(4 + 2 * arg0.length);
        this.field_9007.p2(arg1);
        this.field_9007.p2(arg0.length);
        for (let var1 = 0; var1 < arg0.length; var1++) {
            this.field_9007.p2(arg0[var1]);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: f.run.b
method_7139 = (): void => {
    field_9569.method_6859();
};

// 789 obf: f.run.c
field_9569 = new runAInstanceImpl();

// 789 obf: f.run
export const run = undefined;
