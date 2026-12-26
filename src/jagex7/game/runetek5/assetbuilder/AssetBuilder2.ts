import { PriorityList } from '../../../datastructure/PriorityList';
import { AssetJobResult } from './AssetJobResult';
import { AssetJobStatus2 } from './AssetJobStatus2';
import { LocalAssetWorker } from './LocalAssetWorker';
import { ThreadedAssetWorker } from './ThreadedAssetWorker';

// 831 obf: bootstrap.cap
export class AssetBuilder2 {
    // 831 obf: bootstrap.cap._bi
    readonly js5ResourceProvider: unknown;
    // 831 obf: bootstrap.cap._il
    readonly field_1946: unknown;
    // 831 obf: bootstrap.cap._jll
    private readonly field_3332: number;
    // 831 obf: bootstrap.cap._jln
    private readonly field_3333: number;
    // 831 obf: bootstrap.cap._jlp
    private readonly field_3334: number;
    // 831 obf: bootstrap.cap._jlr
    private readonly field_3335: (ThreadedAssetWorker | LocalAssetWorker)[];
    // 831 obf: bootstrap.cap._elt
    readonly field_3153: number;
    // 831 obf: bootstrap.cap._jlt
    field_3336!: {
        method_1267: (arg0: unknown) => boolean | undefined;
        add: (
            arg0: {
                // 831 obf: bootstrap._drr
                method_1227: () => unknown;

                // 831 obf: bootstrap._dso
                method_2678: (arg0: number) => void;

                // 831 obf: bootstrap._dsg
                method_2782: () => void;
            },
            arg1: unknown
        ) => boolean;
        getFirst: () => unknown;
        getNext: () => unknown;
    };
    // 831 obf: bootstrap.cap.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number, arg5: number) {
        this.js5ResourceProvider = arg0;
        this.field_1946 = arg1;
        this.field_3332 = arg2;
        this.field_3333 = arg3;
        this.field_3334 = arg4;
        this.field_3335 = new Array<ThreadedAssetWorker | LocalAssetWorker>((this as this & { workerCount: number }).workerCount);
        for (let var1 = 0; var1 < this.field_3332; var1++) {
            this.field_3335[var1] = new ThreadedAssetWorker(var1, this.field_3334);
        }
        for (let var2 = this.field_3332; var2 < this.field_3332 + this.field_3333; var2++) {
            this.field_3335[var2] = new LocalAssetWorker(var2, this.field_3334);
        }
        this.field_3153 = arg5;
        (this.field_3336 as
            | {
                  method_1267: (arg0: unknown) => unknown;
                  add: (
                      arg0: {
                          // 831 obf: bootstrap._drr
                          method_1227: () => unknown;

                          // 831 obf: bootstrap._dso
                          method_2678: (arg0: number) => void;

                          // 831 obf: bootstrap._dsg
                          method_2782: () => void;
                      },
                      arg1: unknown
                  ) => unknown;
                  getFirst: () => unknown;
                  getNext: () => unknown;
              }
            | PriorityList) = PriorityList({
            field_1729: this.field_3153,
            field_1728: 2
        });
    }

    // 831 obf: bootstrap.cap._jlu
    method_2783(arg0: unknown): boolean | undefined {
        return this.field_3336.method_1267(arg0);
    }

    // 831 obf: bootstrap.cap._jlv
    method_2700(arg0: {
        // 831 obf: bootstrap._drr
        method_1227: () => unknown;

        // 831 obf: bootstrap._dso
        method_2678: (arg0: number) => void;

        // 831 obf: bootstrap._dsg
        method_2782: () => void;
    }): void {
        const var1 = this.field_3336.add(arg0, arg0.method_1227());
        if (!var1) {
            arg0.method_2678(AssetJobResult.CANCELLED);
        } else {
            arg0.method_2782();
        }
    }

    // 831 obf: bootstrap.cap._pz
    service(): void {
        for (let var1 = this.field_3336.getFirst(); var1 !== null; var1 = this.field_3336.getNext()) {
            let var2 = (var1 as typeof var1 & { method_1202: () => unknown }).method_1202();
            if (var2 === AssetJobStatus2.field_2442) {
                const var3 = (var1 as typeof var1 & { method_1963: (arg0: unknown, arg1: unknown) => unknown }).method_1963(
                    this.js5ResourceProvider,
                    this.field_1946
                );
                if (var3 === null) {
                    continue;
                } else if (var3 === undefined) {
                    (var1 as typeof var1 & { method_2678: (arg0: number) => void }).method_2678(AssetJobResult.field_3151);
                    continue;
                } else {
                    (var1 as typeof var1 & { method_2784: () => void }).method_2784();
                    var2 = (var1 as typeof var1 & { method_1202: () => unknown }).method_1202();
                }
            }
            if (var2 === AssetJobStatus2.field_3149) {
                let var4: number | undefined = undefined;
                let var5 = Number.MAX_VALUE;
                for (let var6 = 0; var6 < this.field_3335.length; var6++) {
                    const var7 = this.field_3335[var6].method_1969();
                    if (var7 < var5 && var7 < this.field_3335[var6].method_2679()) {
                        var4 = var6;
                        var5 = var7;
                    }
                }
                if (var4 !== undefined) {
                    (this.field_3335[var4].method_2700 as (arg0: typeof var1) => void)(var1);
                }
                continue;
            }
            if (var2 === AssetJobStatus2.field_2443) {
                continue;
            }
            if (var2 === AssetJobStatus2.FINISHED) {
                (var1 as typeof var1 & { unlink2: () => void }).unlink2();
                continue;
            }
            throw new Error('316 ' + var2);
        }
        for (let var8 = 0; var8 < this.field_3335.length; var8++) {
            this.field_3335[var8].service();
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
