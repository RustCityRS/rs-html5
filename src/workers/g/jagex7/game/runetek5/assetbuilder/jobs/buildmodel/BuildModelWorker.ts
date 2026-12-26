import type { AssetTransferBuffer } from '../../AssetTransferBuffer';
import { Packet } from '../../../../../bytepacking/Packet';
import { Model } from '../../../../../graphics/runetek5/model/Model';
import { TextureAtlasesInfo } from '../../../../../graphics/runetek7/materials/textures/TextureAtlasesInfo';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { ModelRaw } from '../../../../../graphics/runetek7/model/ModelRaw';
import { BillboardManager } from '../../../../../graphics/runetek7/model/billboards/BillboardManager';

// 780 obf: g.fns
export class BuildModelWorker {
    // 780 obf: g.fns._cwg
    field_8857!: boolean;
    // 780 obf: g.fns._cwp
    field_8858!: ArrayBuffer[];
    // 780 obf: g.fns._cwh
    mirror!: boolean;
    // 780 obf: g.fns._cwi
    recol_s!: Uint32Array;
    // 780 obf: g.fns._cwj
    recol_d!: Uint32Array;
    // 780 obf: g.fns._cwk
    field_8859!: Uint32Array;
    // 780 obf: g.fns._cwm
    field_8860!: Uint32Array;
    // 780 obf: g.fns.resize
    resize!: Float32Array;
    // 780 obf: g.fns._cwn
    field_8743!: number;
    // 780 obf: g.fns._ou
    private field_8861: Model | null;
    // 780 obf: g.fns._cwd
    private field_8862: boolean;
    // 780 obf: g.fns._cac
    textureAtlasesInfo: TextureAtlasesInfo | null;
    // 780 obf: g.fns._ot
    private field_8863: ModelRT7 | null;
    // 780 obf: g.fns.name
    name!: string;

    // 780 obf: g.fns.<init>
    constructor(arg0: AssetTransferBuffer) {
        this.field_8861 = null;
        this.field_8862 = false;
        this.textureAtlasesInfo = null;
        this.field_8863 = null;
        this.method_6720(arg0);
    }

    // 780 obf: g.fns._cwf
    method_6720(arg0: AssetTransferBuffer): void {
        this.field_8857 = arg0.g1() === 1;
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
            this.field_8859 = new Uint32Array(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                this.field_8859[var6] = arg0.g2();
            }
        }
        const var7 = arg0.g1();
        if (var7 > 0) {
            this.field_8860 = new Uint32Array(var7);
            for (let var8 = 0; var8 < var7; var8++) {
                this.field_8860[var8] = arg0.g2();
            }
        }
        if (arg0.g1() === 1) {
            this.resize = new Float32Array(3);
            this.resize[0] = arg0.g2s();
            this.resize[1] = arg0.g2s();
            this.resize[2] = arg0.g2s();
        }
        this.field_8743 = arg0.g2s();
        this.field_8858 = new Array<ArrayBuffer>(arg0.g1());
        for (let var9 = 0; var9 < this.field_8858.length; var9++) {
            const var10 = arg0.g4();
            this.field_8858[var9] = new ArrayBuffer(var10);
            arg0.gArrayBuffer(this.field_8858[var9], 0, var10);
        }
        {
            this.name = '';
        }
    }

    // 780 obf: g.fns._cwq
    method_6721(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}

    // 780 obf: g.fns._cws
    method_6722(arg0: TextureAtlasesInfo | null, arg1?: unknown): void {
        this.textureAtlasesInfo = arg0;
        this.field_8862 = false;
    }

    // 780 obf: g.fns._qf
    service(arg0: { method_6747: (arg0: { length: number }, arg1: unknown) => unknown }, arg1: number): boolean | null {
        let var1: ModelRaw | Model;

        if (this.field_8861 === null) {
            const var2 = new Array<Model>(0);
            let var3 = 0;
            for (let var4 = 0; var4 < this.field_8858.length; var4++) {
                const var5 = new Packet(undefined, this.field_8858[var4]);
                const var6 = var5.g1();
                var5.setPos(0);

                if (var6 === HillChange.field_8612) {
                    var1 = new Model(var5);
                    if (var1.method_6706() < 13) {
                        var1.method_6713(2);
                    }
                } else if (var6 === HillChange.field_8613) {
                    var1 = ModelRaw({
                        data: var5
                    });
                } else {
                    throw new Error('2325 ' + var6 + '2325 ' + this.field_8858.length);
                }

                (var2.push as ((arg0: typeof var1) => number) & typeof var2.push)(var1);
                var3++;
            }
            if (var2.length === 1) {
                this.field_8861 = var2[0];
            } else if (var2[0].method_6705() === HillChange.field_8612) {
                this.field_8861 = new Model(undefined, var2);
            } else {
                (this.field_8861 as Model | ModelRaw | null) = (
                    ModelRaw as ((arg0: { field_8839: Model[] }) => ModelRaw) & typeof ModelRaw
                )({
                    field_8839: var2
                });
            }

            if (this.mirror) {
                this.field_8861!.method_6714();
            }
            if (this.recol_s !== undefined && this.recol_d !== undefined) {
                this.field_8861!.method_6715(this.recol_s, this.recol_d);
            }
            if (this.field_8859 !== undefined && this.field_8860 !== undefined) {
                this.field_8861!.method_6717(this.field_8859, this.field_8860);
            }
            if (this.field_8743 !== undefined) {
                this.field_8861!.method_6718(this.field_8743);
            }
            if (this.resize !== undefined) {
                this.field_8861!.scale(this.resize[0] / 128, this.resize[1] / 128, this.resize[2] / 128);
            }
        }
        if (this.textureAtlasesInfo === null) {
            const var7 = (this.field_8861!.method_6629 as (arg0: typeof BillboardManager) => number[])(BillboardManager);
            if (var7.length > 0) {
                if (!this.field_8862) {
                    this.textureAtlasesInfo = arg0.method_6747(var7, arg1) as TextureAtlasesInfo | null;
                    this.field_8862 = true;
                }
                return null;
            } else {
                this.textureAtlasesInfo = (
                    TextureAtlasesInfo as ((arg0: { empty: boolean }) => TextureAtlasesInfo) & typeof TextureAtlasesInfo
                )({ empty: true });
            }
        }
        if (this.field_8861!.method_6705() === HillChange.field_8612) {
            this.field_8863 = new (
                ModelRT7 as (new (arg0: Model | null, arg1: undefined, arg2: undefined, arg3: TextureAtlasesInfo) => ModelRT7) &
                    typeof ModelRT7
            )(this.field_8861, undefined, undefined, this.textureAtlasesInfo);
        } else {
            this.field_8863 = new (
                ModelRT7 as (new (arg0: undefined, arg1: Model | null, arg2: undefined, arg3: TextureAtlasesInfo) => ModelRT7) &
                    typeof ModelRT7
            )(undefined, this.field_8861, undefined, this.textureAtlasesInfo);
        }
        return true;
    }

    // 780 obf: g.fns._cwu
    serializeForTransfer(arg0: AssetTransferBuffer): void {
        this.field_8863!.serializeToPacket(arg0);
        if (this.field_8857) {
            arg0.p1(1);
            (this.field_8861!.serializeToPacket as ((arg0_2: typeof arg0) => void) & typeof Model.prototype.serializeToPacket)(arg0);
        } else {
            arg0.p1(0);
        }
    }

    // 780 obf: g.fns.tidyup
    tidyup(): void {
        this.field_8863!.destroy();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
