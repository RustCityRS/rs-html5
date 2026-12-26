import type { ShaderConstant } from '../../ShaderElement';

// 780 obf: g.elu.a
// 780 obf: g.elu
export class MapColourFS {
    private constructor() {}

    // 780 obf: g.elu._oi
    static method_6198(): string {
        return '';
    }

    // 780 obf: g.elu._om
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _jg;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_FragColor=_jg;\n';
        var1 += '}';
        return var1;
    }

    // 780 obf: g.elu._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        return new Array<ShaderConstant>(0);
    }
}
