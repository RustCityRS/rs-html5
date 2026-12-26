import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 858 obf: bootstrap.ru.a
// 858 obf: bootstrap.ru
export class WeightedBlurFS {
    private constructor() {}

    // 858 obf: bootstrap.ru._mz
    static method_86(): string {
        return '';
    }

    // 858 obf: bootstrap.ru._nc
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jf;\n\nuniform sampler2D _dc;\nuniform vec2 _di;\n\nvoid main(void) {\n	vec4 _ou=vec4(0.0,0.0,0.0,0.0);\n	_ou+=texture2D(_dc,_jf-_di*4.0)*0.05;\n	_ou+=texture2D(_dc,_jf-_di*3.0)*0.09;\n	_ou+=texture2D(_dc,_jf-_di*2.0)*0.12;\n	_ou+=texture2D(_dc,_jf-_di)*0.15;\n	_ou+=texture2D(_dc,_jf)*0.16;\n	_ou+=texture2D(_dc,_jf+_di*1.0)*0.15;\n	_ou+=texture2D(_dc,_jf+_di*2.0)*0.12;\n	_ou+=texture2D(_dc,_jf+_di*3.0)*0.09;\n	_ou+=texture2D(_dc,_jf+_di*4.0)*0.05;\n	gl_FragColor=vec4(_ou.rgb,1.0);\n}';
    }

    // 858 obf: bootstrap.ru._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.uTextureStep);
        return var1;
    }
}
