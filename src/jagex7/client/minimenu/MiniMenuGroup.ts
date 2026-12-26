import { LinkedList } from '../../datastructure/LinkedList';
import { MiniMenuPriority } from './MiniMenuPriority';

// 831 obf: bootstrap.sn
export class MiniMenuGroup {
    // 831 obf: bootstrap.sn._nqy
    readonly field_3686: LinkedList;
    // 831 obf: bootstrap.sn._nqz
    private readonly field_3859: unknown;

    // 831 obf: bootstrap.sn.<init>
    constructor(arg0: unknown);
    // 831 obf: bootstrap.sn.<init>
    constructor(arg0?: unknown) {
        if (arg0 === undefined) {
            throw new Error('546 ');
        }
        this.field_3686 = new LinkedList();

        this.field_3859 = arg0;
    }

    // 831 obf: bootstrap.sn._nra
    method_3329(): unknown {
        return this.field_3859;
    }

    // 831 obf: bootstrap.sn._nrb
    method_3332(): number {
        return this.field_3686.method_155();
    }

    // 831 obf: bootstrap.sn._cyz
    method_979(arg0: {
        // 831 obf: bootstrap._cgj
        field_847?: unknown;

        // 831 obf: bootstrap._qjy
        method_3559: () => { id: number };
    }): boolean {
        let var1 = true;
        if (arg0.field_847 !== undefined) {
            (this.field_3686.unlink as ((arg0_2: typeof arg0) => void) & typeof this.field_3686.unlink)(arg0);
        }
        for (let var2 = this.field_3686.getFirst(); var2 !== null; var2 = this.field_3686.getNext()) {
            if (MiniMenuPriority.method_3557(arg0.method_3559().id, (var2 as typeof var2 & { method_3559: () => { id: number } }).method_3559().id)) {
                (this.field_3686.method_153 as ((arg0_2: typeof arg0, arg1: typeof var2) => void) & typeof this.field_3686.method_153)(
                    arg0,
                    var2
                );
                return var1;
            }
            var1 = false;
        }
        (this.field_3686.method_151 as ((arg0_2: typeof arg0) => void) & typeof this.field_3686.method_151)(arg0);
        return var1;
    }

    // 831 obf: bootstrap.sn._drr
    method_1227(): number {
        if (this.field_3686.getFirst() !== null) {
            return (this.field_3686.getFirst() as { method_3559: () => number }).method_3559();
        }
        return -1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
