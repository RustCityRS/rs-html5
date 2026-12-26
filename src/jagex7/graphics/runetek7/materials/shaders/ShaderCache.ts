import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 822 obf: bootstrap.bbp
export class ShaderCache {
    // 822 obf: bootstrap.bbp._pka
    field_475!: Record<number, unknown>[];
    // 822 obf: bootstrap.bbp._pkc
    field_476!: unknown[];

    // 822 obf: bootstrap.bbp.<init>
    constructor() {
        this.clear();
    }

    // 822 obf: bootstrap.bbp.clear
    clear(): void {
        this.field_475 = new Array<Record<number, unknown>>(ShaderType.method_273());
        this.field_476 = new Array<unknown>(0);
    }

    // 822 obf: bootstrap.bbp._oaf
    getShader(arg0: number, arg1: EffectList): GLProgram | undefined {
        const var1 = arg1.getFlags();
        let var2: unknown = this.field_475[arg0];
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

    // 822 obf: bootstrap.bbp._dxj
    method_275(arg0: number, arg1: EffectList, arg2: GLProgram): void {
        let var1: number;

        const var2 = arg1.getFlags();
        let var3 = this.field_475[arg0];
        if (var3 === undefined) {
            var3 = this.field_475[arg0] = {};
        }
        for (var1 = 0; var1 < var2.length - 1; var1++) {
            if (var3[var2[var1]] === undefined) {
                var3 = var3[var2[var1]] = {};
            } else {
                var3 = var3[var2[var1]] as Record<number, unknown>;
            }
        }
        var3[var2[var1]] = arg2;
        this.field_476.push(arg2);
    }

    // 822 obf: bootstrap.bbp._pke
    method_276(): unknown[] {
        return this.field_476;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
