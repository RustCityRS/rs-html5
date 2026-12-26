import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 858 obf: bootstrap.yb.a
// 858 obf: bootstrap.yb
export class GaussianBlurFS {
    private constructor() {}

    // 858 obf: bootstrap.yb._mz
    static method_86(): string {
        return '';
    }

    // 858 obf: bootstrap.yb._nc
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jf;\n\nuniform sampler2D _dc;\nuniform vec2 _di;\n\nvoid main(void) {\n	vec4 _ou=vec4(0.0,0.0,0.0,0.0);\n   _ou+=texture2D(_dc,_jf)*0.091396265;\n   _ou+=texture2D(_dc,_jf+(-1.0*_di))*0.088584304;\n   _ou+=texture2D(_dc,_jf+( 1.0*_di))*0.088584304;\n   _ou+=texture2D(_dc,_jf+(-2.0*_di))*0.08065692;\n   _ou+=texture2D(_dc,_jf+( 2.0*_di))*0.08065692;\n   _ou+=texture2D(_dc,_jf+(-3.0*_di))*0.068989515;\n   _ou+=texture2D(_dc,_jf+( 3.0*_di))*0.068989515;\n   _ou+=texture2D(_dc,_jf+(-4.0*_di))*0.055434637;\n   _ou+=texture2D(_dc,_jf+( 4.0*_di))*0.055434637;\n   _ou+=texture2D(_dc,_jf+(-5.0*_di))*0.04184426;\n   _ou+=texture2D(_dc,_jf+( 5.0*_di))*0.04184426;\n   _ou+=texture2D(_dc,_jf+(-6.0*_di))*0.029672023;\n   _ou+=texture2D(_dc,_jf+( 6.0*_di))*0.029672023;\n   _ou+=texture2D(_dc,_jf+(-7.0*_di))*0.019765828;\n   _ou+=texture2D(_dc,_jf+( 7.0*_di))*0.019765828;\n   _ou+=texture2D(_dc,_jf+(-8.0*_di))*0.012369139;\n   _ou+=texture2D(_dc,_jf+( 8.0*_di))*0.012369139;\n	gl_FragColor=vec4(_ou.rgb,1.0);\n}';
    }

    // 858 obf: bootstrap.yb._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.uTextureStep);
        return var1;
    }
}
