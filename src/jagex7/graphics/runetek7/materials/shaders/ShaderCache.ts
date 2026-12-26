import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// Candidate method: _oge = getShader

// 831 obf: bootstrap.jg
export class ShaderCache {
    // 831 obf: bootstrap.jg._prd
    field_999!: Record<number, unknown>[];
    // 831 obf: bootstrap.jg._pre
    field_1000!: unknown[];

    // 831 obf: bootstrap.jg.<init>
    constructor() {
        this.clear();
    }

    // 831 obf: bootstrap.jg.clear
    clear(): void {
        this.field_999 = new Array<Record<number, unknown>>(ShaderType.method_392());
        this.field_1000 = new Array<unknown>(0);
    }

    // 831 obf: bootstrap.jg._oge
    method_394(arg0: number, arg1: EffectList): GLProgram | undefined {
        const var1 = arg1.getFlags();
        let var2: unknown = this.field_999[arg0];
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

    // 831 obf: bootstrap.jg._dxp
    method_395(arg0: number, arg1: EffectList, arg2: GLProgram): void {
        let var1: number;

        const var2 = arg1.getFlags();
        let var3 = this.field_999[arg0];
        if (var3 === undefined) {
            var3 = this.field_999[arg0] = {};
        }
        for (var1 = 0; var1 < var2.length - 1; var1++) {
            if (var3[var2[var1]] === undefined) {
                var3 = var3[var2[var1]] = {};
            } else {
                var3 = var3[var2[var1]] as Record<number, unknown>;
            }
        }
        var3[var2[var1]] = arg2;
        this.field_1000.push(arg2);
    }

    // 831 obf: bootstrap.jg._prf
    method_396(): unknown[] {
        return this.field_1000;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
