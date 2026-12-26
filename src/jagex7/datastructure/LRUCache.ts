import { LinkedList } from './LinkedList';

// Candidate method: _bkr = reset
// Candidate method: _oih = removeValue
// Candidate method: _oil = clean

// 822 obf: bootstrap.bew
export class LRUCache<T extends {} = {}> {
    // 822 obf: bootstrap.bew._qc
    readonly cacheSize: number;
    // 822 obf: bootstrap.bew._oic
    private field_606: number;
    // 822 obf: bootstrap.bew._qe
    readonly method_483;
    // 822 obf: bootstrap.bew._qd
    readonly method_484;
    // 822 obf: bootstrap.bew.data
    data: Record<number, T | null | undefined>;
    // 822 obf: bootstrap.bew._oid
    private readonly field_607: LinkedList;
    // 822 obf: bootstrap.bew._oie
    private field_608: number;

    // 822 obf: bootstrap.bew.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._qc
        cacheSize: number;
        // 822 obf: bootstrap._qe
        method_483?(arg0: NoInfer<T>): void;
        // 822 obf: bootstrap._qd
        method_484?(arg0: NoInfer<T>): void;
    }) {
        if (arg0.cacheSize === undefined) {
            throw new Error('1392 ');
        }

        this.method_483 = null;
        this.method_484 = null;
        this.data = {};
        this.field_607 = new LinkedList();
        this.field_608 = 0;

        this.cacheSize = arg0.cacheSize;
        this.field_606 = this.cacheSize;
        if (arg0.method_483 !== undefined && arg0.method_483 !== null) {
            this.method_483 = arg0.method_483;
        }
        if (arg0.method_484 !== undefined && arg0.method_484 !== null) {
            this.method_484 = arg0.method_484;
        }
    }

    // 822 obf: bootstrap.bew.find
    find(arg0: number): T | null {
        const var1 = this.data[arg0];
        if (var1 !== undefined && var1 !== null) {
            (this.field_607.unlink as ((arg0: typeof var1) => void) & typeof this.field_607.unlink)(var1);
            (this.field_607.method_478 as ((arg0: typeof var1) => void) & typeof this.field_607.method_478)(var1);
            (var1 as typeof var1 & { lastUseCycle: number }).lastUseCycle = this.field_608;
        }
        if (var1 === undefined) {
            return null;
        } else {
            return var1;
        }
    }

    // 822 obf: bootstrap.bew.remove
    remove(arg0: number): void {
        (this.method_485 as ((arg0: {} | null) => void) & typeof this.method_485)(this.find(arg0));
    }

    // 822 obf: bootstrap.bew._oih
    method_485(
        arg0: {
            // 822 obf: bootstrap._oii
            field_604: number;
            // 822 obf: bootstrap._oij
            field_605: number;
        } | null
    ): void {
        if (arg0 !== null) {
            this.data[arg0.field_604] = null;
            (this.field_607.unlink as ((arg0_2: typeof arg0) => void) & typeof this.field_607.unlink)(arg0);
            if (this.method_483 !== null) {
                (this.method_483 as ((arg0_2: typeof arg0) => void) & typeof this.method_483)(arg0);
            }
            this.field_606 += arg0.field_605;
        }
    }

    // 822 obf: bootstrap.bew.put
    put(arg0: T, arg1: number, arg2: number): void;

    // 822 obf: bootstrap.bew.put
    put(
        arg0: T &
            Partial<{
                // 822 obf: bootstrap._oii
                field_604: number;
                // 822 obf: bootstrap._oij
                field_605: number;
                // 822 obf: bootstrap._oig
                lastUseCycle: number;
            }>,
        arg1: number,
        arg2: number
    ): void {
        if (arg1 > this.cacheSize) {
            throw new Error('1393 ' + arg1 + '1393 ');
        }
        this.remove(arg2);
        this.field_606 -= arg1;
        while (this.field_606 < 0) {
            const var1 = this.field_607.method_474();
            this.method_485(
                var1 as {
                    // 822 obf: bootstrap._oii
                    field_604: number;
                    // 822 obf: bootstrap._oij
                    field_605: number;
                } | null
            );
        }
        arg0.field_604 = arg2;
        arg0.field_605 = arg1;
        arg0.lastUseCycle = this.field_608;
        this.data[arg2] = arg0;
        (this.field_607.method_478 as ((arg0_2: typeof arg0) => void) & typeof this.field_607.method_478)(arg0);
        if (this.method_484 !== null) {
            this.method_484(arg0);
        }
    }

    // 822 obf: bootstrap.bew._oil
    method_486(arg0: number): void {
        this.field_608++;
        for (let var1 = this.field_607.method_474(); var1 !== null; var1 = this.field_607.method_475()) {
            if (this.field_608 - (var1 as typeof var1 & { lastUseCycle: number }).lastUseCycle > arg0) {
                (this.method_485 as ((arg0: typeof var1) => void) & typeof this.method_485)(var1);
            } else {
                break;
            }
        }
    }

    // 822 obf: bootstrap.bew._bkr
    method_33(): void {
        for (let var1 = this.field_607.method_474(); var1 !== null; var1 = this.field_607.method_475()) {
            (this.method_485 as ((arg0: typeof var1) => void) & typeof this.method_485)(var1);
        }
        this.field_607.method_33();
        this.field_606 = this.cacheSize;
    }

    // 822 obf: bootstrap.bew._izl
    getRemaining(): number {
        return this.field_606;
    }

    // 822 obf: bootstrap.bew._hou
    method_487(): number {
        return this.cacheSize;
    }

    // 822 obf: bootstrap.bew._dxh
    getRecents(): LinkedList {
        return this.field_607;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
