import { LinkedList } from '../../datastructure/LinkedList';
import { MiniMenuPriority } from './MiniMenuPriority';

// 789 obf: bootstrap.bes
export class MiniMenuGroup {
    // 789 obf: bootstrap.bes._ndk
    readonly field_3820: LinkedList;
    // 789 obf: bootstrap.bes._ndl
    private readonly field_3821: unknown;

    // 789 obf: bootstrap.bes.<init>
    constructor(arg0: unknown);
    // 789 obf: bootstrap.bes.<init>
    constructor(arg0?: unknown) {
        if (arg0 === undefined) {
            throw new Error('974 ');
        }
        this.field_3820 = new LinkedList();

        this.field_3821 = arg0;
    }

    // 789 obf: bootstrap.bes._ndm
    method_3577(): unknown {
        return this.field_3821;
    }

    // 789 obf: bootstrap.bes._ndn
    method_3578(): number {
        return this.field_3820.method_527();
    }

    // 789 obf: bootstrap.bes._cye
    method_519(arg0: {
        // 789 obf: bootstrap._cfr
        field_728?: unknown;

        // 789 obf: bootstrap._ptt
        method_3576: () => { id: number };
    }): boolean {
        let var1 = true;
        if (arg0.field_728 !== undefined) {
            (this.field_3820.unlink as ((arg0_2: typeof arg0) => void) & typeof this.field_3820.unlink)(arg0);
        }
        for (let var2 = this.field_3820.method_150(); var2 !== null; var2 = this.field_3820.method_151()) {
            if (MiniMenuPriority.method_3574(arg0.method_3576().id, (var2 as typeof var2 & { method_3576: () => { id: number } }).method_3576().id)) {
                (this.field_3820.method_582 as ((arg0_2: typeof arg0, arg1: typeof var2) => void) & typeof this.field_3820.method_582)(
                    arg0,
                    var2
                );
                return var1;
            }
            var1 = false;
        }
        (this.field_3820.method_580 as ((arg0_2: typeof arg0) => void) & typeof this.field_3820.method_580)(arg0);
        return var1;
    }

    // 789 obf: bootstrap.bes._dpz
    method_1223(): number {
        if (this.field_3820.method_150() !== null) {
            return (this.field_3820.method_150() as { method_3576: () => number }).method_3576();
        }
        return -1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
