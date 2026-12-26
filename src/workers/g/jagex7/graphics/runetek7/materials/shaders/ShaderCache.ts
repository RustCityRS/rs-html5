import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 854 obf: g.esq
export class ShaderCache {
    // 854 obf: g.esq._fpg
    field_8840!: Record<number, unknown>[];
    // 854 obf: g.esq._fpi
    field_8841!: unknown[];

    // 854 obf: g.esq.<init>
    constructor() {
        this.clear();
    }

    // 854 obf: g.esq.clear
    clear(): void {
        this.field_8840 = new Array<Record<number, unknown>>(ShaderType.method_6528());
        this.field_8841 = new Array<unknown>(0);
    }

    // 854 obf: g.esq._ejp
    getShader(arg0: number, arg1: EffectList): GLProgram | undefined {
        const var1 = arg1.getFlags();
        let var2: unknown = this.field_8840[arg0];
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

    // 854 obf: g.esq._exb
    method_6531(arg0: number, arg1: EffectList, arg2: GLProgram): void {
        let var1: number;

        const var2 = arg1.getFlags();
        let var3 = this.field_8840[arg0];
        if (var3 === undefined) {
            var3 = this.field_8840[arg0] = {};
        }
        for (var1 = 0; var1 < var2.length - 1; var1++) {
            if (var3[var2[var1]] === undefined) {
                var3 = var3[var2[var1]] = {};
            } else {
                var3 = var3[var2[var1]] as Record<number, unknown>;
            }
        }
        var3[var2[var1]] = arg2;
        this.field_8841.push(arg2);
    }

    // 854 obf: g.esq._fpk
    method_6532(): unknown[] {
        return this.field_8841;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
