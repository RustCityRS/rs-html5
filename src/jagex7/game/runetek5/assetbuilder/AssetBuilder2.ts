import { PriorityList } from '../../../datastructure/PriorityList';
import { AssetJobResult } from './AssetJobResult';
import { AssetJobStatus2 } from './AssetJobStatus2';
import { LocalAssetWorker } from './LocalAssetWorker';
import { ThreadedAssetWorker } from './ThreadedAssetWorker';

// 854 obf: bootstrap.bwm
export class AssetBuilder2 {
    // 854 obf: bootstrap.bwm._bj
    readonly js5ResourceProvider: unknown;
    // 854 obf: bootstrap.bwm._iv
    readonly field_1662: unknown;
    // 854 obf: bootstrap.bwm._jjb
    private readonly field_4137: number;
    // 854 obf: bootstrap.bwm._jjd
    private readonly field_4138: number;
    // 854 obf: bootstrap.bwm._jje
    private readonly field_4139: number;
    // 854 obf: bootstrap.bwm._jjg
    private readonly field_4140: (ThreadedAssetWorker | LocalAssetWorker)[];
    // 854 obf: bootstrap.bwm._ejb
    readonly field_1913: number;
    // 854 obf: bootstrap.bwm._jjh
    field_4141!: {
        method_1124: (arg0: unknown) => boolean | undefined;
        add: (
            arg0: {
                // 854 obf: bootstrap._dpn
                method_976: () => unknown;

                // 854 obf: bootstrap._dqm
                method_1540: (arg0: number) => void;

                // 854 obf: bootstrap._dqf
                method_1537: () => void;
            },
            arg1: unknown
        ) => boolean;
        method_517: () => unknown;
        method_518: () => unknown;
    };
    // 854 obf: bootstrap.bwm.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number, arg5: number) {
        this.js5ResourceProvider = arg0;
        this.field_1662 = arg1;
        this.field_4137 = arg2;
        this.field_4138 = arg3;
        this.field_4139 = arg4;
        this.field_4140 = new Array<ThreadedAssetWorker | LocalAssetWorker>((this as this & { workerCount: number }).workerCount);
        for (let var1 = 0; var1 < this.field_4137; var1++) {
            this.field_4140[var1] = new ThreadedAssetWorker(var1, this.field_4139);
        }
        for (let var2 = this.field_4137; var2 < this.field_4137 + this.field_4138; var2++) {
            this.field_4140[var2] = new LocalAssetWorker(var2, this.field_4139);
        }
        this.field_1913 = arg5;
        (this.field_4141 as
            | {
                  method_1124: (arg0: unknown) => unknown;
                  add: (
                      arg0: {
                          // 854 obf: bootstrap._dpn
                          method_976: () => unknown;

                          // 854 obf: bootstrap._dqm
                          method_1540: (arg0: number) => void;

                          // 854 obf: bootstrap._dqf
                          method_1537: () => void;
                      },
                      arg1: unknown
                  ) => unknown;
                  method_517: () => unknown;
                  method_518: () => unknown;
              }
            | PriorityList) = PriorityList({
            field_1152: this.field_1913,
            field_1151: 2
        });
    }

    // 854 obf: bootstrap.bwm._jji
    method_1799(arg0: unknown): boolean | undefined {
        return this.field_4141.method_1124(arg0);
    }

    // 854 obf: bootstrap.bwm._jjj
    method_1800(arg0: {
        // 854 obf: bootstrap._dpn
        method_976: () => unknown;

        // 854 obf: bootstrap._dqm
        method_1540: (arg0: number) => void;

        // 854 obf: bootstrap._dqf
        method_1537: () => void;
    }): void {
        const var1 = this.field_4141.add(arg0, arg0.method_976());
        if (!var1) {
            arg0.method_1540(AssetJobResult.CANCELLED);
        } else {
            arg0.method_1537();
        }
    }

    // 854 obf: bootstrap.bwm._pu
    service(): void {
        for (let var1 = this.field_4141.method_517(); var1 !== null; var1 = this.field_4141.method_518()) {
            let var2 = (var1 as typeof var1 & { method_974: () => unknown }).method_974();
            if (var2 === AssetJobStatus2.field_999) {
                const var3 = (var1 as typeof var1 & { method_985: (arg0: unknown, arg1: unknown) => unknown }).method_985(
                    this.js5ResourceProvider,
                    this.field_1662
                );
                if (var3 === null) {
                    continue;
                } else if (var3 === undefined) {
                    (var1 as typeof var1 & { method_1540: (arg0: number) => void }).method_1540(AssetJobResult.field_1571);
                    continue;
                } else {
                    (var1 as typeof var1 & { method_1538: () => void }).method_1538();
                    var2 = (var1 as typeof var1 & { method_974: () => unknown }).method_974();
                }
            }
            if (var2 === AssetJobStatus2.field_1573) {
                let var4: number | undefined = undefined;
                let var5 = Number.MAX_VALUE;
                for (let var6 = 0; var6 < this.field_4140.length; var6++) {
                    const var7 = this.field_4140[var6].method_2000();
                    if (var7 < var5 && var7 < this.field_4140[var6].method_2001()) {
                        var4 = var6;
                        var5 = var7;
                    }
                }
                if (var4 !== undefined) {
                    (this.field_4140[var4].method_1800 as (arg0: typeof var1) => void)(var1);
                }
                continue;
            }
            if (var2 === AssetJobStatus2.field_1000) {
                continue;
            }
            if (var2 === AssetJobStatus2.FINISHED) {
                (var1 as typeof var1 & { unlink2: () => void }).unlink2();
                continue;
            }
            throw new Error('1317 ' + var2);
        }
        for (let var8 = 0; var8 < this.field_4140.length; var8++) {
            this.field_4140[var8].service();
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
