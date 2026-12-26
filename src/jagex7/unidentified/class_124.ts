import type { ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 789 obf: bootstrap.dg.a
// 789 obf: bootstrap.dg
export class class_124 {
    private constructor() {}

    // 789 obf: bootstrap.dg._mz
    static method_461(): string {
        return '';
    }

    // 789 obf: bootstrap.dg._nf
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _ks;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_FragColor=_ks;\n';
        var1 += '}';
        return var1;
    }

    // 789 obf: bootstrap.dg._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        return new Array<ShaderConstant>(0);
    }
}
