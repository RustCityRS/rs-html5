import type { ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 831 obf: bootstrap.bfy.a
// 831 obf: bootstrap.bfy
export class class_17 {
    private constructor() {}

    // 831 obf: bootstrap.bfy._nj
    static method_347(): string {
        return '';
    }

    // 831 obf: bootstrap.bfy._nv
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _le;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_FragColor=_le;\n';
        var1 += '}';
        return var1;
    }

    // 831 obf: bootstrap.bfy._oa
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        return new Array<ShaderConstant>(0);
    }
}
