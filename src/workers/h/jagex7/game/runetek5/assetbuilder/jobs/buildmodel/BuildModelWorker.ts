import type { AssetTransferBuffer } from '../../AssetTransferBuffer';
import { Packet } from '../../../../../bytepacking/Packet';
import { Model } from '../../../../../graphics/runetek5/model/Model';
import { TextureAtlasesInfo } from '../../../../../graphics/runetek7/materials/textures/TextureAtlasesInfo';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { ModelRaw } from '../../../../../graphics/runetek7/model/ModelRaw';
import { BillboardManager } from '../../../../../graphics/runetek7/model/billboards/BillboardManager';

// 855 obf: h.fns
export class BuildModelWorker {
    // 855 obf: h.fns._cwg
    field_9199!: boolean;
    // 855 obf: h.fns._cwp
    field_9200!: ArrayBuffer[];
    // 855 obf: h.fns._cwh
    mirror!: boolean;
    // 855 obf: h.fns._cwi
    recol_s!: Uint32Array;
    // 855 obf: h.fns._cwj
    recol_d!: Uint32Array;
    // 855 obf: h.fns._cwk
    field_9201!: Uint32Array;
    // 855 obf: h.fns._cwm
    field_9202!: Uint32Array;
    // 855 obf: h.fns.resize
    resize!: Float32Array;
    // 855 obf: h.fns._cwn
    field_9084!: number;
    // 855 obf: h.fns._ou
    private field_9203: Model | null;
    // 855 obf: h.fns._cwd
    private field_9204: boolean;
    // 855 obf: h.fns._cac
    textureAtlasesInfo: TextureAtlasesInfo | null;
    // 855 obf: h.fns._ot
    private field_9205: ModelRT7 | null;
    // 855 obf: h.fns.name
    name!: string;

    // 855 obf: h.fns.<init>
    constructor(arg0: AssetTransferBuffer) {
        this.field_9203 = null;
        this.field_9204 = false;
        this.textureAtlasesInfo = null;
        this.field_9205 = null;
        this.method_6973(arg0);
    }

    // 855 obf: h.fns._cwf
    method_6973(arg0: AssetTransferBuffer): void {
        this.field_9199 = arg0.g1() === 1;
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
            this.field_9201 = new Uint32Array(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                this.field_9201[var6] = arg0.g2();
            }
        }
        const var7 = arg0.g1();
        if (var7 > 0) {
            this.field_9202 = new Uint32Array(var7);
            for (let var8 = 0; var8 < var7; var8++) {
                this.field_9202[var8] = arg0.g2();
            }
        }
        if (arg0.g1() === 1) {
            this.resize = new Float32Array(3);
            this.resize[0] = arg0.g2s();
            this.resize[1] = arg0.g2s();
            this.resize[2] = arg0.g2s();
        }
        this.field_9084 = arg0.g2s();
        this.field_9200 = new Array<ArrayBuffer>(arg0.g1());
        for (let var9 = 0; var9 < this.field_9200.length; var9++) {
            const var10 = arg0.g4();
            this.field_9200[var9] = new ArrayBuffer(var10);
            arg0.gArrayBuffer(this.field_9200[var9], 0, var10);
        }
        {
            this.name = '';
        }
    }

    // 855 obf: h.fns._cwq
    method_6974(arg0?: unknown, arg1?: unknown, arg2?: unknown): void {}

    // 855 obf: h.fns._cws
    method_6975(arg0: TextureAtlasesInfo | null, arg1?: unknown): void {
        this.textureAtlasesInfo = arg0;
        this.field_9204 = false;
    }

    // 855 obf: h.fns._qf
    service(arg0: { method_7000: (arg0: { length: number }, arg1: unknown) => unknown }, arg1: number): boolean | null {
        let var1: ModelRaw | Model;

        if (this.field_9203 === null) {
            const var2 = new Array<Model>(0);
            let var3 = 0;
            for (let var4 = 0; var4 < this.field_9200.length; var4++) {
                const var5 = new Packet(undefined, this.field_9200[var4]);
                const var6 = var5.g1();
                var5.setPos(0);

                if (var6 === HillChange.field_8949) {
                    var1 = new Model(var5);
                    if (var1.method_6959() < 13) {
                        var1.method_6966(2);
                    }
                } else if (var6 === HillChange.field_8950) {
                    var1 = ModelRaw({
                        data: var5
                    });
                } else {
                    throw new Error('2325 ' + var6 + '2325 ' + this.field_9200.length);
                }

                (var2.push as ((arg0: typeof var1) => number) & typeof var2.push)(var1);
                var3++;
            }
            if (var2.length === 1) {
                this.field_9203 = var2[0];
            } else if (var2[0].method_6958() === HillChange.field_8949) {
                this.field_9203 = new Model(undefined, var2);
            } else {
                (this.field_9203 as Model | ModelRaw | null) = (
                    ModelRaw as ((arg0: { field_9181: Model[] }) => ModelRaw) & typeof ModelRaw
                )({
                    field_9181: var2
                });
            }

            if (this.mirror) {
                this.field_9203!.method_6967();
            }
            if (this.recol_s !== undefined && this.recol_d !== undefined) {
                this.field_9203!.method_6968(this.recol_s, this.recol_d);
            }
            if (this.field_9201 !== undefined && this.field_9202 !== undefined) {
                this.field_9203!.method_6970(this.field_9201, this.field_9202);
            }
            if (this.field_9084 !== undefined) {
                this.field_9203!.method_6971(this.field_9084);
            }
            if (this.resize !== undefined) {
                this.field_9203!.scale(this.resize[0] / 128, this.resize[1] / 128, this.resize[2] / 128);
            }
        }
        if (this.textureAtlasesInfo === null) {
            const var7 = (this.field_9203!.method_6884 as (arg0: typeof BillboardManager) => number[])(BillboardManager);
            if (var7.length > 0) {
                if (!this.field_9204) {
                    this.textureAtlasesInfo = arg0.method_7000(var7, arg1) as TextureAtlasesInfo | null;
                    this.field_9204 = true;
                }
                return null;
            } else {
                this.textureAtlasesInfo = (
                    TextureAtlasesInfo as ((arg0: { empty: boolean }) => TextureAtlasesInfo) & typeof TextureAtlasesInfo
                )({ empty: true });
            }
        }
        if (this.field_9203!.method_6958() === HillChange.field_8949) {
            this.field_9205 = new (
                ModelRT7 as (new (arg0: Model | null, arg1: undefined, arg2: undefined, arg3: TextureAtlasesInfo) => ModelRT7) &
                    typeof ModelRT7
            )(this.field_9203, undefined, undefined, this.textureAtlasesInfo);
        } else {
            this.field_9205 = new (
                ModelRT7 as (new (arg0: undefined, arg1: Model | null, arg2: undefined, arg3: TextureAtlasesInfo) => ModelRT7) &
                    typeof ModelRT7
            )(undefined, this.field_9203, undefined, this.textureAtlasesInfo);
        }
        return true;
    }

    // 855 obf: h.fns._cwu
    serializeForTransfer(arg0: AssetTransferBuffer): void {
        this.field_9205!.serializeToPacket(arg0);
        if (this.field_9199) {
            arg0.p1(1);
            (this.field_9203!.serializeToPacket as ((arg0_2: typeof arg0) => void) & typeof Model.prototype.serializeToPacket)(arg0);
        } else {
            arg0.p1(0);
        }
    }

    // 855 obf: h.fns.tidyup
    tidyup(): void {
        this.field_9205!.destroy();
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
