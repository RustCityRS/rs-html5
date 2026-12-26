import { PriorityList } from '../../../datastructure/PriorityList';
import { AssetJobResult } from './AssetJobResult';
import { AssetJobStatus2 } from './AssetJobStatus2';
import { LocalAssetWorker } from './LocalAssetWorker';
import { ThreadedAssetWorker } from './ThreadedAssetWorker';

// 822 obf: bootstrap.gy
export class AssetBuilder2 {
    // 822 obf: bootstrap.gy._bj
    readonly js5ResourceProvider: unknown;
    // 822 obf: bootstrap.gy._ir
    readonly field_1488: unknown;
    // 822 obf: bootstrap.gy._jfm
    private readonly field_4251: number;
    // 822 obf: bootstrap.gy._jfn
    private readonly field_4252: number;
    // 822 obf: bootstrap.gy._jfp
    private readonly field_4253: number;
    // 822 obf: bootstrap.gy._jfq
    private readonly field_4254: (ThreadedAssetWorker | LocalAssetWorker)[];
    // 822 obf: bootstrap.gy._ell
    readonly field_2979: number;
    // 822 obf: bootstrap.gy._jfs
    field_4255!: {
        method_1404: (arg0: unknown) => boolean | undefined;
        add: (
            arg0: {
                // 822 obf: bootstrap._dro
                method_1058: () => unknown;

                // 822 obf: bootstrap._dsp
                method_2054: (arg0: number) => void;

                // 822 obf: bootstrap._dsf
                method_2051: () => void;
            },
            arg1: unknown
        ) => boolean;
        method_474: () => unknown;
        method_475: () => unknown;
    };
    // 822 obf: bootstrap.gy.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number, arg5: number) {
        this.js5ResourceProvider = arg0;
        this.field_1488 = arg1;
        this.field_4251 = arg2;
        this.field_4252 = arg3;
        this.field_4253 = arg4;
        this.field_4254 = new Array<ThreadedAssetWorker | LocalAssetWorker>((this as this & { workerCount: number }).workerCount);
        for (let var1 = 0; var1 < this.field_4251; var1++) {
            this.field_4254[var1] = new ThreadedAssetWorker(var1, this.field_4253);
        }
        for (let var2 = this.field_4251; var2 < this.field_4251 + this.field_4252; var2++) {
            this.field_4254[var2] = new LocalAssetWorker(var2, this.field_4253);
        }
        this.field_2979 = arg5;
        (this.field_4255 as
            | {
                  method_1404: (arg0: unknown) => unknown;
                  add: (
                      arg0: {
                          // 822 obf: bootstrap._dro
                          method_1058: () => unknown;

                          // 822 obf: bootstrap._dsp
                          method_2054: (arg0: number) => void;

                          // 822 obf: bootstrap._dsf
                          method_2051: () => void;
                      },
                      arg1: unknown
                  ) => unknown;
                  method_474: () => unknown;
                  method_475: () => unknown;
              }
            | PriorityList) = PriorityList({
            field_1357: this.field_2979,
            field_1356: 2
        });
    }

    // 822 obf: bootstrap.gy._jft
    method_2115(arg0: unknown): boolean | undefined {
        return this.field_4255.method_1404(arg0);
    }

    // 822 obf: bootstrap.gy._jfu
    method_2116(arg0: {
        // 822 obf: bootstrap._dro
        method_1058: () => unknown;

        // 822 obf: bootstrap._dsp
        method_2054: (arg0: number) => void;

        // 822 obf: bootstrap._dsf
        method_2051: () => void;
    }): void {
        const var1 = this.field_4255.add(arg0, arg0.method_1058());
        if (!var1) {
            arg0.method_2054(AssetJobResult.CANCELLED);
        } else {
            arg0.method_2051();
        }
    }

    // 822 obf: bootstrap.gy._pj
    service(): void {
        for (let var1 = this.field_4255.method_474(); var1 !== null; var1 = this.field_4255.method_475()) {
            let var2 = (var1 as typeof var1 & { method_1420: () => unknown }).method_1420();
            if (var2 === AssetJobStatus2.field_1840) {
                const var3 = (var1 as typeof var1 & { method_1989: (arg0: unknown, arg1: unknown) => unknown }).method_1989(
                    this.js5ResourceProvider,
                    this.field_1488
                );
                if (var3 === null) {
                    continue;
                } else if (var3 === undefined) {
                    (var1 as typeof var1 & { method_2054: (arg0: number) => void }).method_2054(AssetJobResult.field_1860);
                    continue;
                } else {
                    (var1 as typeof var1 & { method_2052: () => void }).method_2052();
                    var2 = (var1 as typeof var1 & { method_1420: () => unknown }).method_1420();
                }
            }
            if (var2 === AssetJobStatus2.field_1841) {
                let var4: number | undefined = undefined;
                let var5 = Number.MAX_VALUE;
                for (let var6 = 0; var6 < this.field_4254.length; var6++) {
                    const var7 = this.field_4254[var6].method_2478();
                    if (var7 < var5 && var7 < this.field_4254[var6].method_2479()) {
                        var4 = var6;
                        var5 = var7;
                    }
                }
                if (var4 !== undefined) {
                    (this.field_4254[var4].method_2116 as (arg0: typeof var1) => void)(var1);
                }
                continue;
            }
            if (var2 === AssetJobStatus2.field_1842) {
                continue;
            }
            if (var2 === AssetJobStatus2.FINISHED) {
                (var1 as typeof var1 & { unlink2: () => void }).unlink2();
                continue;
            }
            throw new Error('1053 ' + var2);
        }
        for (let var8 = 0; var8 < this.field_4254.length; var8++) {
            this.field_4254[var8].service();
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
