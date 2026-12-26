import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 858 obf: bootstrap.bti.a
// 858 obf: bootstrap.bti
export class GaussianBlurAlphaFS {
    private constructor() {}

    // 858 obf: bootstrap.bti._mz
    static method_86(): string {
        return '';
    }

    // 858 obf: bootstrap.bti._nc
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jf;\n\nuniform sampler2D _dc;\nuniform vec2 _ey;\nuniform vec4 _fa;\n\nvoid main(void) {\n   vec4 _ot=texture2D(_dc,_jf);\n   if (_ot.a<1.0) {\n       vec4 _ou=vec4(0.0,0.0,0.0,0.0);\n       _ou+=texture2D(_dc,_jf)*0.091396265;\n       _ou+=texture2D(_dc,_jf+(-1.0*_ey))*0.088584304;\n       _ou+=texture2D(_dc,_jf+( 1.0*_ey))*0.088584304;\n       _ou+=texture2D(_dc,_jf+(-2.0*_ey))*0.08065692;\n       _ou+=texture2D(_dc,_jf+( 2.0*_ey))*0.08065692;\n       _ou+=texture2D(_dc,_jf+(-3.0*_ey))*0.068989515;\n       _ou+=texture2D(_dc,_jf+( 3.0*_ey))*0.068989515;\n       _ou+=texture2D(_dc,_jf+(-4.0*_ey))*0.055434637;\n       _ou+=texture2D(_dc,_jf+( 4.0*_ey))*0.055434637;\n       _ou+=texture2D(_dc,_jf+(-5.0*_ey))*0.04184426;\n       _ou+=texture2D(_dc,_jf+( 5.0*_ey))*0.04184426;\n       _ou+=texture2D(_dc,_jf+(-6.0*_ey))*0.029672023;\n       _ou+=texture2D(_dc,_jf+( 6.0*_ey))*0.029672023;\n       _ou+=texture2D(_dc,_jf+(-7.0*_ey))*0.019765828;\n       _ou+=texture2D(_dc,_jf+( 7.0*_ey))*0.019765828;\n       _ou+=texture2D(_dc,_jf+(-8.0*_ey))*0.012369139;\n       _ou+=texture2D(_dc,_jf+( 8.0*_ey))*0.012369139;\n       _ou*=2.0;\n       gl_FragColor=_ou*_fa;\n   }\n   else {\n       gl_FragColor=_ot;\n   }\n}';
    }

    // 858 obf: bootstrap.bti._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.field_150);
        var1.push(ShaderElement.field_151);
        return var1;
    }
}
