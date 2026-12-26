import type { ShaderConstant } from '../../ShaderElement';

// 858 obf: bootstrap.bu.a
// 858 obf: bootstrap.bu
export class LineFS {
    private constructor() {}

    // 858 obf: bootstrap.bu._mz
    static method_86(): string {
        return '';
    }

    // 858 obf: bootstrap.bu._nc
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _la;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_FragColor=_la;\n';
        var1 += '}';
        return var1;
    }

    // 858 obf: bootstrap.bu._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        return new Array<ShaderConstant>(0);
    }
}
