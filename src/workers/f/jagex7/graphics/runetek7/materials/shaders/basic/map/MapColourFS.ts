import type { ShaderConstant } from '../../ShaderElement';

// 789 obf: f.elu.a
// 789 obf: f.elu
export class MapColourFS {
    private constructor() {}

    // 789 obf: f.elu._oi
    static method_6309(): string {
        return '';
    }

    // 789 obf: f.elu._om
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _jg;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_FragColor=_jg;\n';
        var1 += '}';
        return var1;
    }

    // 789 obf: f.elu._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        return new Array<ShaderConstant>(0);
    }
}
