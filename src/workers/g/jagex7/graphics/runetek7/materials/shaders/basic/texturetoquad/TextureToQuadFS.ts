import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 854 obf: g.frx.a
// 854 obf: g.frx
export class TextureToQuadFS {
    private constructor() {}

    // 854 obf: g.frx._oi
    static method_6448(): string {
        return '';
    }

    // 854 obf: g.frx._om
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iw;\n\nuniform sampler2D _cs;\n\nvoid main(void) {\n	gl_FragColor=texture2D(_cs,_iw);\n}';
    }

    // 854 obf: g.frx._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        return var1;
    }
}
