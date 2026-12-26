import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 831 obf: d.dnh
export class ShaderCache {
    // 831 obf: d.dnh._fpg
    field_7446!: Record<number, unknown>[];
    // 831 obf: d.dnh._fpi
    field_7447!: unknown[];

    // 831 obf: d.dnh.<init>
    constructor() {
        this.clear();
    }

    // 831 obf: d.dnh.clear
    clear(): void {
        this.field_7446 = new Array<Record<number, unknown>>(ShaderType._internal_of());
        this.field_7447 = new Array<unknown>(0);
    }

    // 831 obf: d.dnh._ejp
    getShader(arg0: number, arg1: EffectList): GLProgram | undefined {
        const var1 = arg1.getFlags();
        let var2: unknown = this.field_7446[arg0];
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

    // 831 obf: d.dnh._exb
    method_5459(arg0: number, arg1: EffectList, arg2: GLProgram): void {
        let var1: number;

        const var2 = arg1.getFlags();
        let var3 = this.field_7446[arg0];
        if (var3 === undefined) {
            var3 = this.field_7446[arg0] = {};
        }
        for (var1 = 0; var1 < var2.length - 1; var1++) {
            if (var3[var2[var1]] === undefined) {
                var3 = var3[var2[var1]] = {};
            } else {
                var3 = var3[var2[var1]] as Record<number, unknown>;
            }
        }
        var3[var2[var1]] = arg2;
        this.field_7447.push(arg2);
    }

    // 831 obf: d.dnh._fpk
    method_5460(): unknown[] {
        return this.field_7447;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
