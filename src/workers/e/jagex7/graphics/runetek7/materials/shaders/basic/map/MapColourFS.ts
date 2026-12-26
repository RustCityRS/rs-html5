import type { ShaderConstant } from '../../ShaderElement';

// 822 obf: e.eds.a
// 822 obf: e.eds
export class MapColourFS {
    private constructor() {}

    // 822 obf: e.eds._oi
    static method_5469(): string {
        return '';
    }

    // 822 obf: e.eds._om
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _jn;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_FragColor=_jn;\n';
        var1 += '}';
        return var1;
    }

    // 822 obf: e.eds._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        return new Array<ShaderConstant>(0);
    }
}
