import type { ShaderConstant } from '../../ShaderElement';

// 789 obf: e.dnr.a
// 789 obf: e.dnr
export class LineFS {
    private constructor() {}

    // 789 obf: e.dnr._oi
    static method_5317(): string {
        return '';
    }

    // 789 obf: e.dnr._om
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _jn;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_FragColor=_jn;\n';
        var1 += '}';
        return var1;
    }

    // 789 obf: e.dnr._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        return new Array<ShaderConstant>(0);
    }
}
