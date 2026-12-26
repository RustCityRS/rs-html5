import { LinkedList } from '../../datastructure/LinkedList';
import { MiniMenuPriority } from './MiniMenuPriority';

// 822 obf: bootstrap.bkw
export class MiniMenuGroup {
    // 822 obf: bootstrap.bkw._nkx
    readonly field_3741: LinkedList;
    // 822 obf: bootstrap.bkw._nkz
    private readonly field_3742: unknown;

    // 822 obf: bootstrap.bkw.<init>
    constructor(arg0: unknown);
    // 822 obf: bootstrap.bkw.<init>
    constructor(arg0?: unknown) {
        if (arg0 === undefined) {
            throw new Error('1283 ');
        }
        this.field_3741 = new LinkedList();

        this.field_3742 = arg0;
    }

    // 822 obf: bootstrap.bkw._nlb
    method_3551(): unknown {
        return this.field_3742;
    }

    // 822 obf: bootstrap.bkw._nlc
    method_3684(): number {
        return this.field_3741.method_481();
    }

    // 822 obf: bootstrap.bkw._cyp
    method_914(arg0: {
        // 822 obf: bootstrap._cfi
        field_601?: unknown;

        // 822 obf: bootstrap._qcp
        method_3683: () => { id: number };
    }): boolean {
        let var1 = true;
        if (arg0.field_601 !== undefined) {
            (this.field_3741.unlink as ((arg0_2: typeof arg0) => void) & typeof this.field_3741.unlink)(arg0);
        }
        for (let var2 = this.field_3741.method_474(); var2 !== null; var2 = this.field_3741.method_475()) {
            if (MiniMenuPriority.method_3681(arg0.method_3683().id, (var2 as typeof var2 & { method_3683: () => { id: number } }).method_3683().id)) {
                (this.field_3741.method_480 as ((arg0_2: typeof arg0, arg1: typeof var2) => void) & typeof this.field_3741.method_480)(
                    arg0,
                    var2
                );
                return var1;
            }
            var1 = false;
        }
        (this.field_3741.method_478 as ((arg0_2: typeof arg0) => void) & typeof this.field_3741.method_478)(arg0);
        return var1;
    }

    // 822 obf: bootstrap.bkw._dro
    method_1058(): number {
        if (this.field_3741.method_474() !== null) {
            return (this.field_3741.method_474() as { method_3683: () => number }).method_3683();
        }
        return -1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
