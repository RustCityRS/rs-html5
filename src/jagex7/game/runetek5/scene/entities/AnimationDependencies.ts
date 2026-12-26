import type { AnimationWrapper } from '../../animation/AnimationWrapper';

// 789 obf: bootstrap.qk
export class AnimationDependencies {
    // 789 obf: bootstrap.qk._wig
    private readonly field_1678: AnimationWrapper[];

    // 789 obf: bootstrap.qk.<init>
    constructor(arg0?: unknown) {
        this.field_1678 = new Array();
    }

    // 789 obf: bootstrap.qk._wih
    method_1528(arg0: AnimationWrapper): void {
        this.field_1678.push(arg0);
    }

    // 789 obf: bootstrap.qk._wii
    method_1527(arg0: unknown): undefined {
        for (let var1 = 0; var1 < this.field_1678.length; var1++) {
            if (this.field_1678[var1] === arg0) {
                this.field_1678.splice(var1, 1);
                return;
            }
        }
    }

    // 789 obf: bootstrap.qk._wik
    method_1526(arg0?: unknown): boolean {
        for (let var1 = 0; var1 < this.field_1678.length; var1++) {
            if (!this.field_1678[var1].method_1535()) {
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
