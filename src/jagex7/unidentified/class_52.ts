import type { ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 855 obf: bootstrap.bxg.a
// 855 obf: bootstrap.bxg
export class class_52 {
    private constructor() {}

    // 855 obf: bootstrap.bxg._ni
    static method_357(): string {
        return '';
    }

    // 855 obf: bootstrap.bxg._nk
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _kz;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_FragColor=_kz;\n';
        var1 += '}';
        return var1;
    }

    // 855 obf: bootstrap.bxg._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        return new Array<ShaderConstant>(0);
    }
}
