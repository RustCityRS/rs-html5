import { Packet } from '../../../../../bytepacking/Packet';
import { Model } from '../../../../../graphics/runetek5/model/Model';
import { TextureAtlasesInfo } from '../../../../../graphics/runetek7/materials/textures/TextureAtlasesInfo';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { ModelRaw_ } from '../../../../../graphics/runetek7/model/ModelRaw';
import { BillboardManager } from '../../../../../graphics/runetek7/model/billboards/BillboardManager';

// Candidate method: _dqb = serializeForTransfer

// 780 obf: bootstrap.yx
export class BuildModelWorker {
    // 780 obf: bootstrap.yx._mux
    field_2583!: boolean;
    // 780 obf: bootstrap.yx._iqm
    modelData!: ArrayBuffer[];
    // 780 obf: bootstrap.yx._muz
    mirror!: boolean;
    // 780 obf: bootstrap.yx._iqu
    recol_s!: Uint32Array;
    // 780 obf: bootstrap.yx._gat
    recol_d!: Uint32Array;
    // 780 obf: bootstrap.yx._iqv
    retextureFrom!: Uint32Array;
    // 780 obf: bootstrap.yx._gau
    retextureTo!: Uint32Array;
    // 780 obf: bootstrap.yx.resize
    resize!: Float32Array;
    // 780 obf: bootstrap.yx._iqw
    faceAmbient!: number;
    // 780 obf: bootstrap.yx._nc
    sourceModel: Model | null;
    // 780 obf: bootstrap.yx._hro
    private field_2584: boolean;
    // 780 obf: bootstrap.yx._bnw
    textureAtlasesInfo: TextureAtlasesInfo | null;
    // 780 obf: bootstrap.yx._mz
    renderModel: ModelRT7 | null;
    // 780 obf: bootstrap.yx.name
    name!: string;

    // 780 obf: bootstrap.yx.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._itl
        g1: () => number;

        // 780 obf: bootstrap._ito
        method_69: () => number;

        // 780 obf: bootstrap._itq
        method_302: () => number;

        // 780 obf: bootstrap._itu
        g4: () => number;

        // 780 obf: bootstrap._iuu
        method_318: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }) {
        this.sourceModel = null;
        this.field_2584 = false;
        this.textureAtlasesInfo = null;
        this.renderModel = null;
        this.method_1910(arg0);
    }

    // 780 obf: bootstrap.yx._muw
    method_1910(arg0: {
        // 780 obf: bootstrap._itl
        g1: () => number;

        // 780 obf: bootstrap._ito
        method_69: () => number;

        // 780 obf: bootstrap._itq
        method_302: () => number;

        // 780 obf: bootstrap._itu
        g4: () => number;

        // 780 obf: bootstrap._iuu
        method_318: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): void {
        this.field_2583 = arg0.g1() === 1;
        this.mirror = arg0.g1() === 1;
        const var1 = arg0.g1();
        if (var1 > 0) {
            this.recol_s = new Uint32Array(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.recol_s[var2] = arg0.method_69();
            }
        }
        const var3 = arg0.g1();
        if (var3 > 0) {
            this.recol_d = new Uint32Array(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.recol_d[var4] = arg0.method_69();
            }
        }
        const var5 = arg0.g1();
        if (var5 > 0) {
            this.retextureFrom = new Uint32Array(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                this.retextureFrom[var6] = arg0.method_69();
            }
        }
        const var7 = arg0.g1();
        if (var7 > 0) {
            this.retextureTo = new Uint32Array(var7);
            for (let var8 = 0; var8 < var7; var8++) {
                this.retextureTo[var8] = arg0.method_69();
            }
        }
        if (arg0.g1() === 1) {
            this.resize = new Float32Array(3);
            this.resize[0] = arg0.method_302();
            this.resize[1] = arg0.method_302();
            this.resize[2] = arg0.method_302();
        }
        this.faceAmbient = arg0.method_302();
        this.modelData = new Array<ArrayBuffer>(arg0.g1());
        for (let var9 = 0; var9 < this.modelData.length; var9++) {
            const var10 = arg0.g4();
            this.modelData[var9] = new ArrayBuffer(var10);
            arg0.method_318(this.modelData[var9], 0, var10);
        }
        {
            this.name = '';
        }
    }

    // 780 obf: bootstrap.yx._hrn
    method_1911(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}

    // 780 obf: bootstrap.yx._hrq
    method_1912(arg0: TextureAtlasesInfo | null, arg1?: unknown): void {
        this.textureAtlasesInfo = arg0;
        this.field_2584 = false;
    }

    // 780 obf: bootstrap.yx._oy
    method_452(arg0: { method_1913: (arg0: { length: number }, arg1: unknown) => unknown }, arg1: unknown): boolean | null {
        let var1: ModelRaw_ | Model;

        if (this.sourceModel === null) {
            const var2 = new Array<Model>(0);
            let var3 = 0;
            for (let var4 = 0; var4 < this.modelData.length; var4++) {
                const var5 = new Packet(undefined, this.modelData[var4]);
                const var6 = var5.g1();
                var5.setPos(0);

                if (var6 === HillChange.field_1029) {
                    var1 = new Model(var5);
                    if (var1.method_1900() < 13) {
                        var1.method_1904(2);
                    }
                } else if (var6 === HillChange.field_1030) {
                    var1 = ModelRaw_({
                        data: var5
                    });
                } else {
                    throw new Error('1156 ' + var6 + '1156 ' + this.modelData.length);
                }

                (var2.push as ((arg0: typeof var1) => number) & typeof var2.push)(var1);
                var3++;
            }
            if (var2.length === 1) {
                this.sourceModel = var2[0];
            } else if (var2[0].method_878() === HillChange.field_1029) {
                this.sourceModel = new Model(undefined, var2);
            } else {
                (this.sourceModel as Model | ModelRaw_ | null) = (
                    ModelRaw_ as ((arg0: { field_1031: Model[] }) => ModelRaw_) & typeof ModelRaw_
                )({
                    field_1031: var2
                });
            }

            if (this.mirror) {
                this.sourceModel!.method_1905();
            }
            if (this.recol_s !== undefined && this.recol_s !== undefined) {
                this.sourceModel!.method_1906(this.recol_s, this.recol_d);
            }
            if (this.retextureFrom !== undefined && this.retextureFrom !== undefined) {
                this.sourceModel!.method_1908(this.retextureFrom, this.retextureTo);
            }
            if (this.faceAmbient !== undefined) {
                this.sourceModel!.method_1909(this.faceAmbient);
            }
            if (this.resize !== undefined) {
                this.sourceModel!.scale(this.resize[0] / 128, this.resize[1] / 128, this.resize[2] / 128);
            }
        }
        if (this.textureAtlasesInfo === null) {
            const var7 = (this.sourceModel!.method_877 as (arg0: typeof BillboardManager) => number[])(BillboardManager);
            if (var7.length > 0) {
                if (!this.field_2584) {
                    this.textureAtlasesInfo = arg0.method_1913(var7, arg1) as TextureAtlasesInfo | null;
                    this.field_2584 = true;
                }
                return null;
            } else {
                this.textureAtlasesInfo = (
                    TextureAtlasesInfo as ((arg0: { empty: boolean }) => TextureAtlasesInfo) & typeof TextureAtlasesInfo
                )({ empty: true });
            }
        }
        if (this.sourceModel!.method_878() === HillChange.field_1029) {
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

    // 780 obf: bootstrap.yx._dqb
    method_1866(arg0: { method_286: (arg0: number) => void }): void {
        (this.renderModel!.method_764 as (arg0_2: typeof arg0) => void)(arg0);
        if (this.field_2583) {
            arg0.method_286(1);
            (this.sourceModel!.method_764 as (arg0_2: typeof arg0) => void)(arg0);
        } else {
            arg0.method_286(0);
        }
    }

    // 780 obf: bootstrap.yx.tidyup
    tidyup(): void {
        this.renderModel!.method_607();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
