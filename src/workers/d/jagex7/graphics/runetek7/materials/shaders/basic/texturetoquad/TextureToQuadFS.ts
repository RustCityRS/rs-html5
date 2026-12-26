import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 831 obf: d.egq.a
// 831 obf: d.egq
export class TextureToQuadFS {
    private constructor() {}

    // 831 obf: d.egq._oi
    static method_5448(): string {
        return '';
    }

    // 831 obf: d.egq._om
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jc;\n\nuniform sampler2D _cw;\n\nvoid main(void) {\n	gl_FragColor=texture2D(_cw,_jc);\n}';
    }

    // 831 obf: d.egq._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        return var1;
    }
}
