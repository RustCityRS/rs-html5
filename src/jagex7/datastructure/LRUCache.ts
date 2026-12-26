import { LinkedList } from './LinkedList';

// Candidate method: _bkh = reset
// Candidate method: _oal = removeValue
// Candidate method: _oao = clean

// 789 obf: bootstrap.xk
export class LRUCache<T extends {} = {}> {
    // 789 obf: bootstrap.xk._pz
    readonly cacheSize: number;
    // 789 obf: bootstrap.xk._oae
    private field_734: number;
    // 789 obf: bootstrap.xk._qc
    readonly method_585;
    // 789 obf: bootstrap.xk._qb
    readonly method_586;
    // 789 obf: bootstrap.xk.data
    data: Record<number, T | null | undefined>;
    // 789 obf: bootstrap.xk._oaf
    private readonly field_735: LinkedList;
    // 789 obf: bootstrap.xk._oah
    private field_736: number;

    // 789 obf: bootstrap.xk.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._pz
        cacheSize: number;
        // 789 obf: bootstrap._qc
        method_585?(arg0: NoInfer<T>): void;
        // 789 obf: bootstrap._qb
        method_586?(arg0: NoInfer<T>): void;
    }) {
        if (arg0.cacheSize === undefined) {
            throw new Error('1082 ');
        }

        this.method_585 = null;
        this.method_586 = null;
        this.data = {};
        this.field_735 = new LinkedList();
        this.field_736 = 0;

        this.cacheSize = arg0.cacheSize;
        this.field_734 = this.cacheSize;
        if (arg0.method_585 !== undefined && arg0.method_585 !== null) {
            this.method_585 = arg0.method_585;
        }
        if (arg0.method_586 !== undefined && arg0.method_586 !== null) {
            this.method_586 = arg0.method_586;
        }
    }

    // 789 obf: bootstrap.xk.find
    find(arg0: number): T | null {
        const var1 = this.data[arg0];
        if (var1 !== undefined && var1 !== null) {
            (this.field_735.unlink as ((arg0: typeof var1) => void) & typeof this.field_735.unlink)(var1);
            (this.field_735.method_580 as ((arg0: typeof var1) => void) & typeof this.field_735.method_580)(var1);
            (var1 as typeof var1 & { lastUseCycle: number }).lastUseCycle = this.field_736;
        }
        if (var1 === undefined) {
            return null;
        } else {
            return var1;
        }
    }

    // 789 obf: bootstrap.xk.remove
    remove(arg0: number): void {
        (this.method_587 as ((arg0: {} | null) => void) & typeof this.method_587)(this.find(arg0));
    }

    // 789 obf: bootstrap.xk._oal
    method_587(
        arg0: {
            // 789 obf: bootstrap._oam
            field_732: number;
            // 789 obf: bootstrap._oan
            field_733: number;
        } | null
    ): void {
        if (arg0 !== null) {
            this.data[arg0.field_732] = null;
            (this.field_735.unlink as ((arg0_2: typeof arg0) => void) & typeof this.field_735.unlink)(arg0);
            if (this.method_585 !== null) {
                (this.method_585 as ((arg0_2: typeof arg0) => void) & typeof this.method_585)(arg0);
            }
            this.field_734 += arg0.field_733;
        }
    }

    // 789 obf: bootstrap.xk.put
    put(arg0: T, arg1: number, arg2: number): void;

    // 789 obf: bootstrap.xk.put
    put(
        arg0: T &
            Partial<{
                // 789 obf: bootstrap._oam
                field_732: number;
                // 789 obf: bootstrap._oan
                field_733: number;
                // 789 obf: bootstrap._oaj
                lastUseCycle: number;
            }>,
        arg1: number,
        arg2: number
    ): void {
        if (arg1 > this.cacheSize) {
            throw new Error('1083 ' + arg1 + '1083 ');
        }
        this.remove(arg2);
        this.field_734 -= arg1;
        while (this.field_734 < 0) {
            const var1 = this.field_735.method_150();
            this.method_587(
                var1 as {
                    // 789 obf: bootstrap._oam
                    field_732: number;
                    // 789 obf: bootstrap._oan
                    field_733: number;
                } | null
            );
        }
        arg0.field_732 = arg2;
        arg0.field_733 = arg1;
        arg0.lastUseCycle = this.field_736;
        this.data[arg2] = arg0;
        (this.field_735.method_580 as ((arg0_2: typeof arg0) => void) & typeof this.field_735.method_580)(arg0);
        if (this.method_586 !== null) {
            this.method_586(arg0);
        }
    }

    // 789 obf: bootstrap.xk._oao
    method_588(arg0: number): void {
        this.field_736++;
        for (let var1 = this.field_735.method_150(); var1 !== null; var1 = this.field_735.method_151()) {
            if (this.field_736 - (var1 as typeof var1 & { lastUseCycle: number }).lastUseCycle > arg0) {
                (this.method_587 as ((arg0: typeof var1) => void) & typeof this.method_587)(var1);
            } else {
                break;
            }
        }
    }

    // 789 obf: bootstrap.xk._bkh
    method_444(): void {
        for (let var1 = this.field_735.method_150(); var1 !== null; var1 = this.field_735.method_151()) {
            (this.method_587 as ((arg0: typeof var1) => void) & typeof this.method_587)(var1);
        }
        this.field_735.method_444();
        this.field_734 = this.cacheSize;
    }

    // 789 obf: bootstrap.xk._iul
    method_275(): number {
        return this.field_734;
    }

    // 789 obf: bootstrap.xk._hlc
    method_589(): number {
        return this.cacheSize;
    }

    // 789 obf: bootstrap.xk._dvo
    getRecents(): LinkedList {
        return this.field_735;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
