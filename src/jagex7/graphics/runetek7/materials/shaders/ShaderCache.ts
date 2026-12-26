import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 789 obf: bootstrap.can
export class ShaderCache {
    // 789 obf: bootstrap.can._pbr
    field_686!: Record<number, unknown>[];
    // 789 obf: bootstrap.can._pbt
    field_687!: unknown[];

    // 789 obf: bootstrap.can.<init>
    constructor() {
        this.clear();
    }

    // 789 obf: bootstrap.can.clear
    clear(): void {
        this.field_686 = new Array<Record<number, unknown>>(ShaderType.method_469());
        this.field_687 = new Array<unknown>(0);
    }

    // 789 obf: bootstrap.can._nsm
    getShader(arg0: number, arg1: EffectList): GLProgram | undefined {
        const var1 = arg1.getFlags();
        let var2: unknown = this.field_686[arg0];
        if (var2 === undefined) {
            return undefined;
        }
        for (let var3 = 0; var3 < var1.length; var3++) {
            var2 = (var2 as Record<number, unknown>)[var1[var3]];
            if (var2 == undefined) {
                return undefined;
            }
        }
        return var2 as GLProgram;
    }

    // 789 obf: bootstrap.can._dvp
    method_473(arg0: number, arg1: EffectList, arg2: GLProgram): void {
        let var1: number;

        const var2 = arg1.getFlags();
        let var3 = this.field_686[arg0];
        if (var3 === undefined) {
            var3 = this.field_686[arg0] = {};
        }
        for (var1 = 0; var1 < var2.length - 1; var1++) {
            if (var3[var2[var1]] === undefined) {
                var3 = var3[var2[var1]] = {};
            } else {
                var3 = var3[var2[var1]] as Record<number, unknown>;
            }
        }
        var3[var2[var1]] = arg2;
        this.field_687.push(arg2);
    }

    // 789 obf: bootstrap.can._pbu
    method_474(): unknown[] {
        return this.field_687;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
