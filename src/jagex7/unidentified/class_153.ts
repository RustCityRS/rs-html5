import type { ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 780 obf: bootstrap.rt.a
// 780 obf: bootstrap.rt
export class class_153 {
    private constructor() {}

    // 780 obf: bootstrap.rt._mp
    static method_135(): string {
        return '';
    }

    // 780 obf: bootstrap.rt._mq
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _kl;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_FragColor=_kl;\n';
        var1 += '}';
        return var1;
    }

    // 780 obf: bootstrap.rt._mu
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        return new Array<ShaderConstant>(0);
    }
}
