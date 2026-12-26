import { LinkedList } from './LinkedList';

// Candidate method: _bel = reset
// Candidate method: _oop = removeValue
// Candidate method: _oos = clean

// 855 obf: bootstrap.pd
export class LRUCache<T extends {} = {}> {
    // 855 obf: bootstrap.pd._qh
    readonly cacheSize: number;
    // 855 obf: bootstrap.pd._ooi
    private field_796: number;
    // 855 obf: bootstrap.pd._ql
    readonly method_451;
    // 855 obf: bootstrap.pd._qk
    readonly method_452;
    // 855 obf: bootstrap.pd.data
    data: Record<number, T | null | undefined>;
    // 855 obf: bootstrap.pd._ook
    private readonly field_797: LinkedList;
    // 855 obf: bootstrap.pd._oom
    private field_798: number;

    // 855 obf: bootstrap.pd.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._qh
        cacheSize: number;
        // 855 obf: bootstrap._ql
        method_451?(arg0: NoInfer<T>): void;
        // 855 obf: bootstrap._qk
        method_452?(arg0: NoInfer<T>): void;
    }) {
        if (arg0.cacheSize === undefined) {
            throw new Error('1451 ');
        }

        this.method_451 = null;
        this.method_452 = null;
        this.data = {};
        this.field_797 = new LinkedList();
        this.field_798 = 0;

        this.cacheSize = arg0.cacheSize;
        this.field_796 = this.cacheSize;
        if (arg0.method_451 !== undefined && arg0.method_451 !== null) {
            this.method_451 = arg0.method_451;
        }
        if (arg0.method_452 !== undefined && arg0.method_452 !== null) {
            this.method_452 = arg0.method_452;
        }
    }

    // 855 obf: bootstrap.pd.find
    find(arg0: number): T | null {
        const var1 = this.data[arg0];
        if (var1 !== undefined && var1 !== null) {
            (this.field_797.unlink as ((arg0: typeof var1) => void) & typeof this.field_797.unlink)(var1);
            (this.field_797.method_446 as ((arg0: typeof var1) => void) & typeof this.field_797.method_446)(var1);
            (var1 as typeof var1 & { lastUseCycle: number }).lastUseCycle = this.field_798;
        }
        if (var1 === undefined) {
            return null;
        } else {
            return var1;
        }
    }

    // 855 obf: bootstrap.pd.remove
    remove(arg0: number): void {
        (this.method_453 as ((arg0: {} | null) => void) & typeof this.method_453)(this.find(arg0));
    }

    // 855 obf: bootstrap.pd._oop
    method_453(
        arg0: {
            // 855 obf: bootstrap._ooq
            field_794: number;
            // 855 obf: bootstrap._oor
            field_795: number;
        } | null
    ): void {
        if (arg0 !== null) {
            this.data[arg0.field_794] = null;
            (this.field_797.unlink as ((arg0_2: typeof arg0) => void) & typeof this.field_797.unlink)(arg0);
            if (this.method_451 !== null) {
                (this.method_451 as ((arg0_2: typeof arg0) => void) & typeof this.method_451)(arg0);
            }
            this.field_796 += arg0.field_795;
        }
    }

    // 855 obf: bootstrap.pd.put
    put(arg0: T, arg1: number, arg2: number): void;

    // 855 obf: bootstrap.pd.put
    put(
        arg0: T &
            Partial<{
                // 855 obf: bootstrap._ooq
                field_794: number;
                // 855 obf: bootstrap._oor
                field_795: number;
                // 855 obf: bootstrap._ooo
                lastUseCycle: number;
            }>,
        arg1: number,
        arg2: number
    ): void {
        if (arg1 > this.cacheSize) {
            throw new Error('1452 ' + arg1 + '1452 ');
        }
        this.remove(arg2);
        this.field_796 -= arg1;
        while (this.field_796 < 0) {
            const var1 = this.field_797.getFirst();
            this.method_453(
                var1 as {
                    // 855 obf: bootstrap._ooq
                    field_794: number;
                    // 855 obf: bootstrap._oor
                    field_795: number;
                } | null
            );
        }
        arg0.field_794 = arg2;
        arg0.field_795 = arg1;
        arg0.lastUseCycle = this.field_798;
        this.data[arg2] = arg0;
        (this.field_797.method_446 as ((arg0_2: typeof arg0) => void) & typeof this.field_797.method_446)(arg0);
        if (this.method_452 !== null) {
            this.method_452(arg0);
        }
    }

    // 855 obf: bootstrap.pd._oos
    method_454(arg0: number): void {
        this.field_798++;
        for (let var1 = this.field_797.getFirst(); var1 !== null; var1 = this.field_797.getNext()) {
            if (this.field_798 - (var1 as typeof var1 & { lastUseCycle: number }).lastUseCycle > arg0) {
                (this.method_453 as ((arg0: typeof var1) => void) & typeof this.method_453)(var1);
            } else {
                break;
            }
        }
    }

    // 855 obf: bootstrap.pd._bel
    method_380(): void {
        for (let var1 = this.field_797.getFirst(); var1 !== null; var1 = this.field_797.getNext()) {
            (this.method_453 as ((arg0: typeof var1) => void) & typeof this.method_453)(var1);
        }
        this.field_797.method_380();
        this.field_796 = this.cacheSize;
    }

    // 855 obf: bootstrap.pd._jdc
    getRemaining(): number {
        return this.field_796;
    }

    // 855 obf: bootstrap.pd._hpm
    method_455(): number {
        return this.cacheSize;
    }

    // 855 obf: bootstrap.pd._due
    getRecents(): LinkedList {
        return this.field_797;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
