import { LinkedList } from './LinkedList';

// Candidate method: _beq = reset
// Candidate method: _onp = removeValue
// Candidate method: _ont = clean

// 854 obf: bootstrap.oq
export class LRUCache<T extends {} = {}> {
    // 854 obf: bootstrap.oq._qn
    readonly cacheSize: number;
    // 854 obf: bootstrap.oq._onj
    private field_582: number;
    // 854 obf: bootstrap.oq._qr
    readonly method_520;
    // 854 obf: bootstrap.oq._qq
    readonly method_521;
    // 854 obf: bootstrap.oq.data
    data: Record<number, T | null | undefined>;
    // 854 obf: bootstrap.oq._onl
    private readonly field_583: LinkedList;
    // 854 obf: bootstrap.oq._onm
    private field_584: number;

    // 854 obf: bootstrap.oq.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._qn
        cacheSize: number;
        // 854 obf: bootstrap._qr
        method_520?(arg0: NoInfer<T>): void;
        // 854 obf: bootstrap._qq
        method_521?(arg0: NoInfer<T>): void;
    }) {
        if (arg0.cacheSize === undefined) {
            throw new Error('1660 ');
        }

        this.method_520 = null;
        this.method_521 = null;
        this.data = {};
        this.field_583 = new LinkedList();
        this.field_584 = 0;

        this.cacheSize = arg0.cacheSize;
        this.field_582 = this.cacheSize;
        if (arg0.method_520 !== undefined && arg0.method_520 !== null) {
            this.method_520 = arg0.method_520;
        }
        if (arg0.method_521 !== undefined && arg0.method_521 !== null) {
            this.method_521 = arg0.method_521;
        }
    }

    // 854 obf: bootstrap.oq.find
    find(arg0: number): T | null {
        const var1 = this.data[arg0];
        if (var1 !== undefined && var1 !== null) {
            (this.field_583.unlink as ((arg0: typeof var1) => void) & typeof this.field_583.unlink)(var1);
            (this.field_583.method_514 as ((arg0: typeof var1) => void) & typeof this.field_583.method_514)(var1);
            (var1 as typeof var1 & { lastUseCycle: number }).lastUseCycle = this.field_584;
        }
        if (var1 === undefined) {
            return null;
        } else {
            return var1;
        }
    }

    // 854 obf: bootstrap.oq.remove
    remove(arg0: number): void {
        (this.method_522 as ((arg0: {} | null) => void) & typeof this.method_522)(this.find(arg0));
    }

    // 854 obf: bootstrap.oq._onp
    method_522(
        arg0: {
            // 854 obf: bootstrap._onr
            field_580: number;
            // 854 obf: bootstrap._ons
            field_581: number;
        } | null
    ): void {
        if (arg0 !== null) {
            this.data[arg0.field_580] = null;
            (this.field_583.unlink as ((arg0_2: typeof arg0) => void) & typeof this.field_583.unlink)(arg0);
            if (this.method_520 !== null) {
                (this.method_520 as ((arg0_2: typeof arg0) => void) & typeof this.method_520)(arg0);
            }
            this.field_582 += arg0.field_581;
        }
    }

    // 854 obf: bootstrap.oq.put
    put(arg0: T, arg1: number, arg2: number): void;

    // 854 obf: bootstrap.oq.put
    put(
        arg0: T &
            Partial<{
                // 854 obf: bootstrap._onr
                field_580: number;
                // 854 obf: bootstrap._ons
                field_581: number;
                // 854 obf: bootstrap._onn
                lastUseCycle: number;
            }>,
        arg1: number,
        arg2: number
    ): void {
        if (arg1 > this.cacheSize) {
            throw new Error('1661 ' + arg1 + '1661 ');
        }
        this.remove(arg2);
        this.field_582 -= arg1;
        while (this.field_582 < 0) {
            const var1 = this.field_583.method_517();
            this.method_522(
                var1 as {
                    // 854 obf: bootstrap._onr
                    field_580: number;
                    // 854 obf: bootstrap._ons
                    field_581: number;
                } | null
            );
        }
        arg0.field_580 = arg2;
        arg0.field_581 = arg1;
        arg0.lastUseCycle = this.field_584;
        this.data[arg2] = arg0;
        (this.field_583.method_514 as ((arg0_2: typeof arg0) => void) & typeof this.field_583.method_514)(arg0);
        if (this.method_521 !== null) {
            this.method_521(arg0);
        }
    }

    // 854 obf: bootstrap.oq._ont
    method_523(arg0: number): void {
        this.field_584++;
        for (let var1 = this.field_583.method_517(); var1 !== null; var1 = this.field_583.method_518()) {
            if (this.field_584 - (var1 as typeof var1 & { lastUseCycle: number }).lastUseCycle > arg0) {
                (this.method_522 as ((arg0: typeof var1) => void) & typeof this.method_522)(var1);
            } else {
                break;
            }
        }
    }

    // 854 obf: bootstrap.oq._beq
    method_64(): void {
        for (let var1 = this.field_583.method_517(); var1 !== null; var1 = this.field_583.method_518()) {
            (this.method_522 as ((arg0: typeof var1) => void) & typeof this.method_522)(var1);
        }
        this.field_583.method_64();
        this.field_582 = this.cacheSize;
    }

    // 854 obf: bootstrap.oq._jcz
    getRemaining(): number {
        return this.field_582;
    }

    // 854 obf: bootstrap.oq._hoz
    method_524(): number {
        return this.cacheSize;
    }

    // 854 obf: bootstrap.oq._dux
    getRecents(): LinkedList {
        return this.field_583;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
