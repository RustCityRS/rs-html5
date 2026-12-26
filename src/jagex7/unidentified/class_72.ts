import type { ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 855 obf: bootstrap.df.a
// 855 obf: bootstrap.df
export class class_72 {
    private constructor() {}

    // 855 obf: bootstrap.df._ni
    static method_357(): string {
        return '';
    }

    // 855 obf: bootstrap.df._nk
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _kz;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_FragColor=_kz;\n';
        var1 += '}';
        return var1;
    }

    // 855 obf: bootstrap.df._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        return new Array<ShaderConstant>(0);
    }
}
