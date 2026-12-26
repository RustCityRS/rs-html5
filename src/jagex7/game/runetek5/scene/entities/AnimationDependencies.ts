import type { AnimationWrapper } from '../../animation/AnimationWrapper';

// 858 obf: bootstrap.bdl
export class AnimationDependencies {
    // 858 obf: bootstrap.bdl._xnv
    private readonly field_1720: AnimationWrapper[];

    // 858 obf: bootstrap.bdl.<init>
    constructor(arg0?: unknown) {
        this.field_1720 = new Array();
    }

    // 858 obf: bootstrap.bdl._xnw
    method_1214(arg0: AnimationWrapper): void {
        this.field_1720.push(arg0);
    }

    // 858 obf: bootstrap.bdl._xny
    method_1213(arg0: unknown): undefined {
        for (let var1 = 0; var1 < this.field_1720.length; var1++) {
            if (this.field_1720[var1] === arg0) {
                this.field_1720.splice(var1, 1);
                return;
            }
        }
    }

    // 858 obf: bootstrap.bdl._xoa
    method_1212(arg0?: unknown): boolean {
        for (let var1 = 0; var1 < this.field_1720.length; var1++) {
            if (!this.field_1720[var1].method_1221()) {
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
