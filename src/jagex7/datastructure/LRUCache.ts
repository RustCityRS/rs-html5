import { LinkedList } from './LinkedList';

// Candidate method: _bki = reset
// Candidate method: _nth = removeValue
// Candidate method: _ntl = clean

// 783 obf: bootstrap.btx
export class LRUCache<T extends {} = {}> {
    // 783 obf: bootstrap.btx._qb
    readonly cacheSize: number;
    // 783 obf: bootstrap.btx._ntb
    private field_579: number;
    // 783 obf: bootstrap.btx._qd
    readonly method_431;
    // 783 obf: bootstrap.btx._qc
    readonly method_432;
    // 783 obf: bootstrap.btx.data
    data: Record<number, T | null | undefined>;
    // 783 obf: bootstrap.btx._ntc
    private readonly field_580: LinkedList;
    // 783 obf: bootstrap.btx._ntd
    private field_581: number;

    // 783 obf: bootstrap.btx.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._qb
        cacheSize: number;
        // 783 obf: bootstrap._qd
        method_431?(arg0: NoInfer<T>): void;
        // 783 obf: bootstrap._qc
        method_432?(arg0: NoInfer<T>): void;
    }) {
        if (arg0.cacheSize === undefined) {
            throw new Error('1542 ');
        }

        this.method_431 = null;
        this.method_432 = null;
        this.data = {};
        this.field_580 = new LinkedList();
        this.field_581 = 0;

        this.cacheSize = arg0.cacheSize;
        this.field_579 = this.cacheSize;
        if (arg0.method_431 !== undefined && arg0.method_431 !== null) {
            this.method_431 = arg0.method_431;
        }
        if (arg0.method_432 !== undefined && arg0.method_432 !== null) {
            this.method_432 = arg0.method_432;
        }
    }

    // 783 obf: bootstrap.btx.find
    find(arg0: number): T | null {
        const var1 = this.data[arg0];
        if (var1 !== undefined && var1 !== null) {
            (this.field_580.unlink as ((arg0: typeof var1) => void) & typeof this.field_580.unlink)(var1);
            (this.field_580.method_426 as ((arg0: typeof var1) => void) & typeof this.field_580.method_426)(var1);
            (var1 as typeof var1 & { lastUseCycle: number }).lastUseCycle = this.field_581;
        }
        if (var1 === undefined) {
            return null;
        } else {
            return var1;
        }
    }

    // 783 obf: bootstrap.btx.remove
    remove(arg0: number): void {
        (this.method_433 as ((arg0: {} | null) => void) & typeof this.method_433)(this.find(arg0));
    }

    // 783 obf: bootstrap.btx._nth
    method_433(
        arg0: {
            // 783 obf: bootstrap._ntj
            field_577: number;
            // 783 obf: bootstrap._ntk
            field_578: number;
        } | null
    ): void {
        if (arg0 !== null) {
            this.data[arg0.field_577] = null;
            (this.field_580.unlink as ((arg0_2: typeof arg0) => void) & typeof this.field_580.unlink)(arg0);
            if (this.method_431 !== null) {
                (this.method_431 as ((arg0_2: typeof arg0) => void) & typeof this.method_431)(arg0);
            }
            this.field_579 += arg0.field_578;
        }
    }

    // 783 obf: bootstrap.btx.put
    put(arg0: T, arg1: number, arg2: number): void;

    // 783 obf: bootstrap.btx.put
    put(
        arg0: T &
            Partial<{
                // 783 obf: bootstrap._ntj
                field_577: number;
                // 783 obf: bootstrap._ntk
                field_578: number;
                // 783 obf: bootstrap._ntf
                lastUseCycle: number;
            }>,
        arg1: number,
        arg2: number
    ): void {
        if (arg1 > this.cacheSize) {
            throw new Error('1543 ' + arg1 + '1543 ');
        }
        this.remove(arg2);
        this.field_579 -= arg1;
        while (this.field_579 < 0) {
            const var1 = this.field_580.method_386();
            this.method_433(
                var1 as {
                    // 783 obf: bootstrap._ntj
                    field_577: number;
                    // 783 obf: bootstrap._ntk
                    field_578: number;
                } | null
            );
        }
        arg0.field_577 = arg2;
        arg0.field_578 = arg1;
        arg0.lastUseCycle = this.field_581;
        this.data[arg2] = arg0;
        (this.field_580.method_426 as ((arg0_2: typeof arg0) => void) & typeof this.field_580.method_426)(arg0);
        if (this.method_432 !== null) {
            this.method_432(arg0);
        }
    }

    // 783 obf: bootstrap.btx._ntl
    method_434(arg0: number): void {
        this.field_581++;
        for (let var1 = this.field_580.method_386(); var1 !== null; var1 = this.field_580.method_387()) {
            if (this.field_581 - (var1 as typeof var1 & { lastUseCycle: number }).lastUseCycle > arg0) {
                (this.method_433 as ((arg0: typeof var1) => void) & typeof this.method_433)(var1);
            } else {
                break;
            }
        }
    }

    // 783 obf: bootstrap.btx._bki
    method_388(): void {
        for (let var1 = this.field_580.method_386(); var1 !== null; var1 = this.field_580.method_387()) {
            (this.method_433 as ((arg0: typeof var1) => void) & typeof this.method_433)(var1);
        }
        this.field_580.method_388();
        this.field_579 = this.cacheSize;
    }

    // 783 obf: bootstrap.btx._isa
    method_435(): number {
        return this.field_579;
    }

    // 783 obf: bootstrap.btx._hio
    method_436(): number {
        return this.cacheSize;
    }

    // 783 obf: bootstrap.btx._due
    getRecents(): LinkedList {
        return this.field_580;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
