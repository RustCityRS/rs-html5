import type { ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 831 obf: bootstrap.boa.a
// 831 obf: bootstrap.boa
export class class_42 {
    private constructor() {}

    // 831 obf: bootstrap.boa._nj
    static method_347(): string {
        return '';
    }

    // 831 obf: bootstrap.boa._nv
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _le;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_FragColor=_le;\n';
        var1 += '}';
        return var1;
    }

    // 831 obf: bootstrap.boa._oa
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        return new Array<ShaderConstant>(0);
    }
}
