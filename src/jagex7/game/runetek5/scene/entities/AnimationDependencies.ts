import type { AnimationWrapper } from '../../animation/AnimationWrapper';

// 822 obf: bootstrap.baa
export class AnimationDependencies {
    // 822 obf: bootstrap.baa._wzw
    private readonly field_1793: AnimationWrapper[];

    // 822 obf: bootstrap.baa.<init>
    constructor(arg0?: unknown) {
        this.field_1793 = new Array();
    }

    // 822 obf: bootstrap.baa._wzy
    method_1520(arg0: AnimationWrapper): void {
        this.field_1793.push(arg0);
    }

    // 822 obf: bootstrap.baa._xaa
    method_1519(arg0: unknown): undefined {
        for (let var1 = 0; var1 < this.field_1793.length; var1++) {
            if (this.field_1793[var1] === arg0) {
                this.field_1793.splice(var1, 1);
                return;
            }
        }
    }

    // 822 obf: bootstrap.baa._xac
    method_1518(arg0?: unknown): boolean {
        for (let var1 = 0; var1 < this.field_1793.length; var1++) {
            if (!this.field_1793[var1].method_1527()) {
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
