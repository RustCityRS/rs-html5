import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 858 obf: g.fnk.a
// 858 obf: g.fnk
export class GaussianBlurAlphaFS {
    private constructor() {}

    // 858 obf: g.fnk._oi
    static method_5265(): string {
        return '';
    }

    // 858 obf: g.fnk._om
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iw;\n\nuniform sampler2D _cs;\nuniform vec2 _el;\nuniform vec4 _en;\n\nvoid main(void) {\n   vec4 _vq=texture2D(_cs,_iw);\n   if (_vq.a<1.0) {\n       vec4 _je=vec4(0.0,0.0,0.0,0.0);\n       _je+=texture2D(_cs,_iw)*0.091396265;\n       _je+=texture2D(_cs,_iw+(-1.0*_el))*0.088584304;\n       _je+=texture2D(_cs,_iw+( 1.0*_el))*0.088584304;\n       _je+=texture2D(_cs,_iw+(-2.0*_el))*0.08065692;\n       _je+=texture2D(_cs,_iw+( 2.0*_el))*0.08065692;\n       _je+=texture2D(_cs,_iw+(-3.0*_el))*0.068989515;\n       _je+=texture2D(_cs,_iw+( 3.0*_el))*0.068989515;\n       _je+=texture2D(_cs,_iw+(-4.0*_el))*0.055434637;\n       _je+=texture2D(_cs,_iw+( 4.0*_el))*0.055434637;\n       _je+=texture2D(_cs,_iw+(-5.0*_el))*0.04184426;\n       _je+=texture2D(_cs,_iw+( 5.0*_el))*0.04184426;\n       _je+=texture2D(_cs,_iw+(-6.0*_el))*0.029672023;\n       _je+=texture2D(_cs,_iw+( 6.0*_el))*0.029672023;\n       _je+=texture2D(_cs,_iw+(-7.0*_el))*0.019765828;\n       _je+=texture2D(_cs,_iw+( 7.0*_el))*0.019765828;\n       _je+=texture2D(_cs,_iw+(-8.0*_el))*0.012369139;\n       _je+=texture2D(_cs,_iw+( 8.0*_el))*0.012369139;\n       _je*=2.0;\n       gl_FragColor=_je*_en;\n   }\n   else {\n       gl_FragColor=_vq;\n   }\n}';
    }

    // 858 obf: g.fnk._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.field_6873);
        var1.push(ShaderElement.field_6874);
        return var1;
    }
}
