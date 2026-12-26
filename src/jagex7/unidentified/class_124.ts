import type { ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 854 obf: bootstrap.zc.a
// 854 obf: bootstrap.zc
export class class_124 {
    private constructor() {}

    // 854 obf: bootstrap.zc._nk
    static method_241(): string {
        return '';
    }

    // 854 obf: bootstrap.zc._no
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _kr;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_FragColor=_kr;\n';
        var1 += '}';
        return var1;
    }

    // 854 obf: bootstrap.zc._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        return new Array<ShaderConstant>(0);
    }
}
