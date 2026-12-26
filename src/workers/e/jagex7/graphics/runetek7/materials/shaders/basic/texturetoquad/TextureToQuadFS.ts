import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 822 obf: e.egq.a
// 822 obf: e.egq
export class TextureToQuadFS {
    private constructor() {}

    // 822 obf: e.egq._oi
    static method_5469(): string {
        return '';
    }

    // 822 obf: e.egq._om
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jc;\n\nuniform sampler2D _cw;\n\nvoid main(void) {\n	gl_FragColor=texture2D(_cw,_jc);\n}';
    }

    // 822 obf: e.egq._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        return var1;
    }
}
