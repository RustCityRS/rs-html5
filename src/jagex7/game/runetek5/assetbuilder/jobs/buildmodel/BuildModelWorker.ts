import { Packet } from '../../../../../bytepacking/Packet';
import { Model } from '../../../../../graphics/runetek5/model/Model';
import { TextureAtlasesInfo } from '../../../../../graphics/runetek7/materials/textures/TextureAtlasesInfo';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { ModelRaw_ } from '../../../../../graphics/runetek7/model/ModelRaw';
import { BillboardManager } from '../../../../../graphics/runetek7/model/billboards/BillboardManager';

// Candidate method: _drz = serializeForTransfer

// 822 obf: bootstrap.po
export class BuildModelWorker {
    // 822 obf: bootstrap.po._njm
    field_3561!: boolean;
    // 822 obf: bootstrap.po._ixq
    modelData!: ArrayBuffer[];
    // 822 obf: bootstrap.po._njo
    mirror!: boolean;
    // 822 obf: bootstrap.po._ixy
    recol_s!: Uint32Array;
    // 822 obf: bootstrap.po._ggu
    recol_d!: Uint32Array;
    // 822 obf: bootstrap.po._ixz
    retextureFrom!: Uint32Array;
    // 822 obf: bootstrap.po._ggw
    retextureTo!: Uint32Array;
    // 822 obf: bootstrap.po.resize
    resize!: Float32Array;
    // 822 obf: bootstrap.po._iyb
    faceAmbient: unknown;
    // 822 obf: bootstrap.po._ns
    sourceModel: Model | null;
    // 822 obf: bootstrap.po._hxy
    private field_3562: boolean;
    // 822 obf: bootstrap.po._bnr
    textureAtlasesInfo: TextureAtlasesInfo | null;
    // 822 obf: bootstrap.po._nk
    renderModel: ModelRT7 | null;
    // 822 obf: bootstrap.po.name
    name!: string;

    // 822 obf: bootstrap.po.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._jao
        g1: () => number;

        // 822 obf: bootstrap._jar
        method_116: () => number;

        // 822 obf: bootstrap._jas
        method_572: () => number;

        // 822 obf: bootstrap._jaw
        g4: () => number;

        // 822 obf: bootstrap._jca
        method_584: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }) {
        this.sourceModel = null;
        this.field_3562 = false;
        this.textureAtlasesInfo = null;
        this.renderModel = null;
        this.method_2064(arg0);
    }

    // 822 obf: bootstrap.po._njk
    method_2064(arg0: {
        // 822 obf: bootstrap._jao
        g1: () => number;

        // 822 obf: bootstrap._jar
        method_116: () => number;

        // 822 obf: bootstrap._jas
        method_572: () => number;

        // 822 obf: bootstrap._jaw
        g4: () => number;

        // 822 obf: bootstrap._jca
        method_584: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
    }): void {
        this.field_3561 = arg0.g1() === 1;
        this.mirror = arg0.g1() === 1;
        const var1 = arg0.g1();
        if (var1 > 0) {
            this.recol_s = new Uint32Array(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.recol_s[var2] = arg0.method_116();
            }
        }
        const var3 = arg0.g1();
        if (var3 > 0) {
            this.recol_d = new Uint32Array(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.recol_d[var4] = arg0.method_116();
            }
        }
        const var5 = arg0.g1();
        if (var5 > 0) {
            this.retextureFrom = new Uint32Array(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                this.retextureFrom[var6] = arg0.method_116();
            }
        }
        const var7 = arg0.g1();
        if (var7 > 0) {
            this.retextureTo = new Uint32Array(var7);
            for (let var8 = 0; var8 < var7; var8++) {
                this.retextureTo[var8] = arg0.method_116();
            }
        }
        if (arg0.g1() === 1) {
            this.resize = new Float32Array(3);
            this.resize[0] = arg0.method_572();
            this.resize[1] = arg0.method_572();
            this.resize[2] = arg0.method_572();
        }
        this.faceAmbient = arg0.method_572();
        this.modelData = new Array<ArrayBuffer>(arg0.g1());
        for (let var9 = 0; var9 < this.modelData.length; var9++) {
            const var10 = arg0.g4();
            this.modelData[var9] = new ArrayBuffer(var10);
            arg0.method_584(this.modelData[var9], 0, var10);
        }
        {
            this.name = '';
        }
    }

    // 822 obf: bootstrap.po._hxw
    method_2065(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}

    // 822 obf: bootstrap.po._hxz
    method_2066(arg0: TextureAtlasesInfo | null, arg1?: unknown): void {
        this.textureAtlasesInfo = arg0;
        this.field_3562 = false;
    }

    // 822 obf: bootstrap.po._pj
    service(arg0: { method_2482: (arg0: { length: number }, arg1: unknown) => unknown }, arg1: unknown): boolean | null {
        let var1: ModelRaw_ | Model;

        if (this.sourceModel === null) {
            const var2 = new Array<Model>(0);
            let var3 = 0;
            for (let var4 = 0; var4 < this.modelData.length; var4++) {
                const var5 = new Packet(undefined, this.modelData[var4]);
                const var6 = var5.g1();
                var5.setPos(0);

                if (var6 === HillChange.field_835) {
                    var1 = new Model(var5);
                    if (var1.method_1093() < 13) {
                        var1.method_1100(2);
                    }
                } else if (var6 === HillChange.field_836) {
                    var1 = ModelRaw_({
                        data: var5
                    });
                } else {
                    throw new Error('1280 ' + var6 + '1280 ' + this.modelData.length);
                }

                (var2.push as ((arg0: typeof var1) => number) & typeof var2.push)(var1);
                var3++;
            }
            if (var2.length === 1) {
                this.sourceModel = var2[0];
            } else if (var2[0].method_912() === HillChange.field_835) {
                this.sourceModel = new Model(undefined, var2);
            } else {
                (this.sourceModel as Model | ModelRaw_ | null) = (
                    ModelRaw_ as ((arg0: { field_966: Model[] }) => ModelRaw_) & typeof ModelRaw_
                )({
                    field_966: var2
                });
            }

            if (this.mirror) {
                this.sourceModel!.method_1101();
            }
            if (this.recol_s !== undefined && this.recol_d !== undefined) {
                this.sourceModel!.method_1102(this.recol_s, this.recol_d);
            }
            if (this.retextureFrom !== undefined && this.retextureTo !== undefined) {
                this.sourceModel!.method_1104(this.retextureFrom, this.retextureTo);
            }
            if (this.faceAmbient !== undefined) {
                this.sourceModel!.method_1105(this.faceAmbient as number);
            }
            if (this.resize !== undefined) {
                this.sourceModel!.scale(this.resize[0] / 128, this.resize[1] / 128, this.resize[2] / 128);
            }
        }
        if (this.textureAtlasesInfo === null) {
            const var7 = (this.sourceModel!.method_911 as (arg0: typeof BillboardManager) => number[])(BillboardManager);
            if (var7.length > 0) {
                if (!this.field_3562) {
                    this.textureAtlasesInfo = arg0.method_2482(var7, arg1) as TextureAtlasesInfo | null;
                    this.field_3562 = true;
                }
                return null;
            } else {
                this.textureAtlasesInfo = (
                    TextureAtlasesInfo as ((arg0: { empty: boolean }) => TextureAtlasesInfo) & typeof TextureAtlasesInfo
                )({ empty: true });
            }
        }
        if (this.sourceModel!.method_912() === HillChange.field_835) {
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

    // 822 obf: bootstrap.po._drz
    method_2048(arg0: { method_119: (arg0: number) => void }): void {
        (this.renderModel!.method_117 as (arg0_2: typeof arg0) => void)(arg0);
        if (this.field_3561) {
            arg0.method_119(1);
            (this.sourceModel!.method_117 as (arg0_2: typeof arg0) => void)(arg0);
        } else {
            arg0.method_119(0);
        }
    }

    // 822 obf: bootstrap.po.tidyup
    tidyup(): void {
        this.renderModel!.method_150();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
