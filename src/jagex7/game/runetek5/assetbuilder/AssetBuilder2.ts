import { PriorityList } from '../../../datastructure/PriorityList';
import { AssetJobResult } from './AssetJobResult';
import { AssetJobStatus2 } from './AssetJobStatus2';
import { LocalAssetWorker } from './LocalAssetWorker';
import { ThreadedAssetWorker } from './ThreadedAssetWorker';

// 855 obf: bootstrap.biq
export class AssetBuilder2 {
    // 855 obf: bootstrap.biq._bj
    readonly js5ResourceProvider: unknown;
    // 855 obf: bootstrap.biq._il
    readonly field_1634: unknown;
    // 855 obf: bootstrap.biq._jje
    private readonly field_3560: number;
    // 855 obf: bootstrap.biq._jjf
    private readonly field_3561: number;
    // 855 obf: bootstrap.biq._jjg
    private readonly field_3562: number;
    // 855 obf: bootstrap.biq._jji
    private readonly field_3563: (ThreadedAssetWorker | LocalAssetWorker)[];
    // 855 obf: bootstrap.biq._eie
    readonly field_3049: number;
    // 855 obf: bootstrap.biq._jjj
    field_3564!: {
        method_1551: (arg0: unknown) => boolean | undefined;
        add: (
            arg0: {
                // 855 obf: bootstrap._dos
                method_235: () => unknown;

                // 855 obf: bootstrap._dpt
                method_1965: (arg0: number) => void;

                // 855 obf: bootstrap._dpl
                method_1962: () => void;
            },
            arg1: unknown
        ) => boolean;
        getFirst: () => unknown;
        getNext: () => unknown;
    };
    // 855 obf: bootstrap.biq.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number, arg5: number) {
        this.js5ResourceProvider = arg0;
        this.field_1634 = arg1;
        this.field_3560 = arg2;
        this.field_3561 = arg3;
        this.field_3562 = arg4;
        this.field_3563 = new Array<ThreadedAssetWorker | LocalAssetWorker>((this as this & { workerCount: number }).workerCount);
        for (let var1 = 0; var1 < this.field_3560; var1++) {
            this.field_3563[var1] = new ThreadedAssetWorker(var1, this.field_3562);
        }
        for (let var2 = this.field_3560; var2 < this.field_3560 + this.field_3561; var2++) {
            this.field_3563[var2] = new LocalAssetWorker(var2, this.field_3562);
        }
        this.field_3049 = arg5;
        (this.field_3564 as
            | {
                  method_1551: (arg0: unknown) => unknown;
                  add: (
                      arg0: {
                          // 855 obf: bootstrap._dos
                          method_235: () => unknown;

                          // 855 obf: bootstrap._dpt
                          method_1965: (arg0: number) => void;

                          // 855 obf: bootstrap._dpl
                          method_1962: () => void;
                      },
                      arg1: unknown
                  ) => unknown;
                  getFirst: () => unknown;
                  getNext: () => unknown;
              }
            | PriorityList) = PriorityList({
            field_1771: this.field_3049,
            field_1770: 2
        });
    }

    // 855 obf: bootstrap.biq._jjl
    method_2000(arg0: unknown): boolean | undefined {
        return this.field_3564.method_1551(arg0);
    }

    // 855 obf: bootstrap.biq._jjm
    method_2001(arg0: {
        // 855 obf: bootstrap._dos
        method_235: () => unknown;

        // 855 obf: bootstrap._dpt
        method_1965: (arg0: number) => void;

        // 855 obf: bootstrap._dpl
        method_1962: () => void;
    }): void {
        const var1 = this.field_3564.add(arg0, arg0.method_235());
        if (!var1) {
            arg0.method_1965(AssetJobResult.CANCELLED);
        } else {
            arg0.method_1962();
        }
    }

    // 855 obf: bootstrap.biq._pn
    service(): void {
        for (let var1 = this.field_3564.getFirst(); var1 !== null; var1 = this.field_3564.getNext()) {
            let var2 = (var1 as typeof var1 & { method_1507: () => unknown }).method_1507();
            if (var2 === AssetJobStatus2.field_2072) {
                const var3 = (var1 as typeof var1 & { method_1804: (arg0: unknown, arg1: unknown) => unknown }).method_1804(
                    this.js5ResourceProvider,
                    this.field_1634
                );
                if (var3 === null) {
                    continue;
                } else if (var3 === undefined) {
                    (var1 as typeof var1 & { method_1965: (arg0: number) => void }).method_1965(AssetJobResult.field_2160);
                    continue;
                } else {
                    (var1 as typeof var1 & { method_1963: () => void }).method_1963();
                    var2 = (var1 as typeof var1 & { method_1507: () => unknown }).method_1507();
                }
            }
            if (var2 === AssetJobStatus2.field_2162) {
                let var4: number | undefined = undefined;
                let var5 = Number.MAX_VALUE;
                for (let var6 = 0; var6 < this.field_3563.length; var6++) {
                    const var7 = this.field_3563[var6].method_2803();
                    if (var7 < var5 && var7 < this.field_3563[var6].method_2804()) {
                        var4 = var6;
                        var5 = var7;
                    }
                }
                if (var4 !== undefined) {
                    (this.field_3563[var4].method_2001 as (arg0: typeof var1) => void)(var1);
                }
                continue;
            }
            if (var2 === AssetJobStatus2.field_2073) {
                continue;
            }
            if (var2 === AssetJobStatus2.FINISHED) {
                (var1 as typeof var1 & { unlink2: () => void }).unlink2();
                continue;
            }
            throw new Error('1108 ' + var2);
        }
        for (let var8 = 0; var8 < this.field_3563.length; var8++) {
            this.field_3563[var8].service();
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
