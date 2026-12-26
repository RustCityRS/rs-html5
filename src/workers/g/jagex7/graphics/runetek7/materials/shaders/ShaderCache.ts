import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 822 obf: g.esq
export class ShaderCache {
    // 822 obf: g.esq._fpg
    field_8861!: Record<number, unknown>[];
    // 822 obf: g.esq._fpi
    field_8862!: unknown[];

    // 822 obf: g.esq.<init>
    constructor() {
        this.clear();
    }

    // 822 obf: g.esq.clear
    clear(): void {
        this.field_8861 = new Array<Record<number, unknown>>(ShaderType.method_6544());
        this.field_8862 = new Array<unknown>(0);
    }

    // 822 obf: g.esq._ejp
    getShader(arg0: number, arg1: EffectList): GLProgram | undefined {
        const var1 = arg1.getFlags();
        let var2: unknown = this.field_8861[arg0];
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

    // 822 obf: g.esq._exb
    method_6547(arg0: number, arg1: EffectList, arg2: GLProgram): void {
        let var1: number;

        const var2 = arg1.getFlags();
        let var3 = this.field_8861[arg0];
        if (var3 === undefined) {
            var3 = this.field_8861[arg0] = {};
        }
        for (var1 = 0; var1 < var2.length - 1; var1++) {
            if (var3[var2[var1]] === undefined) {
                var3 = var3[var2[var1]] = {};
            } else {
                var3 = var3[var2[var1]] as Record<number, unknown>;
            }
        }
        var3[var2[var1]] = arg2;
        this.field_8862.push(arg2);
    }

    // 822 obf: g.esq._fpk
    method_6548(): unknown[] {
        return this.field_8862;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
