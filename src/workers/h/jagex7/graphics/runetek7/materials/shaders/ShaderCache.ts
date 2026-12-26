import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 855 obf: h.esq
export class ShaderCache {
    // 855 obf: h.esq._fpg
    field_8834!: Record<number, unknown>[];
    // 855 obf: h.esq._fpi
    field_8835!: unknown[];

    // 855 obf: h.esq.<init>
    constructor() {
        this.clear();
    }

    // 855 obf: h.esq.clear
    clear(): void {
        this.field_8834 = new Array<Record<number, unknown>>(ShaderType.method_6533());
        this.field_8835 = new Array<unknown>(0);
    }

    // 855 obf: h.esq._ejp
    getShader(arg0: number, arg1: EffectList): GLProgram | undefined {
        const var1 = arg1.getFlags();
        let var2: unknown = this.field_8834[arg0];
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

    // 855 obf: h.esq._exb
    method_6536(arg0: number, arg1: EffectList, arg2: GLProgram): void {
        let var1: number;

        const var2 = arg1.getFlags();
        let var3 = this.field_8834[arg0];
        if (var3 === undefined) {
            var3 = this.field_8834[arg0] = {};
        }
        for (var1 = 0; var1 < var2.length - 1; var1++) {
            if (var3[var2[var1]] === undefined) {
                var3 = var3[var2[var1]] = {};
            } else {
                var3 = var3[var2[var1]] as Record<number, unknown>;
            }
        }
        var3[var2[var1]] = arg2;
        this.field_8835.push(arg2);
    }

    // 855 obf: h.esq._fpk
    method_6537(): unknown[] {
        return this.field_8835;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
