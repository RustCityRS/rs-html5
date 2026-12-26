import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 858 obf: bootstrap.byl
export class ShaderCache {
    // 858 obf: bootstrap.byl._pqy
    field_337!: Record<number, unknown>[];
    // 858 obf: bootstrap.byl._pra
    field_338!: unknown[];

    // 858 obf: bootstrap.byl.<init>
    constructor() {
        this.clear();
    }

    // 858 obf: bootstrap.byl.clear
    clear(): void {
        this.field_337 = new Array<Record<number, unknown>>(ShaderType.method_152());
        this.field_338 = new Array<unknown>(0);
    }

    // 858 obf: bootstrap.byl._ofh
    getShader(arg0: number, arg1: EffectList): GLProgram | undefined {
        const var1 = arg1.getFlags();
        let var2: unknown = this.field_337[arg0];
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

    // 858 obf: bootstrap.byl._dva
    method_154(arg0: number, arg1: EffectList, arg2: GLProgram): void {
        let var1: number;

        const var2 = arg1.getFlags();
        let var3 = this.field_337[arg0];
        if (var3 === undefined) {
            var3 = this.field_337[arg0] = {};
        }
        for (var1 = 0; var1 < var2.length - 1; var1++) {
            if (var3[var2[var1]] === undefined) {
                var3 = var3[var2[var1]] = {};
            } else {
                var3 = var3[var2[var1]] as Record<number, unknown>;
            }
        }
        var3[var2[var1]] = arg2;
        this.field_338.push(arg2);
    }

    // 858 obf: bootstrap.byl._prb
    method_178(): unknown[] {
        return this.field_338;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
