import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 783 obf: g.esq
export class ShaderCache {
    // 783 obf: g.esq._fpg
    field_8526!: Record<number, unknown>[];
    // 783 obf: g.esq._fpi
    field_8527!: unknown[];

    // 783 obf: g.esq.<init>
    constructor() {
        this.clear();
    }

    // 783 obf: g.esq.clear
    clear(): void {
        this.field_8526 = new Array<Record<number, unknown>>(ShaderType.method_6305());
        this.field_8527 = new Array<unknown>(0);
    }

    // 783 obf: g.esq._ejp
    getShader(arg0: number, arg1: EffectList): GLProgram | undefined {
        const var1 = arg1.getFlags();
        let var2: unknown = this.field_8526[arg0];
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

    // 783 obf: g.esq._exb
    method_6308(arg0: number, arg1: EffectList, arg2: GLProgram): void {
        let var1: number;

        const var2 = arg1.getFlags();
        let var3 = this.field_8526[arg0];
        if (var3 === undefined) {
            var3 = this.field_8526[arg0] = {};
        }
        for (var1 = 0; var1 < var2.length - 1; var1++) {
            if (var3[var2[var1]] === undefined) {
                var3 = var3[var2[var1]] = {};
            } else {
                var3 = var3[var2[var1]] as Record<number, unknown>;
            }
        }
        var3[var2[var1]] = arg2;
        this.field_8527.push(arg2);
    }

    // 783 obf: g.esq._fpk
    method_6309(): unknown[] {
        return this.field_8527;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
