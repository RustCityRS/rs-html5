import { Packet } from '../../../../../bytepacking/Packet';
import { Model } from '../../../../../graphics/runetek5/model/Model';
import { TextureAtlasesInfo } from '../../../../../graphics/runetek7/materials/textures/TextureAtlasesInfo';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { ModelRaw_ } from '../../../../../graphics/runetek7/model/ModelRaw';
import { BillboardManager } from '../../../../../graphics/runetek7/model/billboards/BillboardManager';

// 858 obf: bootstrap.bsv
export class BuildModelWorker {
    // 858 obf: bootstrap.bsv._noa
    field_2311!: boolean;
    // 858 obf: bootstrap.bsv._jbi
    modelData!: ArrayBuffer[];
    // 858 obf: bootstrap.bsv._nob
    mirror!: boolean;
    // 858 obf: bootstrap.bsv._jbo
    recol_s!: Uint32Array;
    // 858 obf: bootstrap.bsv._geo
    recol_d!: Uint32Array;
    // 858 obf: bootstrap.bsv._jbp
    retextureFrom!: Uint32Array;
    // 858 obf: bootstrap.bsv._geq
    retextureTo!: Uint32Array;
    // 858 obf: bootstrap.bsv.resize
    resize!: Float32Array;
    // 858 obf: bootstrap.bsv._jbq
    faceAmbient!: number;
    // 858 obf: bootstrap.bsv._no
    sourceModel: Model | null;
    // 858 obf: bootstrap.bsv._ibk
    private field_2312: boolean;
    // 858 obf: bootstrap.bsv._bol
    textureAtlasesInfo: TextureAtlasesInfo | null;
    // 858 obf: bootstrap.bsv._nk
    renderModel: ModelRT7 | null;
    // 858 obf: bootstrap.bsv.name
    name!: string;

    // 858 obf: bootstrap.bsv.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._jed
        g1: () => number;

        // 858 obf: bootstrap._jeg
        g2: () => number;

        // 858 obf: bootstrap._jei
        g2s: () => number;

        // 858 obf: bootstrap._jel
        g4: () => number;

        // 858 obf: bootstrap._jfl
        gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }) {
        this.sourceModel = null;
        this.field_2312 = false;
        this.textureAtlasesInfo = null;
        this.renderModel = null;
        this.method_1275(arg0);
    }

    // 858 obf: bootstrap.bsv._nnz
    method_1275(arg0: {
        // 858 obf: bootstrap._jed
        g1: () => number;

        // 858 obf: bootstrap._jeg
        g2: () => number;

        // 858 obf: bootstrap._jei
        g2s: () => number;

        // 858 obf: bootstrap._jel
        g4: () => number;

        // 858 obf: bootstrap._jfl
        gArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): void {
        this.field_2311 = arg0.g1() === 1;
        this.mirror = arg0.g1() === 1;
        const var1 = arg0.g1();
        if (var1 > 0) {
            this.recol_s = new Uint32Array(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.recol_s[var2] = arg0.g2();
            }
        }
        const var3 = arg0.g1();
        if (var3 > 0) {
            this.recol_d = new Uint32Array(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.recol_d[var4] = arg0.g2();
            }
        }
        const var5 = arg0.g1();
        if (var5 > 0) {
            this.retextureFrom = new Uint32Array(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                this.retextureFrom[var6] = arg0.g2();
            }
        }
        const var7 = arg0.g1();
        if (var7 > 0) {
            this.retextureTo = new Uint32Array(var7);
            for (let var8 = 0; var8 < var7; var8++) {
                this.retextureTo[var8] = arg0.g2();
            }
        }
        if (arg0.g1() === 1) {
            this.resize = new Float32Array(3);
            this.resize[0] = arg0.g2s();
            this.resize[1] = arg0.g2s();
            this.resize[2] = arg0.g2s();
        }
        this.faceAmbient = arg0.g2s();
        this.modelData = new Array<ArrayBuffer>(arg0.g1());
        for (let var9 = 0; var9 < this.modelData.length; var9++) {
            const var10 = arg0.g4();
            this.modelData[var9] = new ArrayBuffer(var10);
            arg0.gArrayBuffer(this.modelData[var9], 0, var10);
        }
        {
            this.name = '';
        }
    }

    // 858 obf: bootstrap.bsv._ibj
    method_1276(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}

    // 858 obf: bootstrap.bsv._ibm
    method_1277(arg0: TextureAtlasesInfo | null, arg1?: unknown): void {
        this.textureAtlasesInfo = arg0;
        this.field_2312 = false;
    }

    // 858 obf: bootstrap.bsv._pk
    service(arg0: { method_2620: (arg0: { length: number }, arg1: unknown) => unknown }, arg1: unknown): boolean | null {
        let var1: ModelRaw_ | Model;

        if (this.sourceModel === null) {
            const var2 = new Array<Model>(0);
            let var3 = 0;
            for (let var4 = 0; var4 < this.modelData.length; var4++) {
                const var5 = new Packet(undefined, this.modelData[var4]);
                const var6 = var5.g1();
                var5.setPos(0);

                if (var6 === HillChange.field_398) {
                    var1 = new Model(var5);
                    if (var1.getModelVersion() < 13) {
                        var1.scaleByPowerOfTwo(2);
                    }
                } else if (var6 === HillChange.field_399) {
                    var1 = ModelRaw_({
                        data: var5
                    });
                } else {
                    throw new Error('1409 ' + var6 + '1409 ' + this.modelData.length);
                }

                (var2.push as ((arg0: typeof var1) => number) & typeof var2.push)(var1);
                var3++;
            }
            if (var2.length === 1) {
                this.sourceModel = var2[0];
            } else if (var2[0].method_566() === HillChange.field_398) {
                this.sourceModel = new Model(undefined, var2);
            } else {
                (this.sourceModel as Model | ModelRaw_ | null) = (
                    ModelRaw_ as ((arg0: { field_570: Model[] }) => ModelRaw_) & typeof ModelRaw_
                )({
                    field_570: var2
                });
            }

            if (this.mirror) {
                this.sourceModel!.method_1197();
            }
            if (this.recol_s !== undefined && this.recol_d !== undefined) {
                this.sourceModel!.recolour(this.recol_s, this.recol_d);
            }
            if (this.retextureFrom !== undefined && this.retextureTo !== undefined) {
                this.sourceModel!.retexture(this.retextureFrom, this.retextureTo);
            }
            if (this.faceAmbient !== undefined) {
                this.sourceModel!.method_1200(this.faceAmbient);
            }
            if (this.resize !== undefined) {
                this.sourceModel!.scale(this.resize[0] / 128, this.resize[1] / 128, this.resize[2] / 128);
            }
        }
        if (this.textureAtlasesInfo === null) {
            const var7 = (this.sourceModel!.method_531 as (arg0: typeof BillboardManager) => number[])(BillboardManager);
            if (var7.length > 0) {
                if (!this.field_2312) {
                    this.textureAtlasesInfo = arg0.method_2620(var7, arg1) as TextureAtlasesInfo | null;
                    this.field_2312 = true;
                }
                return null;
            } else {
                this.textureAtlasesInfo = (
                    TextureAtlasesInfo as ((arg0: { empty: boolean }) => TextureAtlasesInfo) & typeof TextureAtlasesInfo
                )({ empty: true });
            }
        }
        if (this.sourceModel!.method_566() === HillChange.field_398) {
            this.renderModel = new (
                ModelRT7 as (new (arg0: Model | null, arg1: undefined, arg2: undefined, arg3: TextureAtlasesInfo) => ModelRT7) &
                    typeof ModelRT7
            )(this.sourceModel, undefined, undefined, this.textureAtlasesInfo);
        } else {
            this.renderModel = new (
                ModelRT7 as (new (arg0: undefined, arg1: Model | null, arg2: undefined, arg3: TextureAtlasesInfo) => ModelRT7) &
                    typeof ModelRT7
            )(undefined, this.sourceModel, undefined, this.textureAtlasesInfo);
        }
        return true;
    }

    // 858 obf: bootstrap.bsv._dpw
    serializeForTransfer(arg0: { p1: (arg0: number) => void }): void {
        (this.renderModel!.serializeToPacket as (arg0_2: typeof arg0) => void)(arg0);
        if (this.field_2311) {
            arg0.p1(1);
            (this.sourceModel!.serializeToPacket as (arg0_2: typeof arg0) => void)(arg0);
        } else {
            arg0.p1(0);
        }
    }

    // 858 obf: bootstrap.bsv.tidyup
    tidyup(): void {
        this.renderModel!.destroy();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
