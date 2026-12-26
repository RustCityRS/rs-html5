import type { ShaderConstant } from '../../ShaderElement';

// 783 obf: e.eds.a
// 783 obf: e.eds
export class MapColourFS {
    private constructor() {}

    // 783 obf: e.eds._oi
    static method_5234(): string {
        return '';
    }

    // 783 obf: e.eds._om
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _jn;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_FragColor=_jn;\n';
        var1 += '}';
        return var1;
    }

    // 783 obf: e.eds._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        return new Array<ShaderConstant>(0);
    }
}
