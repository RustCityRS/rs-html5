import type { ShaderConstant } from '../../ShaderElement';

// 855 obf: h.elu.a
// 855 obf: h.elu
export class MapColourFS {
    private constructor() {}

    // 855 obf: h.elu._oi
    static method_6453(): string {
        return '';
    }

    // 855 obf: h.elu._om
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _jg;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_FragColor=_jg;\n';
        var1 += '}';
        return var1;
    }

    // 855 obf: h.elu._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        return new Array<ShaderConstant>(0);
    }
}
