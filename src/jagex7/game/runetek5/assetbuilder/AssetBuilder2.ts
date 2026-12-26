import { PriorityList } from '../../../datastructure/PriorityList';
import { AssetJobResult } from './AssetJobResult';
import { AssetJobStatus2 } from './AssetJobStatus2';
import { LocalAssetWorker } from './LocalAssetWorker';
import { ThreadedAssetWorker } from './ThreadedAssetWorker';

// 783 obf: bootstrap.bmu
export class AssetBuilder2 {
    // 783 obf: bootstrap.bmu._bi
    readonly js5ResourceProvider: unknown;
    // 783 obf: bootstrap.bmu._ie
    readonly field_2052: unknown;
    // 783 obf: bootstrap.bmu._iyd
    private readonly field_4061: number;
    // 783 obf: bootstrap.bmu._iyf
    private readonly field_4062: number;
    // 783 obf: bootstrap.bmu._iyg
    private readonly field_4063: number;
    // 783 obf: bootstrap.bmu._iyi
    private readonly field_4064: (ThreadedAssetWorker | LocalAssetWorker)[];
    // 783 obf: bootstrap.bmu._egh
    readonly field_3077: number;
    // 783 obf: bootstrap.bmu._iyj
    field_4065!: {
        method_438: (arg0: unknown) => boolean | undefined;
        add: (
            arg0: {
                // 783 obf: bootstrap._dow
                method_1353: () => unknown;

                // 783 obf: bootstrap._dpv
                method_2154: (arg0: number) => void;

                // 783 obf: bootstrap._dpm
                method_2151: () => void;
            },
            arg1: unknown
        ) => boolean;
        method_386: () => unknown;
        method_387: () => unknown;
    };
    // 783 obf: bootstrap.bmu.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number, arg5: number) {
        this.js5ResourceProvider = arg0;
        this.field_2052 = arg1;
        this.field_4061 = arg2;
        this.field_4062 = arg3;
        this.field_4063 = arg4;
        this.field_4064 = new Array<ThreadedAssetWorker | LocalAssetWorker>((this as this & { workerCount: number }).workerCount);
        for (let var1 = 0; var1 < this.field_4061; var1++) {
            this.field_4064[var1] = new ThreadedAssetWorker(var1, this.field_4063);
        }
        for (let var2 = this.field_4061; var2 < this.field_4061 + this.field_4062; var2++) {
            this.field_4064[var2] = new LocalAssetWorker(var2, this.field_4063);
        }
        this.field_3077 = arg5;
        (this.field_4065 as
            | {
                  method_438: (arg0: unknown) => unknown;
                  add: (
                      arg0: {
                          // 783 obf: bootstrap._dow
                          method_1353: () => unknown;

                          // 783 obf: bootstrap._dpv
                          method_2154: (arg0: number) => void;

                          // 783 obf: bootstrap._dpm
                          method_2151: () => void;
                      },
                      arg1: unknown
                  ) => unknown;
                  method_386: () => unknown;
                  method_387: () => unknown;
              }
            | PriorityList) = PriorityList({
            field_583: this.field_3077,
            field_582: 2
        });
    }

    // 783 obf: bootstrap.bmu._iyk
    method_2201(arg0: unknown): boolean | undefined {
        return this.field_4065.method_438(arg0);
    }

    // 783 obf: bootstrap.bmu._iym
    method_2202(arg0: {
        // 783 obf: bootstrap._dow
        method_1353: () => unknown;

        // 783 obf: bootstrap._dpv
        method_2154: (arg0: number) => void;

        // 783 obf: bootstrap._dpm
        method_2151: () => void;
    }): void {
        const var1 = this.field_4065.add(arg0, arg0.method_1353());
        if (!var1) {
            arg0.method_2154(AssetJobResult.CANCELLED);
        } else {
            arg0.method_2151();
        }
    }

    // 783 obf: bootstrap.bmu._pf
    method_46(): void {
        for (let var1 = this.field_4065.method_386(); var1 !== null; var1 = this.field_4065.method_387()) {
            let var2 = (var1 as typeof var1 & { method_1769: () => unknown }).method_1769();
            if (var2 === AssetJobStatus2.field_1745) {
                const var3 = (var1 as typeof var1 & { method_1785: (arg0: unknown, arg1: unknown) => unknown }).method_1785(
                    this.js5ResourceProvider,
                    this.field_2052
                );
                if (var3 === null) {
                    continue;
                } else if (var3 === undefined) {
                    (var1 as typeof var1 & { method_2154: (arg0: number) => void }).method_2154(AssetJobResult.field_2589);
                    continue;
                } else {
                    (var1 as typeof var1 & { method_2152: () => void }).method_2152();
                    var2 = (var1 as typeof var1 & { method_1769: () => unknown }).method_1769();
                }
            }
            if (var2 === AssetJobStatus2.field_2591) {
                let var4: number | undefined = undefined;
                let var5 = Number.MAX_VALUE;
                for (let var6 = 0; var6 < this.field_4064.length; var6++) {
                    const var7 = this.field_4064[var6].method_2677();
                    if (var7 < var5 && var7 < this.field_4064[var6].method_2678()) {
                        var4 = var6;
                        var5 = var7;
                    }
                }
                if (var4 !== undefined) {
                    (this.field_4064[var4].method_2202 as (arg0: typeof var1) => void)(var1);
                }
                continue;
            }
            if (var2 === AssetJobStatus2.field_1746) {
                continue;
            }
            if (var2 === AssetJobStatus2.FINISHED) {
                (var1 as typeof var1 & { unlink2: () => void }).unlink2();
                continue;
            }
            throw new Error('1207 ' + var2);
        }
        for (let var8 = 0; var8 < this.field_4064.length; var8++) {
            this.field_4064[var8].method_46();
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
