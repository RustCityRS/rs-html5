import type { ShaderConstant } from '../../ShaderElement';

// 858 obf: f.dnr.a
// 858 obf: f.dnr
export class LineFS {
    private constructor() {}

    // 858 obf: f.dnr._oi
    static method_4264(): string {
        return '';
    }

    // 858 obf: f.dnr._om
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _jn;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_FragColor=_jn;\n';
        var1 += '}';
        return var1;
    }

    // 858 obf: f.dnr._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        return new Array<ShaderConstant>(0);
    }
}
