import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// Candidate method: _oge = getShader

// 855 obf: bootstrap.bbe
export class ShaderCache {
    // 855 obf: bootstrap.bbe._psk
    field_725!: Record<number, unknown>[];
    // 855 obf: bootstrap.bbe._psl
    field_726!: unknown[];

    // 855 obf: bootstrap.bbe.<init>
    constructor() {
        this.clear();
    }

    // 855 obf: bootstrap.bbe.clear
    clear(): void {
        this.field_725 = new Array<Record<number, unknown>>(ShaderType.method_389());
        this.field_726 = new Array<unknown>(0);
    }

    // 855 obf: bootstrap.bbe._oge
    method_391(arg0: number, arg1: EffectList): GLProgram | undefined {
        const var1 = arg1.getFlags();
        let var2: unknown = this.field_725[arg0];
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

    // 855 obf: bootstrap.bbe._duf
    method_392(arg0: number, arg1: EffectList, arg2: GLProgram): void {
        let var1: number;

        const var2 = arg1.getFlags();
        let var3 = this.field_725[arg0];
        if (var3 === undefined) {
            var3 = this.field_725[arg0] = {};
        }
        for (var1 = 0; var1 < var2.length - 1; var1++) {
            if (var3[var2[var1]] === undefined) {
                var3 = var3[var2[var1]] = {};
            } else {
                var3 = var3[var2[var1]] as Record<number, unknown>;
            }
        }
        var3[var2[var1]] = arg2;
        this.field_726.push(arg2);
    }

    // 855 obf: bootstrap.bbe._psn
    method_393(): unknown[] {
        return this.field_726;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
