import type { ShaderConstant } from '../../ShaderElement';

// 858 obf: g.elu.a
// 858 obf: g.elu
export class MapColourFS {
    private constructor() {}

    // 858 obf: g.elu._oi
    static method_5265(): string {
        return '';
    }

    // 858 obf: g.elu._om
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _jg;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_FragColor=_jg;\n';
        var1 += '}';
        return var1;
    }

    // 858 obf: g.elu._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        return new Array<ShaderConstant>(0);
    }
}
