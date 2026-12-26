import { LinkedList } from '../../datastructure/LinkedList';
import { MiniMenuPriority } from './MiniMenuPriority';

// 783 obf: bootstrap.tf
export class MiniMenuGroup {
    // 783 obf: bootstrap.tf._mvo
    readonly field_3773: LinkedList;
    // 783 obf: bootstrap.tf._mvq
    private readonly field_3910: unknown;

    // 783 obf: bootstrap.tf.<init>
    constructor(arg0: unknown);
    // 783 obf: bootstrap.tf.<init>
    constructor(arg0?: unknown) {
        if (arg0 === undefined) {
            throw new Error('1436 ');
        }
        this.field_3773 = new LinkedList();

        this.field_3910 = arg0;
    }

    // 783 obf: bootstrap.tf._mvs
    method_3701(): unknown {
        return this.field_3910;
    }

    // 783 obf: bootstrap.tf._mvt
    method_3704(): number {
        return this.field_3773.method_429();
    }

    // 783 obf: bootstrap.tf._cxf
    method_384(arg0: {
        // 783 obf: bootstrap._cfc
        field_574?: unknown;

        // 783 obf: bootstrap._plr
        method_3759: () => { id: number };
    }): boolean {
        let var1 = true;
        if (arg0.field_574 !== undefined) {
            (this.field_3773.unlink as ((arg0_2: typeof arg0) => void) & typeof this.field_3773.unlink)(arg0);
        }
        for (let var2 = this.field_3773.method_386(); var2 !== null; var2 = this.field_3773.method_387()) {
            if (MiniMenuPriority.method_3724(arg0.method_3759().id, (var2 as typeof var2 & { method_3759: () => { id: number } }).method_3759().id)) {
                (this.field_3773.method_428 as ((arg0_2: typeof arg0, arg1: typeof var2) => void) & typeof this.field_3773.method_428)(
                    arg0,
                    var2
                );
                return var1;
            }
            var1 = false;
        }
        (this.field_3773.method_426 as ((arg0_2: typeof arg0) => void) & typeof this.field_3773.method_426)(arg0);
        return var1;
    }

    // 783 obf: bootstrap.tf._dow
    method_1353(): number {
        if (this.field_3773.method_386() !== null) {
            return (this.field_3773.method_386() as { method_3759: () => number }).method_3759();
        }
        return -1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
