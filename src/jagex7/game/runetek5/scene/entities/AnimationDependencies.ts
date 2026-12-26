import type { AnimationWrapper } from '../../animation/AnimationWrapper';

// 855 obf: bootstrap.car
export class AnimationDependencies {
    // 855 obf: bootstrap.car._xos
    private readonly field_3252: AnimationWrapper[];

    // 855 obf: bootstrap.car.<init>
    constructor(arg0?: unknown) {
        this.field_3252 = new Array();
    }

    // 855 obf: bootstrap.car._xot
    method_1703(arg0: AnimationWrapper): void {
        this.field_3252.push(arg0);
    }

    // 855 obf: bootstrap.car._xov
    method_1702(arg0: unknown): undefined {
        for (let var1 = 0; var1 < this.field_3252.length; var1++) {
            if (this.field_3252[var1] === arg0) {
                this.field_3252.splice(var1, 1);
                return;
            }
        }
    }

    // 855 obf: bootstrap.car._xow
    method_1701(arg0?: unknown): boolean {
        for (let var1 = 0; var1 < this.field_3252.length; var1++) {
            if (!this.field_3252[var1].method_1710()) {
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
