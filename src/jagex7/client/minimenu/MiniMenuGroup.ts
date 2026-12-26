import { LinkedList } from '../../datastructure/LinkedList';
import { MiniMenuPriority } from './MiniMenuPriority';

// 854 obf: bootstrap.bfc
export class MiniMenuGroup {
    // 854 obf: bootstrap.bfc._npw
    readonly field_4146: LinkedList;
    // 854 obf: bootstrap.bfc._npx
    private readonly field_4159: unknown;

    // 854 obf: bootstrap.bfc.<init>
    constructor(arg0: unknown);
    // 854 obf: bootstrap.bfc.<init>
    constructor(arg0?: unknown) {
        if (arg0 === undefined) {
            throw new Error('1548 ');
        }
        this.field_4146 = new LinkedList();

        this.field_4159 = arg0;
    }

    // 854 obf: bootstrap.bfc._npy
    method_3246(): unknown {
        return this.field_4159;
    }

    // 854 obf: bootstrap.bfc._npz
    method_3986(): number {
        return this.field_4146.method_68();
    }

    // 854 obf: bootstrap.bfc._czg
    method_842(arg0: {
        // 854 obf: bootstrap._cfp
        field_577?: unknown;

        // 854 obf: bootstrap._qlr
        method_3987: () => { id: number };
    }): boolean {
        let var1 = true;
        if (arg0.field_577 !== undefined) {
            (this.field_4146.unlink as ((arg0_2: typeof arg0) => void) & typeof this.field_4146.unlink)(arg0);
        }
        for (let var2 = this.field_4146.method_517(); var2 !== null; var2 = this.field_4146.method_518()) {
            if (MiniMenuPriority.method_2299(arg0.method_3987().id, (var2 as typeof var2 & { method_3987: () => { id: number } }).method_3987().id)) {
                (this.field_4146.method_516 as ((arg0_2: typeof arg0, arg1: typeof var2) => void) & typeof this.field_4146.method_516)(
                    arg0,
                    var2
                );
                return var1;
            }
            var1 = false;
        }
        (this.field_4146.method_514 as ((arg0_2: typeof arg0) => void) & typeof this.field_4146.method_514)(arg0);
        return var1;
    }

    // 854 obf: bootstrap.bfc._dpn
    method_976(): number {
        if (this.field_4146.method_517() !== null) {
            return (this.field_4146.method_517() as { method_3987: () => number }).method_3987();
        }
        return -1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
