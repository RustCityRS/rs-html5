import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 822 obf: g.fhz.a
// 822 obf: g.fhz
export class GaussianBlurFS {
    private constructor() {}

    // 822 obf: g.fhz._oi
    static method_6464(): string {
        return '';
    }

    // 822 obf: g.fhz._om
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iw;\n\nuniform sampler2D _cs;\nuniform vec2 _cw;\n\nvoid main(void) {\n	vec4 _je=vec4(0.0,0.0,0.0,0.0);\n   _je+=texture2D(_cs,_iw)*0.091396265;\n   _je+=texture2D(_cs,_iw+(-1.0*_cw))*0.088584304;\n   _je+=texture2D(_cs,_iw+( 1.0*_cw))*0.088584304;\n   _je+=texture2D(_cs,_iw+(-2.0*_cw))*0.08065692;\n   _je+=texture2D(_cs,_iw+( 2.0*_cw))*0.08065692;\n   _je+=texture2D(_cs,_iw+(-3.0*_cw))*0.068989515;\n   _je+=texture2D(_cs,_iw+( 3.0*_cw))*0.068989515;\n   _je+=texture2D(_cs,_iw+(-4.0*_cw))*0.055434637;\n   _je+=texture2D(_cs,_iw+( 4.0*_cw))*0.055434637;\n   _je+=texture2D(_cs,_iw+(-5.0*_cw))*0.04184426;\n   _je+=texture2D(_cs,_iw+( 5.0*_cw))*0.04184426;\n   _je+=texture2D(_cs,_iw+(-6.0*_cw))*0.029672023;\n   _je+=texture2D(_cs,_iw+( 6.0*_cw))*0.029672023;\n   _je+=texture2D(_cs,_iw+(-7.0*_cw))*0.019765828;\n   _je+=texture2D(_cs,_iw+( 7.0*_cw))*0.019765828;\n   _je+=texture2D(_cs,_iw+(-8.0*_cw))*0.012369139;\n   _je+=texture2D(_cs,_iw+( 8.0*_cw))*0.012369139;\n	gl_FragColor=vec4(_je.rgb,1.0);\n}';
    }

    // 822 obf: g.fhz._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.uTextureStep);
        return var1;
    }
}
