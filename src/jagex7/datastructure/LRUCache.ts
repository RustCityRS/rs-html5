import { LinkedList } from './LinkedList';

// Candidate method: _bfn = reset
// Candidate method: _ooo = removeValue
// Candidate method: _oos = clean

// 831 obf: bootstrap.ta
export class LRUCache<T extends {} = {}> {
    // 831 obf: bootstrap.ta._qn
    readonly cacheSize: number;
    // 831 obf: bootstrap.ta._ook
    private field_852: number;
    // 831 obf: bootstrap.ta._qs
    readonly method_157;
    // 831 obf: bootstrap.ta._qr
    readonly method_158;
    // 831 obf: bootstrap.ta.data
    data: Record<number, T | null | undefined>;
    // 831 obf: bootstrap.ta._ool
    private readonly field_853: LinkedList;
    // 831 obf: bootstrap.ta._oom
    private field_854: number;

    // 831 obf: bootstrap.ta.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._qn
        cacheSize: number;
        // 831 obf: bootstrap._qs
        method_157?(arg0: NoInfer<T>): void;
        // 831 obf: bootstrap._qr
        method_158?(arg0: NoInfer<T>): void;
    }) {
        if (arg0.cacheSize === undefined) {
            throw new Error('655 ');
        }

        this.method_157 = null;
        this.method_158 = null;
        this.data = {};
        this.field_853 = new LinkedList();
        this.field_854 = 0;

        this.cacheSize = arg0.cacheSize;
        this.field_852 = this.cacheSize;
        if (arg0.method_157 !== undefined && arg0.method_157 !== null) {
            this.method_157 = arg0.method_157;
        }
        if (arg0.method_158 !== undefined && arg0.method_158 !== null) {
            this.method_158 = arg0.method_158;
        }
    }

    // 831 obf: bootstrap.ta.find
    find(arg0: number): T | null {
        const var1 = this.data[arg0];
        if (var1 !== undefined && var1 !== null) {
            (this.field_853.unlink as ((arg0: typeof var1) => void) & typeof this.field_853.unlink)(var1);
            (this.field_853.method_151 as ((arg0: typeof var1) => void) & typeof this.field_853.method_151)(var1);
            (var1 as typeof var1 & { lastUseCycle: number }).lastUseCycle = this.field_854;
        }
        if (var1 === undefined) {
            return null;
        } else {
            return var1;
        }
    }

    // 831 obf: bootstrap.ta.remove
    remove(arg0: number): void {
        (this.method_159 as ((arg0: {} | null) => void) & typeof this.method_159)(this.find(arg0));
    }

    // 831 obf: bootstrap.ta._ooo
    method_159(
        arg0: {
            // 831 obf: bootstrap._oop
            field_850: number;
            // 831 obf: bootstrap._ooq
            field_851: number;
        } | null
    ): void {
        if (arg0 !== null) {
            this.data[arg0.field_850] = null;
            (this.field_853.unlink as ((arg0_2: typeof arg0) => void) & typeof this.field_853.unlink)(arg0);
            if (this.method_157 !== null) {
                (this.method_157 as ((arg0_2: typeof arg0) => void) & typeof this.method_157)(arg0);
            }
            this.field_852 += arg0.field_851;
        }
    }

    // 831 obf: bootstrap.ta.put
    put(arg0: T, arg1: number, arg2: number): void;

    // 831 obf: bootstrap.ta.put
    put(
        arg0: T &
            Partial<{
                // 831 obf: bootstrap._oop
                field_850: number;
                // 831 obf: bootstrap._ooq
                field_851: number;
                // 831 obf: bootstrap._oon
                lastUseCycle: number;
            }>,
        arg1: number,
        arg2: number
    ): void {
        if (arg1 > this.cacheSize) {
            throw new Error('656 ' + arg1 + '656 ');
        }
        this.remove(arg2);
        this.field_852 -= arg1;
        while (this.field_852 < 0) {
            const var1 = this.field_853.getFirst();
            this.method_159(
                var1 as {
                    // 831 obf: bootstrap._oop
                    field_850: number;
                    // 831 obf: bootstrap._ooq
                    field_851: number;
                } | null
            );
        }
        arg0.field_850 = arg2;
        arg0.field_851 = arg1;
        arg0.lastUseCycle = this.field_854;
        this.data[arg2] = arg0;
        (this.field_853.method_151 as ((arg0_2: typeof arg0) => void) & typeof this.field_853.method_151)(arg0);
        if (this.method_158 !== null) {
            this.method_158(arg0);
        }
    }

    // 831 obf: bootstrap.ta._oos
    method_160(arg0: number): void {
        this.field_854++;
        for (let var1 = this.field_853.getFirst(); var1 !== null; var1 = this.field_853.getNext()) {
            if (this.field_854 - (var1 as typeof var1 & { lastUseCycle: number }).lastUseCycle > arg0) {
                (this.method_159 as ((arg0: typeof var1) => void) & typeof this.method_159)(var1);
            } else {
                break;
            }
        }
    }

    // 831 obf: bootstrap.ta._bfn
    method_154(): void {
        for (let var1 = this.field_853.getFirst(); var1 !== null; var1 = this.field_853.getNext()) {
            (this.method_159 as ((arg0: typeof var1) => void) & typeof this.method_159)(var1);
        }
        this.field_853.method_154();
        this.field_852 = this.cacheSize;
    }

    // 831 obf: bootstrap.ta._jfi
    getRemaining(): number {
        return this.field_852;
    }

    // 831 obf: bootstrap.ta._hqp
    method_161(): number {
        return this.cacheSize;
    }

    // 831 obf: bootstrap.ta._dxo
    getRecents(): LinkedList {
        return this.field_853;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
