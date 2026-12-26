import type { ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 822 obf: bootstrap.bec.a
// 822 obf: bootstrap.bec
export class class_14 {
    private constructor() {}

    // 822 obf: bootstrap.bec._nc
    static method_214(): string {
        return '';
    }

    // 822 obf: bootstrap.bec._ng
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _kk;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_FragColor=_kk;\n';
        var1 += '}';
        return var1;
    }

    // 822 obf: bootstrap.bec._ni
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        return new Array<ShaderConstant>(0);
    }
}
