import { LinkedList } from './LinkedList';

// Candidate method: _bkr = reset
// Candidate method: _ntc = removeValue
// Candidate method: _nti = clean

// 780 obf: bootstrap.bgu
export class LRUCache<T extends {} = {}> {
    // 780 obf: bootstrap.bgu._qb
    readonly cacheSize: number;
    // 780 obf: bootstrap.bgu._nsv
    private field_743: number;
    // 780 obf: bootstrap.bgu._qe
    readonly method_526;
    // 780 obf: bootstrap.bgu._qd
    readonly method_527;
    // 780 obf: bootstrap.bgu.data
    data: Record<number, T | null | undefined>;
    // 780 obf: bootstrap.bgu._nsx
    private readonly field_744: LinkedList;
    // 780 obf: bootstrap.bgu._nsy
    private field_745: number;

    // 780 obf: bootstrap.bgu.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._qb
        cacheSize: number;
        // 780 obf: bootstrap._qe
        method_526?(arg0: NoInfer<T>): void;
        // 780 obf: bootstrap._qd
        method_527?(arg0: NoInfer<T>): void;
    }) {
        if (arg0.cacheSize === undefined) {
            throw new Error('1258 ');
        }

        this.method_526 = null;
        this.method_527 = null;
        this.data = {};
        this.field_744 = new LinkedList();
        this.field_745 = 0;

        this.cacheSize = arg0.cacheSize;
        this.field_743 = this.cacheSize;
        if (arg0.method_526 !== undefined && arg0.method_526 !== null) {
            this.method_526 = arg0.method_526;
        }
        if (arg0.method_527 !== undefined && arg0.method_527 !== null) {
            this.method_527 = arg0.method_527;
        }
    }

    // 780 obf: bootstrap.bgu.find
    find(arg0: number): T | null {
        const var1 = this.data[arg0];
        if (var1 !== undefined && var1 !== null) {
            (this.field_744.unlink as ((arg0: typeof var1) => void) & typeof this.field_744.unlink)(var1);
            (this.field_744.method_521 as ((arg0: typeof var1) => void) & typeof this.field_744.method_521)(var1);
            (var1 as typeof var1 & { lastUseCycle: number }).lastUseCycle = this.field_745;
        }
        if (var1 === undefined) {
            return null;
        } else {
            return var1;
        }
    }

    // 780 obf: bootstrap.bgu.remove
    remove(arg0: number): void {
        (this.method_528 as ((arg0: {} | null) => void) & typeof this.method_528)(this.find(arg0));
    }

    // 780 obf: bootstrap.bgu._ntc
    method_528(
        arg0: {
            // 780 obf: bootstrap._nte
            field_741: number;
            // 780 obf: bootstrap._ntg
            field_742: number;
        } | null
    ): void {
        if (arg0 !== null) {
            this.data[arg0.field_741] = null;
            (this.field_744.unlink as ((arg0_2: typeof arg0) => void) & typeof this.field_744.unlink)(arg0);
            if (this.method_526 !== null) {
                (this.method_526 as ((arg0_2: typeof arg0) => void) & typeof this.method_526)(arg0);
            }
            this.field_743 += arg0.field_742;
        }
    }

    // 780 obf: bootstrap.bgu.put
    put(arg0: T, arg1: number, arg2: number): void;

    // 780 obf: bootstrap.bgu.put
    put(
        arg0: T &
            Partial<{
                // 780 obf: bootstrap._nte
                field_741: number;
                // 780 obf: bootstrap._ntg
                field_742: number;
                // 780 obf: bootstrap._nta
                lastUseCycle: number;
            }>,
        arg1: number,
        arg2: number
    ): void {
        if (arg1 > this.cacheSize) {
            throw new Error('1259 ' + arg1 + '1259 ');
        }
        this.remove(arg2);
        this.field_743 -= arg1;
        while (this.field_743 < 0) {
            const var1 = this.field_744.method_382();
            this.method_528(
                var1 as {
                    // 780 obf: bootstrap._nte
                    field_741: number;
                    // 780 obf: bootstrap._ntg
                    field_742: number;
                } | null
            );
        }
        arg0.field_741 = arg2;
        arg0.field_742 = arg1;
        arg0.lastUseCycle = this.field_745;
        this.data[arg2] = arg0;
        (this.field_744.method_521 as ((arg0_2: typeof arg0) => void) & typeof this.field_744.method_521)(arg0);
        if (this.method_527 !== null) {
            this.method_527(arg0);
        }
    }

    // 780 obf: bootstrap.bgu._nti
    method_529(arg0: number): void {
        this.field_745++;
        for (let var1 = this.field_744.method_382(); var1 !== null; var1 = this.field_744.method_383()) {
            if (this.field_745 - (var1 as typeof var1 & { lastUseCycle: number }).lastUseCycle > arg0) {
                (this.method_528 as ((arg0: typeof var1) => void) & typeof this.method_528)(var1);
            } else {
                break;
            }
        }
    }

    // 780 obf: bootstrap.bgu._bkr
    method_179(): void {
        for (let var1 = this.field_744.method_382(); var1 !== null; var1 = this.field_744.method_383()) {
            (this.method_528 as ((arg0: typeof var1) => void) & typeof this.method_528)(var1);
        }
        this.field_744.method_179();
        this.field_743 = this.cacheSize;
    }

    // 780 obf: bootstrap.bgu._isg
    method_282(): number {
        return this.field_743;
    }

    // 780 obf: bootstrap.bgu._hjc
    method_530(): number {
        return this.cacheSize;
    }

    // 780 obf: bootstrap.bgu._duz
    getRecents(): LinkedList {
        return this.field_744;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
