import type { ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 780 obf: bootstrap.vi.a
// 780 obf: bootstrap.vi
export class class_159 {
    private constructor() {}

    // 780 obf: bootstrap.vi._mp
    static method_135(): string {
        return '';
    }

    // 780 obf: bootstrap.vi._mq
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _kl;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_FragColor=_kl;\n';
        var1 += '}';
        return var1;
    }

    // 780 obf: bootstrap.vi._mu
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        return new Array<ShaderConstant>(0);
    }
}
