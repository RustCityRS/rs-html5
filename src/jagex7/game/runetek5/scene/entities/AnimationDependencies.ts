import type { AnimationWrapper } from '../../animation/AnimationWrapper';

// 783 obf: bootstrap.bng
export class AnimationDependencies {
    // 783 obf: bootstrap.bng._vun
    private readonly field_2815: AnimationWrapper[];

    // 783 obf: bootstrap.bng.<init>
    constructor(arg0?: unknown) {
        this.field_2815 = new Array();
    }

    // 783 obf: bootstrap.bng._vup
    method_2034(arg0: AnimationWrapper): void {
        this.field_2815.push(arg0);
    }

    // 783 obf: bootstrap.bng._vuq
    method_2033(arg0: unknown): undefined {
        for (let var1 = 0; var1 < this.field_2815.length; var1++) {
            if (this.field_2815[var1] === arg0) {
                this.field_2815.splice(var1, 1);
                return;
            }
        }
    }

    // 783 obf: bootstrap.bng._vur
    method_2032(arg0?: unknown): boolean {
        for (let var1 = 0; var1 < this.field_2815.length; var1++) {
            if (!this.field_2815[var1].method_2041()) {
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
