import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 855 obf: f.dnh
export class ShaderCache {
    // 855 obf: f.dnh._fpg
    field_7368!: Record<number, unknown>[];
    // 855 obf: f.dnh._fpi
    field_7369!: unknown[];

    // 855 obf: f.dnh.<init>
    constructor() {
        this.clear();
    }

    // 855 obf: f.dnh.clear
    clear(): void {
        this.field_7368 = new Array<Record<number, unknown>>(ShaderType.method_5476());
        this.field_7369 = new Array<unknown>(0);
    }

    // 855 obf: f.dnh._ejp
    getShader(arg0: number, arg1: EffectList): GLProgram | undefined {
        const var1 = arg1.getFlags();
        let var2: unknown = this.field_7368[arg0];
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

    // 855 obf: f.dnh._exb
    method_5478(arg0: number, arg1: EffectList, arg2: GLProgram): void {
        let var1: number;

        const var2 = arg1.getFlags();
        let var3 = this.field_7368[arg0];
        if (var3 === undefined) {
            var3 = this.field_7368[arg0] = {};
        }
        for (var1 = 0; var1 < var2.length - 1; var1++) {
            if (var3[var2[var1]] === undefined) {
                var3 = var3[var2[var1]] = {};
            } else {
                var3 = var3[var2[var1]] as Record<number, unknown>;
            }
        }
        var3[var2[var1]] = arg2;
        this.field_7369.push(arg2);
    }

    // 855 obf: f.dnh._fpk
    method_5479(): unknown[] {
        return this.field_7369;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
