import type { AssetTransferBuffer } from '../../AssetTransferBuffer';
import { Packet } from '../../../../../bytepacking/Packet';
import { Model } from '../../../../../graphics/runetek5/model/Model';
import { TextureAtlasesInfo } from '../../../../../graphics/runetek7/materials/textures/TextureAtlasesInfo';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { ModelRaw } from '../../../../../graphics/runetek7/model/ModelRaw';
import { BillboardManager } from '../../../../../graphics/runetek7/model/billboards/BillboardManager';

// 789 obf: f.fns
export class BuildModelWorker {
    // 789 obf: f.fns._cwg
    field_8997!: boolean;
    // 789 obf: f.fns._cwp
    field_8998!: ArrayBuffer[];
    // 789 obf: f.fns._cwh
    mirror!: boolean;
    // 789 obf: f.fns._cwi
    recol_s!: Uint32Array;
    // 789 obf: f.fns._cwj
    recol_d!: Uint32Array;
    // 789 obf: f.fns._cwk
    field_8999!: Uint32Array;
    // 789 obf: f.fns._cwm
    field_9000!: Uint32Array;
    // 789 obf: f.fns.resize
    resize!: Float32Array;
    // 789 obf: f.fns._cwn
    field_8882!: number;
    // 789 obf: f.fns._ou
    private field_9001: Model | null;
    // 789 obf: f.fns._cwd
    private field_9002: boolean;
    // 789 obf: f.fns._cac
    textureAtlasesInfo: TextureAtlasesInfo | null;
    // 789 obf: f.fns._ot
    private field_9003: ModelRT7 | null;
    // 789 obf: f.fns.name
    name!: string;

    // 789 obf: f.fns.<init>
    constructor(arg0: AssetTransferBuffer) {
        this.field_9001 = null;
        this.field_9002 = false;
        this.textureAtlasesInfo = null;
        this.field_9003 = null;
        this.method_6831(arg0);
    }

    // 789 obf: f.fns._cwf
    method_6831(arg0: AssetTransferBuffer): void {
        this.field_8997 = arg0.g1() === 1;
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
            this.field_8999 = new Uint32Array(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                this.field_8999[var6] = arg0.g2();
            }
        }
        const var7 = arg0.g1();
        if (var7 > 0) {
            this.field_9000 = new Uint32Array(var7);
            for (let var8 = 0; var8 < var7; var8++) {
                this.field_9000[var8] = arg0.g2();
            }
        }
        if (arg0.g1() === 1) {
            this.resize = new Float32Array(3);
            this.resize[0] = arg0.g2s();
            this.resize[1] = arg0.g2s();
            this.resize[2] = arg0.g2s();
        }
        this.field_8882 = arg0.g2s();
        this.field_8998 = new Array<ArrayBuffer>(arg0.g1());
        for (let var9 = 0; var9 < this.field_8998.length; var9++) {
            const var10 = arg0.g4();
            this.field_8998[var9] = new ArrayBuffer(var10);
            arg0.gArrayBuffer(this.field_8998[var9], 0, var10);
        }
        {
            this.name = '';
        }
    }

    // 789 obf: f.fns._cwq
    method_6832(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}

    // 789 obf: f.fns._cws
    method_6833(arg0: TextureAtlasesInfo | null, arg1?: unknown): void {
        this.textureAtlasesInfo = arg0;
        this.field_9002 = false;
    }

    // 789 obf: f.fns._qf
    service(arg0: { method_6858: (arg0: { length: number }, arg1: unknown) => unknown }, arg1: number): boolean | null {
        let var1: ModelRaw | Model;

        if (this.field_9001 === null) {
            const var2 = new Array<Model>(0);
            let var3 = 0;
            for (let var4 = 0; var4 < this.field_8998.length; var4++) {
                const var5 = new Packet(undefined, this.field_8998[var4]);
                const var6 = var5.g1();
                var5.setPos(0);

                if (var6 === HillChange.field_8747) {
                    var1 = new Model(var5);
                    if (var1.method_6817() < 13) {
                        var1.method_6824(2);
                    }
                } else if (var6 === HillChange.field_8748) {
                    var1 = ModelRaw({
                        data: var5
                    });
                } else {
                    throw new Error('2325 ' + var6 + '2325 ' + this.field_8998.length);
                }

                (var2.push as ((arg0: typeof var1) => number) & typeof var2.push)(var1);
                var3++;
            }
            if (var2.length === 1) {
                this.field_9001 = var2[0];
            } else if (var2[0].method_6816() === HillChange.field_8747) {
                this.field_9001 = new Model(undefined, var2);
            } else {
                (this.field_9001 as Model | ModelRaw | null) = (
                    ModelRaw as ((arg0: { field_8979: Model[] }) => ModelRaw) & typeof ModelRaw
                )({
                    field_8979: var2
                });
            }

            if (this.mirror) {
                this.field_9001!.method_6825();
            }
            if (this.recol_s !== undefined && this.recol_d !== undefined) {
                this.field_9001!.method_6826(this.recol_s, this.recol_d);
            }
            if (this.field_8999 !== undefined && this.field_9000 !== undefined) {
                this.field_9001!.method_6828(this.field_8999, this.field_9000);
            }
            if (this.field_8882 !== undefined) {
                this.field_9001!.method_6829(this.field_8882);
            }
            if (this.resize !== undefined) {
                this.field_9001!.scale(this.resize[0] / 128, this.resize[1] / 128, this.resize[2] / 128);
            }
        }
        if (this.textureAtlasesInfo === null) {
            const var7 = (this.field_9001!.method_6740 as (arg0: typeof BillboardManager) => number[])(BillboardManager);
            if (var7.length > 0) {
                if (!this.field_9002) {
                    this.textureAtlasesInfo = arg0.method_6858(var7, arg1) as TextureAtlasesInfo | null;
                    this.field_9002 = true;
                }
                return null;
            } else {
                this.textureAtlasesInfo = (
                    TextureAtlasesInfo as ((arg0: { empty: boolean }) => TextureAtlasesInfo) & typeof TextureAtlasesInfo
                )({ empty: true });
            }
        }
        if (this.field_9001!.method_6816() === HillChange.field_8747) {
            this.field_9003 = new (
                ModelRT7 as (new (arg0: Model | null, arg1: undefined, arg2: undefined, arg3: TextureAtlasesInfo) => ModelRT7) &
                    typeof ModelRT7
            )(this.field_9001, undefined, undefined, this.textureAtlasesInfo);
        } else {
            this.field_9003 = new (
                ModelRT7 as (new (arg0: undefined, arg1: Model | null, arg2: undefined, arg3: TextureAtlasesInfo) => ModelRT7) &
                    typeof ModelRT7
            )(undefined, this.field_9001, undefined, this.textureAtlasesInfo);
        }
        return true;
    }

    // 789 obf: f.fns._cwu
    serializeForTransfer(arg0: AssetTransferBuffer): void {
        this.field_9003!.serializeToPacket(arg0);
        if (this.field_8997) {
            arg0.p1(1);
            (this.field_9001!.serializeToPacket as ((arg0_2: typeof arg0) => void) & typeof Model.prototype.serializeToPacket)(arg0);
        } else {
            arg0.p1(0);
        }
    }

    // 789 obf: f.fns.tidyup
    tidyup(): void {
        this.field_9003!.destroy();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
