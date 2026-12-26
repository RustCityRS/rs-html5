import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 855 obf: f.egq.a
// 855 obf: f.egq
export class TextureToQuadFS {
    private constructor() {}

    // 855 obf: f.egq._oi
    static method_5465(): string {
        return '';
    }

    // 855 obf: f.egq._om
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jc;\n\nuniform sampler2D _cw;\n\nvoid main(void) {\n	gl_FragColor=texture2D(_cw,_jc);\n}';
    }

    // 855 obf: f.egq._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        return var1;
    }
}
