import type { ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 783 obf: bootstrap.ey.a
// 783 obf: bootstrap.ey
export class class_107 {
    private constructor() {}

    // 783 obf: bootstrap.ey._mw
    static method_201(): string {
        return '';
    }

    // 783 obf: bootstrap.ey._mz
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _ku;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_FragColor=_ku;\n';
        var1 += '}';
        return var1;
    }

    // 783 obf: bootstrap.ey._nf
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        return new Array<ShaderConstant>(0);
    }
}
