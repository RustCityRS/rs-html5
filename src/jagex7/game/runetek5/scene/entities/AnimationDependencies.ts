import type { AnimationWrapper } from '../../animation/AnimationWrapper';

// 831 obf: bootstrap.bbx
export class AnimationDependencies {
    // 831 obf: bootstrap.bbx._xkh
    private readonly field_2250: AnimationWrapper[];

    // 831 obf: bootstrap.bbx.<init>
    constructor(arg0?: unknown) {
        this.field_2250 = new Array();
    }

    // 831 obf: bootstrap.bbx._xki
    method_1498(arg0: AnimationWrapper): void {
        this.field_2250.push(arg0);
    }

    // 831 obf: bootstrap.bbx._xkk
    method_1497(arg0: unknown): undefined {
        for (let var1 = 0; var1 < this.field_2250.length; var1++) {
            if (this.field_2250[var1] === arg0) {
                this.field_2250.splice(var1, 1);
                return;
            }
        }
    }

    // 831 obf: bootstrap.bbx._xkl
    method_1496(arg0?: unknown): boolean {
        for (let var1 = 0; var1 < this.field_2250.length; var1++) {
            if (!this.field_2250[var1].method_1505()) {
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
