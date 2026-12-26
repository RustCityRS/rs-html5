import { LinkedList } from '../../datastructure/LinkedList';
import { MiniMenuPriority } from './MiniMenuPriority';

// 855 obf: bootstrap.bds
export class MiniMenuGroup {
    // 855 obf: bootstrap.bds._npw
    readonly field_1588: LinkedList;
    // 855 obf: bootstrap.bds._npx
    private readonly field_1589: unknown;

    // 855 obf: bootstrap.bds.<init>
    constructor(arg0: unknown);
    // 855 obf: bootstrap.bds.<init>
    constructor(arg0?: unknown) {
        if (arg0 === undefined) {
            throw new Error('1339 ');
        }
        this.field_1588 = new LinkedList();

        this.field_1589 = arg0;
    }

    // 855 obf: bootstrap.bds._npz
    method_1174(): unknown {
        return this.field_1589;
    }

    // 855 obf: bootstrap.bds._nqa
    method_1175(): number {
        return this.field_1588.method_449();
    }

    // 855 obf: bootstrap.bds._cyy
    method_872(arg0: {
        // 855 obf: bootstrap._cfe
        field_791?: unknown;

        // 855 obf: bootstrap._qlt
        method_1129: () => { id: number };
    }): boolean {
        let var1 = true;
        if (arg0.field_791 !== undefined) {
            (this.field_1588.unlink as ((arg0_2: typeof arg0) => void) & typeof this.field_1588.unlink)(arg0);
        }
        for (let var2 = this.field_1588.getFirst(); var2 !== null; var2 = this.field_1588.getNext()) {
            if (MiniMenuPriority.method_1172(arg0.method_1129().id, (var2 as typeof var2 & { method_1129: () => { id: number } }).method_1129().id)) {
                (this.field_1588.method_448 as ((arg0_2: typeof arg0, arg1: typeof var2) => void) & typeof this.field_1588.method_448)(
                    arg0,
                    var2
                );
                return var1;
            }
            var1 = false;
        }
        (this.field_1588.method_446 as ((arg0_2: typeof arg0) => void) & typeof this.field_1588.method_446)(arg0);
        return var1;
    }

    // 855 obf: bootstrap.bds._dos
    method_235(): number {
        if (this.field_1588.getFirst() !== null) {
            return (this.field_1588.getFirst() as { method_1129: () => number }).method_1129();
        }
        return -1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
