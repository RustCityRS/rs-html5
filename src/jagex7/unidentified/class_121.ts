import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 780 obf: bootstrap.gy.a
// 780 obf: bootstrap.gy
export class class_121 {
    private constructor() {}

    // 780 obf: bootstrap.gy._mp
    static method_135(): string {
        return '';
    }

    // 780 obf: bootstrap.gy._mq
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _im;\n\nuniform sampler2D _ct;\nuniform vec2 _ek;\nuniform vec4 _el;\n\nvoid main(void) {\n   vec4 _oh=texture2D(_ct,_im);\n   if (_oh.a<1.0) {\n       vec4 _oj=vec4(0.0,0.0,0.0,0.0);\n       _oj+=texture2D(_ct,_im)*0.091396265;\n       _oj+=texture2D(_ct,_im+(-1.0*_ek))*0.088584304;\n       _oj+=texture2D(_ct,_im+( 1.0*_ek))*0.088584304;\n       _oj+=texture2D(_ct,_im+(-2.0*_ek))*0.08065692;\n       _oj+=texture2D(_ct,_im+( 2.0*_ek))*0.08065692;\n       _oj+=texture2D(_ct,_im+(-3.0*_ek))*0.068989515;\n       _oj+=texture2D(_ct,_im+( 3.0*_ek))*0.068989515;\n       _oj+=texture2D(_ct,_im+(-4.0*_ek))*0.055434637;\n       _oj+=texture2D(_ct,_im+( 4.0*_ek))*0.055434637;\n       _oj+=texture2D(_ct,_im+(-5.0*_ek))*0.04184426;\n       _oj+=texture2D(_ct,_im+( 5.0*_ek))*0.04184426;\n       _oj+=texture2D(_ct,_im+(-6.0*_ek))*0.029672023;\n       _oj+=texture2D(_ct,_im+( 6.0*_ek))*0.029672023;\n       _oj+=texture2D(_ct,_im+(-7.0*_ek))*0.019765828;\n       _oj+=texture2D(_ct,_im+( 7.0*_ek))*0.019765828;\n       _oj+=texture2D(_ct,_im+(-8.0*_ek))*0.012369139;\n       _oj+=texture2D(_ct,_im+( 8.0*_ek))*0.012369139;\n       _oj*=2.0;\n       gl_FragColor=_oj*_el;\n   }\n   else {\n       gl_FragColor=_oh;\n   }\n}';
    }

    // 780 obf: bootstrap.gy._mu
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_110);
        var1.push(ShaderElement.field_140);
        var1.push(ShaderElement.field_141);
        return var1;
    }
}
