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

// 854 obf: g.run.a
type runAInstance = runAInstanceImpl;
// 854 obf: g.run.b
let method_7278: () => void;

BufferHeap.init(0xa00000);
// 854 obf: g.run.c
let field_9777: runAInstance;
// 854 obf: g.run.postMessage
self.postMessage = BrowserRuntime.method_6402(self, 'postMessage');

// 854 obf: g.run.onmessage
(self.onmessage as
    | typeof self.onmessage
    | ((arg0: {
          // 854 obf: g.data
          data: {
              messageType: number;
              materialSnapshot: unknown;
              textureFloatSupported: unknown;
              billboardSnapshot: unknown;
              particleSnapshot: unknown;
              textureAtlasSettings: unknown;
          };
          // 854 obf: g._dyd
          messageType: string;
      }) => void)) = (arg0: {
    // 854 obf: g.data
    data: {
        messageType: number;
        materialSnapshot: unknown;
        textureFloatSupported: unknown;
        billboardSnapshot: unknown;
        particleSnapshot: unknown;
        textureAtlasSettings: unknown;
    };
    // 854 obf: g._dyd
    messageType: string;
}): void => {
    field_9777.method_7000(arg0);
};

// 854 obf: g.console.log
(console as typeof console & { log: (arg0: string) => void }).log = (arg0: string): void => {
    if (field_9777 !== undefined) {
        field_9777.log(arg0);
    }
};

// 854 obf: g.console._nwd
(console as typeof console & { method_6999: (arg0: string) => void }).method_6999 = (arg0: string): void => {
    if (field_9777 !== undefined) {
        field_9777.method_6999(arg0);
    }
};

// 854 obf: g.console.error
(console as typeof console & { error: (arg0: string) => void }).error = (arg0: string): void => {
    if (field_9777 !== undefined) {
        field_9777.method_6999(arg0);
    }
};
// 854 obf: g.run.a
class runAInstanceImpl {
    // 854 obf: g.run.a._nwe
    field_9212!: (BuildModelWorker | BuildCombinedLocationWorker | undefined)[];
    // 854 obf: g.run.a._nwg
    private readonly field_9213: number;
    // 854 obf: g.run.a._nwi
    private field_9214: number;
    // 854 obf: g.run.a._nwj
    private readonly field_9215: AssetTransferBuffer;
    // 854 obf: g.run.a._nwl
    private field_9216: number | undefined;
    // 854 obf: g.run.a._nwn
    private field_9217: number | undefined;
    // 854 obf: g.run.a._nwp
    private readonly field_9218: string[];
    // 854 obf: g.run.a._nwr
    private field_9219: number;

    // 854 obf: g.run.a.<init>
    constructor() {
        (this.field_9212 as
            | (BuildCombinedLocationWorker | BuildModelWorker | undefined)[]
            | Record<number, BuildCombinedLocationWorker | BuildModelWorker | undefined>) = {};
        this.field_9213 = Date.now();
        this.field_9214 = 0;
        this.field_9215 = new AssetTransferBuffer((arg0: unknown): void => {
            (self.postMessage as ((arg0_2: typeof arg0, arg1: unknown[]) => void) & typeof self.postMessage)(arg0, [arg0]);
        });
        this.field_9216 = undefined;
        this.field_9217 = undefined;
        this.field_9218 = new Array<string>(20);
        this.field_9219 = 0;
        setInterval(method_7278, 20);
    }

    // 854 obf: g.run.a._nws
    method_6998(): void {
        if (Date.now() - this.field_9213 > 1e3) {
            for (let var1 = 0; var1 < this.field_9219; var1++) {
                let var2 = this.field_9218[var1];
                if ((typeof var2 as string | typeof String) !== String) {
                    var2 = String(var2);
                }
                this.field_9215.p1(AssetWorkerMessage2.LOG);
                this.field_9215.p4(AssetTransferBuffer.sizejstr(var2));
                this.field_9215.pjstr(var2);
            }
        }
        this.field_9219 = 0;
        this.method_7001();
        this.field_9215.service();
        this.field_9215.method_6982();
    }

    // 854 obf: g.run.a.log
    log(arg0: string): void {
        this.field_9218[this.field_9219++] = arg0;
    }

    // 854 obf: g.run.a._nwd
    method_6999(arg0: string): void {
        this.field_9218[this.field_9219++] = arg0;
    }

    // 854 obf: g.run.a._nwt
    method_7000(arg0: {
        // 854 obf: g.data
        data: {
            messageType: number;
            materialSnapshot: unknown;
            textureFloatSupported: unknown;
            billboardSnapshot: unknown;
            particleSnapshot: unknown;
            textureAtlasSettings: unknown;
        };
        // 854 obf: g._dyd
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
                this.field_9214++;
            } else if (arg0.data.messageType === AssetWorkerMessage2.BILLBOARDS) {
                BillboardManager.init(
                    arg0.data.billboardSnapshot as {
                        js5ResourceProvider: unknown;
                        configBillboardJs5: unknown;
                        field_8961: unknown;
                        billboardCount: number;
                        billboardTypes: unknown;
                    }
                );
                this.field_9214++;
            } else if (arg0.data.messageType === AssetWorkerMessage2.PARTICLES) {
                ParticleManager.init(
                    arg0.data.particleSnapshot as {
                        js5ResourceProvider: unknown;
                        configParticleJs5: unknown;
                        field_9039: unknown;
                        field_9040: unknown;
                        field_9041: number;
                        emitterCount: number;
                        emitterTemplates: unknown;
                        effectorCount: number;
                        effectorTemplates: unknown;
                    }
                );
                this.field_9214++;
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
                this.field_9214++;
            } else {
                throw new Error('2712 ' + arg0.messageType);
            }

            return;
        }
        this.field_9215.method_6984(arg0.data);
    }

    // 854 obf: g.run.a._nwv
    method_7001(): undefined {
        if (this.field_9214 < 4) {
            return;
        }
        while (true) {
            if (this.field_9216 === undefined) {
                if (!this.field_9215.method_6985(5)) {
                    break;
                }
                this.field_9216 = this.field_9215.g1();
                this.field_9217 = this.field_9215.g4();
            }
            if (!this.field_9215.method_6985(this.field_9217!)) {
                break;
            }
            if (this.field_9216 === AssetWorkerMessage2.BUILD_MODEL) {
                const var1 = this.field_9215.g2();
                this.method_7002(var1, new BuildModelWorker(this.field_9215));
                this.method_7003(var1);
            } else if (this.field_9216 === AssetWorkerMessage2.BUILD_COMBINED_LOCATION) {
                const var2 = this.field_9215.g2();
                this.method_7002(var2, new BuildCombinedLocationWorker(this.field_9215));
                this.method_7003(var2);
            } else if (this.field_9216 === AssetWorkerMessage2.TEXTURE_ATLASES) {
                const var3 = this.field_9215.g2();
                const var4 = (
                    TextureAtlasesInfo as ((arg0: { serialisedPacket: AssetTransferBuffer }) => TextureAtlasesInfo) &
                        typeof TextureAtlasesInfo
                )({ serialisedPacket: this.field_9215 });
                this.field_9212[var3]!.method_6972(var4);
                this.method_7003(var3);
            } else {
                throw new Error('2713 ' + this.field_9216);
            }

            this.field_9216 = undefined;
            this.field_9217 = undefined;
        }
    }

    // 854 obf: g.run.a._nww
    method_7002(arg0: number, arg1: BuildModelWorker | BuildCombinedLocationWorker): void {
        this.field_9212[arg0] = arg1;
    }

    // 854 obf: g.run.a._nwx
    method_7003(arg0: number): undefined;
    method_7003(this: runAInstance, arg0: number): undefined {
        const var1 = this.field_9212[arg0];
        const var2 = (var1!.service as (arg0: runAInstance, arg1: number) => boolean | null)(this, arg0);
        if (var2 === null) {
            return;
        } else if (var2 === undefined) {
            this.field_9215.p1(AssetWorkerMessage2.ERROR);
            this.field_9215.p4(2);
            this.field_9215.p2(arg0);
            this.field_9212[arg0] = undefined;
            return;
        } else {
            this.field_9215.method_6986();
            this.field_9215.p1(AssetWorkerMessage2.COMPLETE);
            this.field_9215.method_6988(4);
            const var3 = this.field_9215.method_6987();
            this.field_9215.p2(arg0);
            var1!.serializeForTransfer(this.field_9215);
            const var4 = this.field_9215.method_6987() - var3;
            this.field_9215.method_6988(-(var4 + 4));
            this.field_9215.p4(var4);
            this.field_9215.method_6988(var4);
            this.field_9215.method_6989();
            this.field_9212[arg0] = undefined;
            return;
        }
    }

    // 854 obf: g.run.a._btp
    method_6997(arg0: number[], arg1: number): void {
        this.field_9215.p1(AssetWorkerMessage2.TEXTURE_ATLASES);
        this.field_9215.p4(4 + 2 * arg0.length);
        this.field_9215.p2(arg1);
        this.field_9215.p2(arg0.length);
        for (let var1 = 0; var1 < arg0.length; var1++) {
            this.field_9215.p2(arg0[var1]);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: g.run.b
method_7278 = (): void => {
    field_9777.method_6998();
};

// 854 obf: g.run.c
field_9777 = new runAInstanceImpl();

// 854 obf: g.run
export const run = undefined;
