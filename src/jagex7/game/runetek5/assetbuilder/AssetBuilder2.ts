import { PriorityList } from '../../../datastructure/PriorityList';
import { AssetJobResult } from './AssetJobResult';
import { AssetJobStatus2 } from './AssetJobStatus2';
import { LocalAssetWorker } from './LocalAssetWorker';
import { ThreadedAssetWorker } from './ThreadedAssetWorker';

// 789 obf: bootstrap.od
export class AssetBuilder2 {
    // 789 obf: bootstrap.od._bk
    readonly js5ResourceProvider: unknown;
    // 789 obf: bootstrap.od._ih
    readonly field_1523: unknown;
    // 789 obf: bootstrap.od._jah
    private readonly field_4224: number;
    // 789 obf: bootstrap.od._jai
    private readonly field_4225: number;
    // 789 obf: bootstrap.od._jaj
    private readonly field_4226: number;
    // 789 obf: bootstrap.od._jak
    private readonly field_4227: (ThreadedAssetWorker | LocalAssetWorker)[];
    // 789 obf: bootstrap.od._eit
    readonly field_4123: number;
    // 789 obf: bootstrap.od._jal
    field_4228!: {
        method_1174: (arg0: unknown) => boolean | undefined;
        add: (
            arg0: {
                // 789 obf: bootstrap._dpz
                method_1223: () => unknown;

                // 789 obf: bootstrap._dqy
                method_2684: (arg0: number) => void;

                // 789 obf: bootstrap._dqq
                method_2681: () => void;
            },
            arg1: unknown
        ) => boolean;
        method_150: () => unknown;
        method_151: () => unknown;
    };
    // 789 obf: bootstrap.od.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number, arg5: number) {
        this.js5ResourceProvider = arg0;
        this.field_1523 = arg1;
        this.field_4224 = arg2;
        this.field_4225 = arg3;
        this.field_4226 = arg4;
        this.field_4227 = new Array<ThreadedAssetWorker | LocalAssetWorker>((this as this & { workerCount: number }).workerCount);
        for (let var1 = 0; var1 < this.field_4224; var1++) {
            this.field_4227[var1] = new ThreadedAssetWorker(var1, this.field_4226);
        }
        for (let var2 = this.field_4224; var2 < this.field_4224 + this.field_4225; var2++) {
            this.field_4227[var2] = new LocalAssetWorker(var2, this.field_4226);
        }
        this.field_4123 = arg5;
        (this.field_4228 as
            | {
                  method_1174: (arg0: unknown) => unknown;
                  add: (
                      arg0: {
                          // 789 obf: bootstrap._dpz
                          method_1223: () => unknown;

                          // 789 obf: bootstrap._dqy
                          method_2684: (arg0: number) => void;

                          // 789 obf: bootstrap._dqq
                          method_2681: () => void;
                      },
                      arg1: unknown
                  ) => unknown;
                  method_150: () => unknown;
                  method_151: () => unknown;
              }
            | PriorityList) = PriorityList({
            field_1273: this.field_4123,
            field_1272: 2
        });
    }

    // 789 obf: bootstrap.od._jan
    method_2742(arg0: unknown): boolean | undefined {
        return this.field_4228.method_1174(arg0);
    }

    // 789 obf: bootstrap.od._jao
    method_2743(arg0: {
        // 789 obf: bootstrap._dpz
        method_1223: () => unknown;

        // 789 obf: bootstrap._dqy
        method_2684: (arg0: number) => void;

        // 789 obf: bootstrap._dqq
        method_2681: () => void;
    }): void {
        const var1 = this.field_4228.add(arg0, arg0.method_1223());
        if (!var1) {
            arg0.method_2684(AssetJobResult.CANCELLED);
        } else {
            arg0.method_2681();
        }
    }

    // 789 obf: bootstrap.od._ph
    method_138(): void {
        for (let var1 = this.field_4228.method_150(); var1 !== null; var1 = this.field_4228.method_151()) {
            let var2 = (var1 as typeof var1 & { method_2213: () => unknown }).method_2213();
            if (var2 === AssetJobStatus2.field_3101) {
                const var3 = (var1 as typeof var1 & { method_2677: (arg0: unknown, arg1: unknown) => unknown }).method_2677(
                    this.js5ResourceProvider,
                    this.field_1523
                );
                if (var3 === null) {
                    continue;
                } else if (var3 === undefined) {
                    (var1 as typeof var1 & { method_2684: (arg0: number) => void }).method_2684(AssetJobResult.field_3099);
                    continue;
                } else {
                    (var1 as typeof var1 & { method_2682: () => void }).method_2682();
                    var2 = (var1 as typeof var1 & { method_2213: () => unknown }).method_2213();
                }
            }
            if (var2 === AssetJobStatus2.field_3102) {
                let var4: number | undefined = undefined;
                let var5 = Number.MAX_VALUE;
                for (let var6 = 0; var6 < this.field_4227.length; var6++) {
                    const var7 = this.field_4227[var6].method_3836();
                    if (var7 < var5 && var7 < this.field_4227[var6].method_3837()) {
                        var4 = var6;
                        var5 = var7;
                    }
                }
                if (var4 !== undefined) {
                    (this.field_4227[var4].method_2743 as (arg0: typeof var1) => void)(var1);
                }
                continue;
            }
            if (var2 === AssetJobStatus2.field_3103) {
                continue;
            }
            if (var2 === AssetJobStatus2.FINISHED) {
                (var1 as typeof var1 & { unlink2: () => void }).unlink2();
                continue;
            }
            throw new Error('745 ' + var2);
        }
        for (let var8 = 0; var8 < this.field_4227.length; var8++) {
            this.field_4227[var8].method_138();
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
