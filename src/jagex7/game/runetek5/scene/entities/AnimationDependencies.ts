import type { AnimationWrapper } from '../../animation/AnimationWrapper';

// 854 obf: bootstrap.bqm
export class AnimationDependencies {
    // 854 obf: bootstrap.bqm._xok
    private readonly field_3946: AnimationWrapper[];

    // 854 obf: bootstrap.bqm.<init>
    constructor(arg0?: unknown) {
        this.field_3946 = new Array();
    }

    // 854 obf: bootstrap.bqm._xol
    method_1607(arg0: AnimationWrapper): void {
        this.field_3946.push(arg0);
    }

    // 854 obf: bootstrap.bqm._xom
    method_1606(arg0: unknown): undefined {
        for (let var1 = 0; var1 < this.field_3946.length; var1++) {
            if (this.field_3946[var1] === arg0) {
                this.field_3946.splice(var1, 1);
                return;
            }
        }
    }

    // 854 obf: bootstrap.bqm._xoo
    method_1605(arg0?: unknown): boolean {
        for (let var1 = 0; var1 < this.field_3946.length; var1++) {
            if (!this.field_3946[var1].method_1614()) {
                return false;
            }
        }
        return true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
