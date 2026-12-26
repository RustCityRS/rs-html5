import type { GLProgram } from '../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// Candidate method: _nll = getShader

// 780 obf: bootstrap.bzn
export class ShaderCache {
    // 780 obf: bootstrap.bzn._ovb
    field_815!: Record<number, unknown>[];
    // 780 obf: bootstrap.bzn._ovc
    field_816!: unknown[];

    // 780 obf: bootstrap.bzn.<init>
    constructor() {
        this.clear();
    }

    // 780 obf: bootstrap.bzn.clear
    clear(): void {
        this.field_815 = new Array<Record<number, unknown>>(ShaderType.method_548());
        this.field_816 = new Array<unknown>(0);
    }

    // 780 obf: bootstrap.bzn._nll
    method_555(arg0: number, arg1: EffectList): GLProgram | undefined {
        const var1 = arg1.getFlags();
        let var2: unknown = this.field_815[arg0];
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

    // 780 obf: bootstrap.bzn._dvb
    method_550(arg0: number, arg1: EffectList, arg2: GLProgram): void {
        let var1: number;

        const var2 = arg1.getFlags();
        let var3 = this.field_815[arg0];
        if (var3 === undefined) {
            var3 = this.field_815[arg0] = {};
        }
        for (var1 = 0; var1 < var2.length - 1; var1++) {
            if (var3[var2[var1]] === undefined) {
                var3 = var3[var2[var1]] = {};
            } else {
                var3 = var3[var2[var1]] as Record<number, unknown>;
            }
        }
        var3[var2[var1]] = arg2;
        this.field_816.push(arg2);
    }

    // 780 obf: bootstrap.bzn._ove
    method_556(): unknown[] {
        return this.field_816;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
