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

// 822 obf: g.run.a
type runAInstance = runAInstanceImpl;
// 822 obf: g.run.b
let method_7294: () => void;

BufferHeap.init(0xa00000);
// 822 obf: g.run.c
let field_9798: runAInstance;
// 822 obf: g.run.postMessage
self.postMessage = BrowserRuntime.method_6418(self, 'postMessage');

// 822 obf: g.run.onmessage
(self.onmessage as
    | typeof self.onmessage
    | ((arg0: {
          // 822 obf: g.data
          data: {
              messageType: number;
              materialSnapshot: unknown;
              textureFloatSupported: unknown;
              billboardSnapshot: unknown;
              particleSnapshot: unknown;
              textureAtlasSettings: unknown;
          };
          // 822 obf: g._eat
          messageType: string;
      }) => void)) = (arg0: {
    // 822 obf: g.data
    data: {
        messageType: number;
        materialSnapshot: unknown;
        textureFloatSupported: unknown;
        billboardSnapshot: unknown;
        particleSnapshot: unknown;
        textureAtlasSettings: unknown;
    };
    // 822 obf: g._eat
    messageType: string;
}): void => {
    field_9798.method_7016(arg0);
};

// 822 obf: g.console.log
(console as typeof console & { log: (arg0: string) => void }).log = (arg0: string): void => {
    if (field_9798 !== undefined) {
        field_9798.log(arg0);
    }
};

// 822 obf: g.console._nwd
(console as typeof console & { method_7015: (arg0: string) => void }).method_7015 = (arg0: string): void => {
    if (field_9798 !== undefined) {
        field_9798.method_7015(arg0);
    }
};

// 822 obf: g.console.error
(console as typeof console & { error: (arg0: string) => void }).error = (arg0: string): void => {
    if (field_9798 !== undefined) {
        field_9798.method_7015(arg0);
    }
};
// 822 obf: g.run.a
class runAInstanceImpl {
    // 822 obf: g.run.a._nwe
    field_9233!: (BuildModelWorker | BuildCombinedLocationWorker | undefined)[];
    // 822 obf: g.run.a._nwg
    private readonly field_9234: number;
    // 822 obf: g.run.a._nwi
    private field_9235: number;
    // 822 obf: g.run.a._nwj
    private readonly field_9236: AssetTransferBuffer;
    // 822 obf: g.run.a._nwl
    private field_9237: number | undefined;
    // 822 obf: g.run.a._nwn
    private field_9238: number | undefined;
    // 822 obf: g.run.a._nwp
    private readonly field_9239: string[];
    // 822 obf: g.run.a._nwr
    private field_9240: number;

    // 822 obf: g.run.a.<init>
    constructor() {
        (this.field_9233 as
            | (BuildCombinedLocationWorker | BuildModelWorker | undefined)[]
            | Record<number, BuildCombinedLocationWorker | BuildModelWorker | undefined>) = {};
        this.field_9234 = Date.now();
        this.field_9235 = 0;
        this.field_9236 = new AssetTransferBuffer((arg0: unknown): void => {
            (self.postMessage as ((arg0_2: typeof arg0, arg1: unknown[]) => void) & typeof self.postMessage)(arg0, [arg0]);
        });
        this.field_9237 = undefined;
        this.field_9238 = undefined;
        this.field_9239 = new Array<string>(20);
        this.field_9240 = 0;
        setInterval(method_7294, 20);
    }

    // 822 obf: g.run.a._nws
    method_7014(): void {
        if (Date.now() - this.field_9234 > 1e3) {
            for (let var1 = 0; var1 < this.field_9240; var1++) {
                let var2 = this.field_9239[var1];
                if ((typeof var2 as string | typeof String) !== String) {
                    var2 = String(var2);
                }
                this.field_9236.p1(AssetWorkerMessage2.LOG);
                this.field_9236.p4(AssetTransferBuffer.sizejstr(var2));
                this.field_9236.pjstr(var2);
            }
        }
        this.field_9240 = 0;
        this.method_7017();
        this.field_9236.service();
        this.field_9236.method_6998();
    }

    // 822 obf: g.run.a.log
    log(arg0: string): void {
        this.field_9239[this.field_9240++] = arg0;
    }

    // 822 obf: g.run.a._nwd
    method_7015(arg0: string): void {
        this.field_9239[this.field_9240++] = arg0;
    }

    // 822 obf: g.run.a._nwt
    method_7016(arg0: {
        // 822 obf: g.data
        data: {
            messageType: number;
            materialSnapshot: unknown;
            textureFloatSupported: unknown;
            billboardSnapshot: unknown;
            particleSnapshot: unknown;
            textureAtlasSettings: unknown;
        };
        // 822 obf: g._eat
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
                this.field_9235++;
            } else if (arg0.data.messageType === AssetWorkerMessage2.BILLBOARDS) {
                BillboardManager.init(
                    arg0.data.billboardSnapshot as {
                        js5ResourceProvider: unknown;
                        configBillboardJs5: unknown;
                        field_8982: unknown;
                        billboardCount: number;
                        billboardTypes: unknown;
                    }
                );
                this.field_9235++;
            } else if (arg0.data.messageType === AssetWorkerMessage2.PARTICLES) {
                ParticleManager.init(
                    arg0.data.particleSnapshot as {
                        js5ResourceProvider: unknown;
                        configParticleJs5: unknown;
                        field_9060: unknown;
                        field_9061: unknown;
                        field_9062: number;
                        emitterCount: number;
                        emitterTemplates: unknown;
                        effectorCount: number;
                        effectorTemplates: unknown;
                    }
                );
                this.field_9235++;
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
                this.field_9235++;
            } else {
                throw new Error('2712 ' + arg0.messageType);
            }

            return;
        }
        this.field_9236.method_7000(arg0.data);
    }

    // 822 obf: g.run.a._nwv
    method_7017(): undefined {
        if (this.field_9235 < 4) {
            return;
        }
        while (true) {
            if (this.field_9237 === undefined) {
                if (!this.field_9236.method_7001(5)) {
                    break;
                }
                this.field_9237 = this.field_9236.g1();
                this.field_9238 = this.field_9236.g4();
            }
            if (!this.field_9236.method_7001(this.field_9238!)) {
                break;
            }
            if (this.field_9237 === AssetWorkerMessage2.BUILD_MODEL) {
                const var1 = this.field_9236.g2();
                this.method_7018(var1, new BuildModelWorker(this.field_9236));
                this.method_7019(var1);
            } else if (this.field_9237 === AssetWorkerMessage2.BUILD_COMBINED_LOCATION) {
                const var2 = this.field_9236.g2();
                this.method_7018(var2, new BuildCombinedLocationWorker(this.field_9236));
                this.method_7019(var2);
            } else if (this.field_9237 === AssetWorkerMessage2.TEXTURE_ATLASES) {
                const var3 = this.field_9236.g2();
                const var4 = (
                    TextureAtlasesInfo as ((arg0: { serialisedPacket: AssetTransferBuffer }) => TextureAtlasesInfo) &
                        typeof TextureAtlasesInfo
                )({ serialisedPacket: this.field_9236 });
                this.field_9233[var3]!.method_6988(var4);
                this.method_7019(var3);
            } else {
                throw new Error('2713 ' + this.field_9237);
            }

            this.field_9237 = undefined;
            this.field_9238 = undefined;
        }
    }

    // 822 obf: g.run.a._nww
    method_7018(arg0: number, arg1: BuildModelWorker | BuildCombinedLocationWorker): void {
        this.field_9233[arg0] = arg1;
    }

    // 822 obf: g.run.a._nwx
    method_7019(arg0: number): undefined;
    method_7019(this: runAInstance, arg0: number): undefined {
        const var1 = this.field_9233[arg0];
        const var2 = (var1!.service as (arg0: runAInstance, arg1: number) => boolean | null)(this, arg0);
        if (var2 === null) {
            return;
        } else if (var2 === undefined) {
            this.field_9236.p1(AssetWorkerMessage2.ERROR);
            this.field_9236.p4(2);
            this.field_9236.p2(arg0);
            this.field_9233[arg0] = undefined;
            return;
        } else {
            this.field_9236.method_7002();
            this.field_9236.p1(AssetWorkerMessage2.COMPLETE);
            this.field_9236.method_7004(4);
            const var3 = this.field_9236.method_7003();
            this.field_9236.p2(arg0);
            var1!.serializeForTransfer(this.field_9236);
            const var4 = this.field_9236.method_7003() - var3;
            this.field_9236.method_7004(-(var4 + 4));
            this.field_9236.p4(var4);
            this.field_9236.method_7004(var4);
            this.field_9236.method_7005();
            this.field_9233[arg0] = undefined;
            return;
        }
    }

    // 822 obf: g.run.a._btp
    method_7013(arg0: number[], arg1: number): void {
        this.field_9236.p1(AssetWorkerMessage2.TEXTURE_ATLASES);
        this.field_9236.p4(4 + 2 * arg0.length);
        this.field_9236.p2(arg1);
        this.field_9236.p2(arg0.length);
        for (let var1 = 0; var1 < arg0.length; var1++) {
            this.field_9236.p2(arg0[var1]);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: g.run.b
method_7294 = (): void => {
    field_9798.method_7014();
};

// 822 obf: g.run.c
field_9798 = new runAInstanceImpl();

// 822 obf: g.run
export const run = undefined;
