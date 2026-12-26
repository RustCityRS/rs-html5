import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 783 obf: e.dnh
export class ShaderCache {
    // 783 obf: e.dnh._fpg
    field_7063!: Record<number, unknown>[];
    // 783 obf: e.dnh._fpi
    field_7064!: unknown[];

    // 783 obf: e.dnh.<init>
    constructor() {
        this.clear();
    }

    // 783 obf: e.dnh.clear
    clear(): void {
        this.field_7063 = new Array<Record<number, unknown>>(ShaderType.method_5245());
        this.field_7064 = new Array<unknown>(0);
    }

    // 783 obf: e.dnh._ejp
    getShader(arg0: number, arg1: EffectList): GLProgram | undefined {
        const var1 = arg1.getFlags();
        let var2: unknown = this.field_7063[arg0];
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

    // 783 obf: e.dnh._exb
    method_5247(arg0: number, arg1: EffectList, arg2: GLProgram): void {
        let var1: number;

        const var2 = arg1.getFlags();
        let var3 = this.field_7063[arg0];
        if (var3 === undefined) {
            var3 = this.field_7063[arg0] = {};
        }
        for (var1 = 0; var1 < var2.length - 1; var1++) {
            if (var3[var2[var1]] === undefined) {
                var3 = var3[var2[var1]] = {};
            } else {
                var3 = var3[var2[var1]] as Record<number, unknown>;
            }
        }
        var3[var2[var1]] = arg2;
        this.field_7064.push(arg2);
    }

    // 783 obf: e.dnh._fpk
    method_5248(): unknown[] {
        return this.field_7064;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
