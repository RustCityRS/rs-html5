import type { AnimationWrapper } from '../../animation/AnimationWrapper';

// 780 obf: bootstrap.ca
export class AnimationDependencies {
    // 780 obf: bootstrap.ca._vto
    private readonly field_3310: AnimationWrapper[];

    // 780 obf: bootstrap.ca.<init>
    constructor(arg0?: unknown) {
        this.field_3310 = new Array();
    }

    // 780 obf: bootstrap.ca._vtq
    method_1461(arg0: AnimationWrapper): void {
        this.field_3310.push(arg0);
    }

    // 780 obf: bootstrap.ca._vts
    method_1460(arg0: unknown): undefined {
        for (let var1 = 0; var1 < this.field_3310.length; var1++) {
            if (this.field_3310[var1] === arg0) {
                this.field_3310.splice(var1, 1);
                return;
            }
        }
    }

    // 780 obf: bootstrap.ca._vtt
    method_1459(arg0?: unknown): boolean {
        for (let var1 = 0; var1 < this.field_3310.length; var1++) {
            if (!this.field_3310[var1].method_1468()) {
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
