import { Packet } from '../../../../../bytepacking/Packet';
import { Model } from '../../../../../graphics/runetek5/model/Model';
import { TextureAtlasesInfo } from '../../../../../graphics/runetek7/materials/textures/TextureAtlasesInfo';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { ModelRaw_ } from '../../../../../graphics/runetek7/model/ModelRaw';
import { BillboardManager } from '../../../../../graphics/runetek7/model/billboards/BillboardManager';

// Candidate method: _dqk = serializeForTransfer

// 789 obf: bootstrap.blj
export class BuildModelWorker {
    // 789 obf: bootstrap.blj._nca
    field_3113!: boolean;
    // 789 obf: bootstrap.blj._iso
    modelData!: ArrayBuffer[];
    // 789 obf: bootstrap.blj._ncb
    mirror!: boolean;
    // 789 obf: bootstrap.blj._isw
    recol_s!: Uint32Array;
    // 789 obf: bootstrap.blj._gec
    recol_d!: Uint32Array;
    // 789 obf: bootstrap.blj._isx
    retextureFrom!: Uint32Array;
    // 789 obf: bootstrap.blj._gee
    retextureTo!: Uint32Array;
    // 789 obf: bootstrap.blj.resize
    resize!: Float32Array;
    // 789 obf: bootstrap.blj._isy
    faceAmbient!: number;
    // 789 obf: bootstrap.blj._no
    sourceModel: Model | null;
    // 789 obf: bootstrap.blj._hti
    private field_3114: boolean;
    // 789 obf: bootstrap.blj._bnm
    textureAtlasesInfo: TextureAtlasesInfo | null;
    // 789 obf: bootstrap.blj._nj
    renderModel: ModelRT7 | null;
    // 789 obf: bootstrap.blj.name
    name!: string;

    // 789 obf: bootstrap.blj.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._ivn
        g1: () => number;

        // 789 obf: bootstrap._ivq
        method_46: () => number;

        // 789 obf: bootstrap._ivr
        method_292: () => number;

        // 789 obf: bootstrap._ivt
        g4: () => number;

        // 789 obf: bootstrap._iwu
        method_308: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }) {
        this.sourceModel = null;
        this.field_3114 = false;
        this.textureAtlasesInfo = null;
        this.renderModel = null;
        this.method_2687(arg0);
    }

    // 789 obf: bootstrap.blj._nby
    method_2687(arg0: {
        // 789 obf: bootstrap._ivn
        g1: () => number;

        // 789 obf: bootstrap._ivq
        method_46: () => number;

        // 789 obf: bootstrap._ivr
        method_292: () => number;

        // 789 obf: bootstrap._ivt
        g4: () => number;

        // 789 obf: bootstrap._iwu
        method_308: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): void {
        this.field_3113 = arg0.g1() === 1;
        this.mirror = arg0.g1() === 1;
        const var1 = arg0.g1();
        if (var1 > 0) {
            this.recol_s = new Uint32Array(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.recol_s[var2] = arg0.method_46();
            }
        }
        const var3 = arg0.g1();
        if (var3 > 0) {
            this.recol_d = new Uint32Array(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.recol_d[var4] = arg0.method_46();
            }
        }
        const var5 = arg0.g1();
        if (var5 > 0) {
            this.retextureFrom = new Uint32Array(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                this.retextureFrom[var6] = arg0.method_46();
            }
        }
        const var7 = arg0.g1();
        if (var7 > 0) {
            this.retextureTo = new Uint32Array(var7);
            for (let var8 = 0; var8 < var7; var8++) {
                this.retextureTo[var8] = arg0.method_46();
            }
        }
        if (arg0.g1() === 1) {
            this.resize = new Float32Array(3);
            this.resize[0] = arg0.method_292();
            this.resize[1] = arg0.method_292();
            this.resize[2] = arg0.method_292();
        }
        this.faceAmbient = arg0.method_292();
        this.modelData = new Array<ArrayBuffer>(arg0.g1());
        for (let var9 = 0; var9 < this.modelData.length; var9++) {
            const var10 = arg0.g4();
            this.modelData[var9] = new ArrayBuffer(var10);
            arg0.method_308(this.modelData[var9], 0, var10);
        }
        {
            this.name = '';
        }
    }

    // 789 obf: bootstrap.blj._htg
    method_2688(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}

    // 789 obf: bootstrap.blj._htj
    method_2689(arg0: TextureAtlasesInfo | null, arg1?: unknown): void {
        this.textureAtlasesInfo = arg0;
        this.field_3114 = false;
    }

    // 789 obf: bootstrap.blj._ph
    method_138(arg0: { method_2690: (arg0: { length: number }, arg1: unknown) => unknown }, arg1: unknown): boolean | null {
        let var1: ModelRaw_ | Model;

        if (this.sourceModel === null) {
            const var2 = new Array<Model>(0);
            let var3 = 0;
            for (let var4 = 0; var4 < this.modelData.length; var4++) {
                const var5 = new Packet(undefined, this.modelData[var4]);
                const var6 = var5.g1();
                var5.setPos(0);

                if (var6 === HillChange.field_565) {
                    var1 = new Model(var5);
                    if (var1.method_1470() < 13) {
                        var1.method_1474(2);
                    }
                } else if (var6 === HillChange.field_566) {
                    var1 = ModelRaw_({
                        data: var5
                    });
                } else {
                    throw new Error('971 ' + var6 + '971 ' + this.modelData.length);
                }

                (var2.push as ((arg0: typeof var1) => number) & typeof var2.push)(var1);
                var3++;
            }
            if (var2.length === 1) {
                this.sourceModel = var2[0];
            } else if (var2[0].method_402() === HillChange.field_565) {
                this.sourceModel = new Model(undefined, var2);
            } else {
                (this.sourceModel as Model | ModelRaw_ | null) = (
                    ModelRaw_ as ((arg0: { field_567: Model[] }) => ModelRaw_) & typeof ModelRaw_
                )({
                    field_567: var2
                });
            }

            if (this.mirror) {
                this.sourceModel!.method_1475();
            }
            if (this.recol_s !== undefined && this.recol_s !== undefined) {
                this.sourceModel!.method_1476(this.recol_s, this.recol_d);
            }
            if (this.retextureFrom !== undefined && this.retextureFrom !== undefined) {
                this.sourceModel!.method_1478(this.retextureFrom, this.retextureTo);
            }
            if (this.faceAmbient !== undefined) {
                this.sourceModel!.method_1479(this.faceAmbient);
            }
            if (this.resize !== undefined) {
                this.sourceModel!.scale(this.resize[0] / 128, this.resize[1] / 128, this.resize[2] / 128);
            }
        }
        if (this.textureAtlasesInfo === null) {
            const var7 = (this.sourceModel!.method_401 as (arg0: typeof BillboardManager) => number[])(BillboardManager);
            if (var7.length > 0) {
                if (!this.field_3114) {
                    this.textureAtlasesInfo = arg0.method_2690(var7, arg1) as TextureAtlasesInfo | null;
                    this.field_3114 = true;
                }
                return null;
            } else {
                this.textureAtlasesInfo = (
                    TextureAtlasesInfo as ((arg0: { empty: boolean }) => TextureAtlasesInfo) & typeof TextureAtlasesInfo
                )({ empty: true });
            }
        }
        if (this.sourceModel!.method_402() === HillChange.field_565) {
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

    // 789 obf: bootstrap.blj._dqk
    method_2678(arg0: { method_187: (arg0: number) => void }): void {
        (this.renderModel!.method_209 as (arg0_2: typeof arg0) => void)(arg0);
        if (this.field_3113) {
            arg0.method_187(1);
            (this.sourceModel!.method_209 as (arg0_2: typeof arg0) => void)(arg0);
        } else {
            arg0.method_187(0);
        }
    }

    // 789 obf: bootstrap.blj.tidyup
    tidyup(): void {
        this.renderModel!.method_135();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
