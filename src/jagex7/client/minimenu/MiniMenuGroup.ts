import { LinkedList } from '../../datastructure/LinkedList';
import { MiniMenuPriority } from './MiniMenuPriority';

// 780 obf: bootstrap.xn
export class MiniMenuGroup {
    // 780 obf: bootstrap.xn._mwh
    readonly field_4086: LinkedList;
    // 780 obf: bootstrap.xn._mwi
    private readonly field_4087: unknown;

    // 780 obf: bootstrap.xn.<init>
    constructor(arg0: unknown);
    // 780 obf: bootstrap.xn.<init>
    constructor(arg0?: unknown) {
        if (arg0 === undefined) {
            throw new Error('1159 ');
        }
        this.field_4086 = new LinkedList();

        this.field_4087 = arg0;
    }

    // 780 obf: bootstrap.xn._mwk
    method_3824(): unknown {
        return this.field_4087;
    }

    // 780 obf: bootstrap.xn._mwl
    method_3825(): number {
        return this.field_4086.method_515();
    }

    // 780 obf: bootstrap.xn._cxd
    method_473(arg0: {
        // 780 obf: bootstrap._cfm
        field_734?: unknown;

        // 780 obf: bootstrap._plr
        method_3591: () => { id: number };
    }): boolean {
        let var1 = true;
        if (arg0.field_734 !== undefined) {
            (this.field_4086.unlink as ((arg0_2: typeof arg0) => void) & typeof this.field_4086.unlink)(arg0);
        }
        for (let var2 = this.field_4086.method_382(); var2 !== null; var2 = this.field_4086.method_383()) {
            if (MiniMenuPriority.method_3822(arg0.method_3591().id, (var2 as typeof var2 & { method_3591: () => { id: number } }).method_3591().id)) {
                (this.field_4086.method_523 as ((arg0_2: typeof arg0, arg1: typeof var2) => void) & typeof this.field_4086.method_523)(
                    arg0,
                    var2
                );
                return var1;
            }
            var1 = false;
        }
        (this.field_4086.method_521 as ((arg0_2: typeof arg0) => void) & typeof this.field_4086.method_521)(arg0);
        return var1;
    }

    // 780 obf: bootstrap.xn._dpr
    method_1142(): number {
        if (this.field_4086.method_382() !== null) {
            return (this.field_4086.method_382() as { method_3591: () => number }).method_3591();
        }
        return -1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
