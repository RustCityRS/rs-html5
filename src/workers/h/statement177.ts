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

// 855 obf: h.run.a
type runAInstance = runAInstanceImpl;
// 855 obf: h.run.b
let method_7281: () => void;

BufferHeap.init(0xa00000);
// 855 obf: h.run.c
let field_9771: runAInstance;
// 855 obf: h.run.postMessage
self.postMessage = BrowserRuntime.method_6407(self, 'postMessage');

// 855 obf: h.run.onmessage
(self.onmessage as
    | typeof self.onmessage
    | ((arg0: {
          // 855 obf: h.data
          data: {
              messageType: number;
              materialSnapshot: unknown;
              textureFloatSupported: unknown;
              billboardSnapshot: unknown;
              particleSnapshot: unknown;
              textureAtlasSettings: unknown;
          };
          // 855 obf: h._dxo
          messageType: string;
      }) => void)) = (arg0: {
    // 855 obf: h.data
    data: {
        messageType: number;
        materialSnapshot: unknown;
        textureFloatSupported: unknown;
        billboardSnapshot: unknown;
        particleSnapshot: unknown;
        textureAtlasSettings: unknown;
    };
    // 855 obf: h._dxo
    messageType: string;
}): void => {
    field_9771.method_7003(arg0);
};

// 855 obf: h.console.log
(console as typeof console & { log: (arg0: string) => void }).log = (arg0: string): void => {
    if (field_9771 !== undefined) {
        field_9771.log(arg0);
    }
};

// 855 obf: h.console._nwd
(console as typeof console & { method_7002: (arg0: string) => void }).method_7002 = (arg0: string): void => {
    if (field_9771 !== undefined) {
        field_9771.method_7002(arg0);
    }
};

// 855 obf: h.console.error
(console as typeof console & { error: (arg0: string) => void }).error = (arg0: string): void => {
    if (field_9771 !== undefined) {
        field_9771.method_7002(arg0);
    }
};
// 855 obf: h.run.a
class runAInstanceImpl {
    // 855 obf: h.run.a._nwe
    field_9206!: (BuildModelWorker | BuildCombinedLocationWorker | undefined)[];
    // 855 obf: h.run.a._nwg
    private readonly field_9207: number;
    // 855 obf: h.run.a._nwi
    private field_9208: number;
    // 855 obf: h.run.a._nwj
    private readonly field_9209: AssetTransferBuffer;
    // 855 obf: h.run.a._nwl
    private field_9210: number | undefined;
    // 855 obf: h.run.a._nwn
    private field_9211: number | undefined;
    // 855 obf: h.run.a._nwp
    private readonly field_9212: string[];
    // 855 obf: h.run.a._nwr
    private field_9213: number;

    // 855 obf: h.run.a.<init>
    constructor() {
        (this.field_9206 as
            | (BuildCombinedLocationWorker | BuildModelWorker | undefined)[]
            | Record<number, BuildCombinedLocationWorker | BuildModelWorker | undefined>) = {};
        this.field_9207 = Date.now();
        this.field_9208 = 0;
        this.field_9209 = new AssetTransferBuffer((arg0: unknown): void => {
            (self.postMessage as ((arg0_2: typeof arg0, arg1: unknown[]) => void) & typeof self.postMessage)(arg0, [arg0]);
        });
        this.field_9210 = undefined;
        this.field_9211 = undefined;
        this.field_9212 = new Array<string>(20);
        this.field_9213 = 0;
        setInterval(method_7281, 20);
    }

    // 855 obf: h.run.a._nws
    method_7001(): void {
        if (Date.now() - this.field_9207 > 1e3) {
            for (let var1 = 0; var1 < this.field_9213; var1++) {
                let var2 = this.field_9212[var1];
                if ((typeof var2 as string | typeof String) !== String) {
                    var2 = String(var2);
                }
                this.field_9209.p1(AssetWorkerMessage2.LOG);
                this.field_9209.p4(AssetTransferBuffer.sizejstr(var2));
                this.field_9209.pjstr(var2);
            }
        }
        this.field_9213 = 0;
        this.method_7004();
        this.field_9209.service();
        this.field_9209.method_6985();
    }

    // 855 obf: h.run.a.log
    log(arg0: string): void {
        this.field_9212[this.field_9213++] = arg0;
    }

    // 855 obf: h.run.a._nwd
    method_7002(arg0: string): void {
        this.field_9212[this.field_9213++] = arg0;
    }

    // 855 obf: h.run.a._nwt
    method_7003(arg0: {
        // 855 obf: h.data
        data: {
            messageType: number;
            materialSnapshot: unknown;
            textureFloatSupported: unknown;
            billboardSnapshot: unknown;
            particleSnapshot: unknown;
            textureAtlasSettings: unknown;
        };
        // 855 obf: h._dxo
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
                this.field_9208++;
            } else if (arg0.data.messageType === AssetWorkerMessage2.BILLBOARDS) {
                BillboardManager.init(
                    arg0.data.billboardSnapshot as {
                        js5ResourceProvider: unknown;
                        configBillboardJs5: unknown;
                        field_8955: unknown;
                        billboardCount: number;
                        billboardTypes: unknown;
                    }
                );
                this.field_9208++;
            } else if (arg0.data.messageType === AssetWorkerMessage2.PARTICLES) {
                ParticleManager.init(
                    arg0.data.particleSnapshot as {
                        js5ResourceProvider: unknown;
                        configParticleJs5: unknown;
                        field_9033: unknown;
                        field_9034: unknown;
                        field_9035: number;
                        emitterCount: number;
                        emitterTemplates: unknown;
                        effectorCount: number;
                        effectorTemplates: unknown;
                    }
                );
                this.field_9208++;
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
                this.field_9208++;
            } else {
                throw new Error('2712 ' + arg0.messageType);
            }

            return;
        }
        this.field_9209.method_6987(arg0.data);
    }

    // 855 obf: h.run.a._nwv
    method_7004(): undefined {
        if (this.field_9208 < 4) {
            return;
        }
        while (true) {
            if (this.field_9210 === undefined) {
                if (!this.field_9209.method_6988(5)) {
                    break;
                }
                this.field_9210 = this.field_9209.g1();
                this.field_9211 = this.field_9209.g4();
            }
            if (!this.field_9209.method_6988(this.field_9211!)) {
                break;
            }
            if (this.field_9210 === AssetWorkerMessage2.BUILD_MODEL) {
                const var1 = this.field_9209.g2();
                this.method_7005(var1, new BuildModelWorker(this.field_9209));
                this.method_7006(var1);
            } else if (this.field_9210 === AssetWorkerMessage2.BUILD_COMBINED_LOCATION) {
                const var2 = this.field_9209.g2();
                this.method_7005(var2, new BuildCombinedLocationWorker(this.field_9209));
                this.method_7006(var2);
            } else if (this.field_9210 === AssetWorkerMessage2.TEXTURE_ATLASES) {
                const var3 = this.field_9209.g2();
                const var4 = (
                    TextureAtlasesInfo as ((arg0: { serialisedPacket: AssetTransferBuffer }) => TextureAtlasesInfo) &
                        typeof TextureAtlasesInfo
                )({ serialisedPacket: this.field_9209 });
                this.field_9206[var3]!.method_6975(var4);
                this.method_7006(var3);
            } else {
                throw new Error('2713 ' + this.field_9210);
            }

            this.field_9210 = undefined;
            this.field_9211 = undefined;
        }
    }

    // 855 obf: h.run.a._nww
    method_7005(arg0: number, arg1: BuildModelWorker | BuildCombinedLocationWorker): void {
        this.field_9206[arg0] = arg1;
    }

    // 855 obf: h.run.a._nwx
    method_7006(arg0: number): undefined;
    method_7006(this: runAInstance, arg0: number): undefined {
        const var1 = this.field_9206[arg0];
        const var2 = (var1!.service as (arg0: runAInstance, arg1: number) => boolean | null)(this, arg0);
        if (var2 === null) {
            return;
        } else if (var2 === undefined) {
            this.field_9209.p1(AssetWorkerMessage2.ERROR);
            this.field_9209.p4(2);
            this.field_9209.p2(arg0);
            this.field_9206[arg0] = undefined;
            return;
        } else {
            this.field_9209.method_6989();
            this.field_9209.p1(AssetWorkerMessage2.COMPLETE);
            this.field_9209.method_6991(4);
            const var3 = this.field_9209.method_6990();
            this.field_9209.p2(arg0);
            var1!.serializeForTransfer(this.field_9209);
            const var4 = this.field_9209.method_6990() - var3;
            this.field_9209.method_6991(-(var4 + 4));
            this.field_9209.p4(var4);
            this.field_9209.method_6991(var4);
            this.field_9209.method_6992();
            this.field_9206[arg0] = undefined;
            return;
        }
    }

    // 855 obf: h.run.a._btp
    method_7000(arg0: number[], arg1: number): void {
        this.field_9209.p1(AssetWorkerMessage2.TEXTURE_ATLASES);
        this.field_9209.p4(4 + 2 * arg0.length);
        this.field_9209.p2(arg1);
        this.field_9209.p2(arg0.length);
        for (let var1 = 0; var1 < arg0.length; var1++) {
            this.field_9209.p2(arg0[var1]);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: h.run.b
method_7281 = (): void => {
    field_9771.method_7001();
};

// 855 obf: h.run.c
field_9771 = new runAInstanceImpl();

// 855 obf: h.run
export const run = undefined;
