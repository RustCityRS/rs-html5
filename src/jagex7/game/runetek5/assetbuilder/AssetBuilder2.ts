import { PriorityList } from '../../../datastructure/PriorityList';
import { AssetJobResult } from './AssetJobResult';
import { AssetJobStatus2 } from './AssetJobStatus2';
import { LocalAssetWorker } from './LocalAssetWorker';
import { ThreadedAssetWorker } from './ThreadedAssetWorker';

// 858 obf: bootstrap.su
export class AssetBuilder2 {
    // 858 obf: bootstrap.su._bi
    readonly js5ResourceProvider: unknown;
    // 858 obf: bootstrap.su._ib
    readonly configProvider: unknown;
    // 858 obf: bootstrap.su._jjj
    private readonly field_2216: number;
    // 858 obf: bootstrap.su._jjk
    private readonly field_2217: number;
    // 858 obf: bootstrap.su._jjl
    private readonly field_2218: number;
    // 858 obf: bootstrap.su._jjm
    private readonly field_2219: (ThreadedAssetWorker | LocalAssetWorker)[];
    // 858 obf: bootstrap.su._eit
    readonly field_2152: number;
    // 858 obf: bootstrap.su._jjn
    field_2220!: {
        method_1014: (arg0: unknown) => unknown;
        add: (
            arg0: {
                // 858 obf: bootstrap._dpn
                getPriority: () => unknown;

                // 858 obf: bootstrap._dqm
                method_1164: (arg0: number) => void;

                // 858 obf: bootstrap._dqb
                method_1161: () => void;
            },
            arg1: unknown
        ) => unknown;
        getFirst: () => unknown;
        getNext: () => unknown;
    };
    // 858 obf: bootstrap.su.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number, arg5: number) {
        this.js5ResourceProvider = arg0;
        this.configProvider = arg1;
        this.field_2216 = arg2;
        this.field_2217 = arg3;
        this.field_2218 = arg4;
        this.field_2219 = new Array<ThreadedAssetWorker | LocalAssetWorker>((this as this & { workerCount: number }).workerCount);
        for (let var1 = 0; var1 < this.field_2216; var1++) {
            this.field_2219[var1] = new ThreadedAssetWorker(var1, this.field_2218);
        }
        for (let var2 = this.field_2216; var2 < this.field_2216 + this.field_2217; var2++) {
            this.field_2219[var2] = new LocalAssetWorker(var2, this.field_2218);
        }
        this.field_2152 = arg5;
        (this.field_2220 as
            | {
                  method_1014: (arg0: unknown) => unknown;
                  add: (
                      arg0: {
                          // 858 obf: bootstrap._dpn
                          getPriority: () => unknown;

                          // 858 obf: bootstrap._dqm
                          method_1164: (arg0: number) => void;

                          // 858 obf: bootstrap._dqb
                          method_1161: () => void;
                      },
                      arg1: unknown
                  ) => unknown;
                  getFirst: () => unknown;
                  getNext: () => unknown;
              }
            | PriorityList) = PriorityList({
            field_1029: this.field_2152,
            field_1028: 2
        });
    }

    // 858 obf: bootstrap.su._jjp
    method_1312(arg0: unknown): unknown {
        return this.field_2220.method_1014(arg0);
    }

    // 858 obf: bootstrap.su._jjr
    method_1313(arg0: {
        // 858 obf: bootstrap._dpn
        getPriority: () => unknown;

        // 858 obf: bootstrap._dqm
        method_1164: (arg0: number) => void;

        // 858 obf: bootstrap._dqb
        method_1161: () => void;
    }): void {
        const var1 = this.field_2220.add(arg0, arg0.getPriority());
        if (!var1) {
            arg0.method_1164(AssetJobResult.CANCELLED);
        } else {
            arg0.method_1161();
        }
    }

    // 858 obf: bootstrap.su._pk
    service(): void {
        for (let var1 = this.field_2220.getFirst(); var1 !== null; var1 = this.field_2220.getNext()) {
            let var2 = (var1 as typeof var1 & { getStatus: () => unknown }).getStatus();
            if (var2 === AssetJobStatus2.field_464) {
                const var3 = (var1 as typeof var1 & { runFirst: (arg0: unknown, arg1: unknown) => unknown }).runFirst(
                    this.js5ResourceProvider,
                    this.configProvider
                );
                if (var3 === null) {
                    continue;
                } else if (var3 === undefined) {
                    (var1 as typeof var1 & { method_1164: (arg0: number) => void }).method_1164(AssetJobResult.field_1137);
                    continue;
                } else {
                    (var1 as typeof var1 & { method_1162: () => void }).method_1162();
                    var2 = (var1 as typeof var1 & { getStatus: () => unknown }).getStatus();
                }
            }
            if (var2 === AssetJobStatus2.field_1139) {
                let var4: number | undefined = undefined;
                let var5 = Number.MAX_VALUE;
                for (let var6 = 0; var6 < this.field_2219.length; var6++) {
                    const var7 = this.field_2219[var6].method_2616();
                    if (var7 < var5 && var7 < this.field_2219[var6].method_2617()) {
                        var4 = var6;
                        var5 = var7;
                    }
                }
                if (var4 !== undefined) {
                    (this.field_2219[var4].method_1313 as (arg0: typeof var1) => void)(var1);
                }
                continue;
            }
            if (var2 === AssetJobStatus2.RUNNING) {
                continue;
            }
            if (var2 === AssetJobStatus2.FINISHED) {
                (var1 as typeof var1 & { unlink2: () => void }).unlink2();
                continue;
            }
            throw new Error('1181 ' + var2);
        }
        for (let var8 = 0; var8 < this.field_2219.length; var8++) {
            this.field_2219[var8].service();
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
