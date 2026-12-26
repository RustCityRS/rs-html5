// Candidate method: _cwn = destruct

// 822 obf: bootstrap.bgz
export class FastPool<T = unknown> {
    // 822 obf: bootstrap.bgz._xir
    private readonly constructorFunc: { apply: (arg0: undefined, arg1: unknown) => T };
    // 822 obf: bootstrap.bgz._xit
    private readonly destructorFunc: { call: (arg0: unknown) => void };
    // 822 obf: bootstrap.bgz._xiu
    private readonly resetFunc: { apply: (arg0: unknown, arg1: unknown) => void };
    // 822 obf: bootstrap.bgz._qc
    readonly cacheSize: number;
    // 822 obf: bootstrap.bgz._xiw
    private readonly pooledData: (T | undefined)[];
    // 822 obf: bootstrap.bgz._xiy
    private poolCursor: number;

    // 822 obf: bootstrap.bgz.<init>
    constructor(
        arg0: { apply: (arg0: undefined, arg1: unknown) => T },
        arg1: { call: (arg0: unknown) => void },
        arg2: { apply: (arg0: unknown, arg1: unknown) => void },
        arg3: number
    ) {
        this.constructorFunc = arg0;
        this.destructorFunc = arg1;
        this.resetFunc = arg2;
        this.cacheSize = arg3 || 50;
        this.pooledData = new Array<undefined>(this.cacheSize);
        this.poolCursor = 0;
    }

    // 822 obf: bootstrap.bgz.get
    get(): T {
        if (this.poolCursor > 0) {
            const index = --this.poolCursor;
            const var1 = this.pooledData[index];
            this.pooledData[index] = undefined;
            if (this.resetFunc !== undefined) {
                this.resetFunc.apply(var1, arguments);
            }
            return var1!;
        } else {
            const var2 = this.constructorFunc.apply(undefined, arguments);
            return var2;
        }
    }

    // 822 obf: bootstrap.bgz._cwn
    method_3(arg0: T): void {
        if (this.poolCursor < this.cacheSize) {
            if (this.destructorFunc !== undefined) {
                this.destructorFunc.call(arg0);
            }
            this.pooledData[this.poolCursor++] = arg0;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
