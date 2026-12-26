import type { ShaderConstant } from '../../ShaderElement';

// 783 obf: g.fac.a
// 783 obf: g.fac
export class LineFS {
    private constructor() {}

    // 783 obf: g.fac._oi
    static method_6225(): string {
        return '';
    }

    // 783 obf: g.fac._om
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _jg;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_FragColor=_jg;\n';
        var1 += '}';
        return var1;
    }

    // 783 obf: g.fac._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        return new Array<ShaderConstant>(0);
    }
}
