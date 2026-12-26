import { LinkedList } from '../../datastructure/LinkedList';
import { MiniMenuPriority } from './MiniMenuPriority';

// 858 obf: bootstrap.bxk
export class MiniMenuGroup {
    // 858 obf: bootstrap.bxk._nps
    readonly field_2154: LinkedList;
    // 858 obf: bootstrap.bxk._npu
    private readonly field_2155: unknown;

    // 858 obf: bootstrap.bxk.<init>
    constructor(arg0: unknown);
    // 858 obf: bootstrap.bxk.<init>
    constructor(arg0?: unknown) {
        if (arg0 === undefined) {
            throw new Error('1412 ');
        }
        this.field_2154 = new LinkedList();

        this.field_2155 = arg0;
    }

    // 858 obf: bootstrap.bxk._npv
    method_2641(): unknown {
        return this.field_2155;
    }

    // 858 obf: bootstrap.bxk._npx
    method_2645(): number {
        return this.field_2154.getLength();
    }

    // 858 obf: bootstrap.bxk._czp
    method_499(arg0: {
        // 858 obf: bootstrap._cgq
        prev?: unknown;

        // 858 obf: bootstrap._qkt
        method_2644: () => { id: number };
    }): boolean {
        let var1 = true;
        if (arg0.prev !== undefined) {
            (this.field_2154.unlink as ((arg0_2: typeof arg0) => void) & typeof this.field_2154.unlink)(arg0);
        }
        for (let var2 = this.field_2154.getFirst(); var2 !== null; var2 = this.field_2154.getNext()) {
            if (MiniMenuPriority.method_2642(arg0.method_2644().id, (var2 as typeof var2 & { method_2644: () => { id: number } }).method_2644().id)) {
                (this.field_2154.addAfter as ((arg0_2: typeof arg0, arg1: typeof var2) => void) & typeof this.field_2154.addAfter)(
                    arg0,
                    var2
                );
                return var1;
            }
            var1 = false;
        }
        (this.field_2154.addLast as ((arg0_2: typeof arg0) => void) & typeof this.field_2154.addLast)(arg0);
        return var1;
    }

    // 858 obf: bootstrap.bxk._dpn
    getPriority(): number {
        if (this.field_2154.getFirst() !== null) {
            return (this.field_2154.getFirst() as { method_2644: () => number }).method_2644();
        }
        return -1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
