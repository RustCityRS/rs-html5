import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 858 obf: bootstrap.iq.a
// 858 obf: bootstrap.iq
export class TextureToQuadFS {
    private constructor() {}

    // 858 obf: bootstrap.iq._mz
    static method_86(): string {
        return '';
    }

    // 858 obf: bootstrap.iq._nc
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jf;\n\nuniform sampler2D _dc;\n\nvoid main(void) {\n	gl_FragColor=texture2D(_dc,_jf);\n}';
    }

    // 858 obf: bootstrap.iq._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        return var1;
    }
}
