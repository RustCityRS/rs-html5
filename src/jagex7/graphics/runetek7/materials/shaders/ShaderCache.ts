import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// Candidate method: _ofq = getShader

// 854 obf: bootstrap.re
export class ShaderCache {
    // 854 obf: bootstrap.re._prr
    field_401!: Record<number, unknown>[];
    // 854 obf: bootstrap.re._prs
    field_402!: unknown[];

    // 854 obf: bootstrap.re.<init>
    constructor() {
        this.clear();
    }

    // 854 obf: bootstrap.re.clear
    clear(): void {
        this.field_401 = new Array<Record<number, unknown>>(ShaderType.method_251());
        this.field_402 = new Array<unknown>(0);
    }

    // 854 obf: bootstrap.re._ofq
    method_259(arg0: number, arg1: EffectList): GLProgram | undefined {
        const var1 = arg1.getFlags();
        let var2: unknown = this.field_401[arg0];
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

    // 854 obf: bootstrap.re._duz
    method_253(arg0: number, arg1: EffectList, arg2: GLProgram): void {
        let var1: number;

        const var2 = arg1.getFlags();
        let var3 = this.field_401[arg0];
        if (var3 === undefined) {
            var3 = this.field_401[arg0] = {};
        }
        for (var1 = 0; var1 < var2.length - 1; var1++) {
            if (var3[var2[var1]] === undefined) {
                var3 = var3[var2[var1]] = {};
            } else {
                var3 = var3[var2[var1]] as Record<number, unknown>;
            }
        }
        var3[var2[var1]] = arg2;
        this.field_402.push(arg2);
    }

    // 854 obf: bootstrap.re._prt
    method_260(): unknown[] {
        return this.field_402;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
