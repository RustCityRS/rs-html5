import { PriorityList } from '../../../datastructure/PriorityList';
import { AssetJobResult } from './AssetJobResult';
import { AssetJobStatus2 } from './AssetJobStatus2';
import { LocalAssetWorker } from './LocalAssetWorker';
import { ThreadedAssetWorker } from './ThreadedAssetWorker';

// 780 obf: bootstrap.bfw
export class AssetBuilder2 {
    // 780 obf: bootstrap.bfw._bo
    readonly js5ResourceProvider: unknown;
    // 780 obf: bootstrap.bfw._ib
    readonly field_1427: unknown;
    // 780 obf: bootstrap.bfw._iyk
    private readonly field_4081: number;
    // 780 obf: bootstrap.bfw._iym
    private readonly field_4082: number;
    // 780 obf: bootstrap.bfw._iyn
    private readonly field_4083: number;
    // 780 obf: bootstrap.bfw._iyo
    private readonly field_4084: (ThreadedAssetWorker | LocalAssetWorker)[];
    // 780 obf: bootstrap.bfw._egt
    readonly field_3265: number;
    // 780 obf: bootstrap.bfw._iyp
    field_4085!: {
        method_517: (arg0: unknown) => unknown;
        add: (
            arg0: {
                // 780 obf: bootstrap._dpr
                method_1142: () => unknown;

                // 780 obf: bootstrap._dqq
                method_1872: (arg0: number) => void;

                // 780 obf: bootstrap._dqj
                method_1869: () => void;
            },
            arg1: unknown
        ) => unknown;
        method_382: () => unknown;
        method_383: () => unknown;
    };
    // 780 obf: bootstrap.bfw.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number, arg5: number) {
        this.js5ResourceProvider = arg0;
        this.field_1427 = arg1;
        this.field_4081 = arg2;
        this.field_4082 = arg3;
        this.field_4083 = arg4;
        this.field_4084 = new Array<ThreadedAssetWorker | LocalAssetWorker>((this as this & { workerCount: number }).workerCount);
        for (let var1 = 0; var1 < this.field_4081; var1++) {
            this.field_4084[var1] = new ThreadedAssetWorker(var1, this.field_4083);
        }
        for (let var2 = this.field_4081; var2 < this.field_4081 + this.field_4082; var2++) {
            this.field_4084[var2] = new LocalAssetWorker(var2, this.field_4083);
        }
        this.field_3265 = arg5;
        (this.field_4085 as
            | {
                  method_517: (arg0: unknown) => unknown;
                  add: (
                      arg0: {
                          // 780 obf: bootstrap._dpr
                          method_1142: () => unknown;

                          // 780 obf: bootstrap._dqq
                          method_1872: (arg0: number) => void;

                          // 780 obf: bootstrap._dqj
                          method_1869: () => void;
                      },
                      arg1: unknown
                  ) => unknown;
                  method_382: () => unknown;
                  method_383: () => unknown;
              }
            | PriorityList) = PriorityList({
            field_733: this.field_3265,
            field_732: 2
        });
    }

    // 780 obf: bootstrap.bfw._iyr
    method_1978(arg0: unknown): unknown {
        return this.field_4085.method_517(arg0);
    }

    // 780 obf: bootstrap.bfw._iys
    method_1979(arg0: {
        // 780 obf: bootstrap._dpr
        method_1142: () => unknown;

        // 780 obf: bootstrap._dqq
        method_1872: (arg0: number) => void;

        // 780 obf: bootstrap._dqj
        method_1869: () => void;
    }): void {
        const var1 = this.field_4085.add(arg0, arg0.method_1142());
        if (!var1) {
            arg0.method_1872(AssetJobResult.CANCELLED);
        } else {
            arg0.method_1869();
        }
    }

    // 780 obf: bootstrap.bfw._oy
    method_452(): void {
        for (let var1 = this.field_4085.method_382(); var1 !== null; var1 = this.field_4085.method_383()) {
            let var2 = (var1 as typeof var1 & { method_1771: () => unknown }).method_1771();
            if (var2 === AssetJobStatus2.field_2182) {
                const var3 = (var1 as typeof var1 & { method_1773: (arg0: unknown, arg1: unknown) => unknown }).method_1773(
                    this.js5ResourceProvider,
                    this.field_1427
                );
                if (var3 === null) {
                    continue;
                } else if (var3 === undefined) {
                    (var1 as typeof var1 & { method_1872: (arg0: number) => void }).method_1872(AssetJobResult.field_2531);
                    continue;
                } else {
                    (var1 as typeof var1 & { method_1870: () => void }).method_1870();
                    var2 = (var1 as typeof var1 & { method_1771: () => unknown }).method_1771();
                }
            }
            if (var2 === AssetJobStatus2.field_2533) {
                let var4: number | undefined = undefined;
                let var5 = Number.MAX_VALUE;
                for (let var6 = 0; var6 < this.field_4084.length; var6++) {
                    const var7 = this.field_4084[var6].method_1779();
                    if (var7 < var5 && var7 < this.field_4084[var6].method_2906()) {
                        var4 = var6;
                        var5 = var7;
                    }
                }
                if (var4 !== undefined) {
                    (this.field_4084[var4].method_1979 as (arg0: typeof var1) => void)(var1);
                }
                continue;
            }
            if (var2 === AssetJobStatus2.field_2183) {
                continue;
            }
            if (var2 === AssetJobStatus2.FINISHED) {
                (var1 as typeof var1 & { unlink2: () => void }).unlink2();
                continue;
            }
            throw new Error('931 ' + var2);
        }
        for (let var8 = 0; var8 < this.field_4084.length; var8++) {
            this.field_4084[var8].method_452();
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
