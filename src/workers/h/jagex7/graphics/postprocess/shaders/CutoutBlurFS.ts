import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 855 obf: h.eqz.a
// 855 obf: h.eqz
export class CutoutBlurFS {
    private constructor() {}

    // 855 obf: h.eqz._oi
    static method_6453(): string {
        return '';
    }

    // 855 obf: h.eqz._om
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iw;\n\nuniform sampler2D _cs;\nuniform vec2 _ej;\nuniform vec4 _ei;\n\nvoid main(void) {\n	float _ku=_baf(gl_FragCoord.xy,_ei.xy);\n	float _kw=_ku-_ei.z;\n	float _kx=clamp(((_ei.w-abs(_kw))/_ei.w),0.0,1.0);\n	vec4 _je=vec4(0.0,0.0,0.0,0.0);\n	if (_kw>-_ei.w && _kw<_ei.w) {\n		vec2 _ky=_kx*_ej;\n   	_je+=texture2D(_cs,_iw)*0.091396265;\n   	_je+=texture2D(_cs,_iw+(-1.0*_ky))*0.088584304;\n   	_je+=texture2D(_cs,_iw+( 1.0*_ky))*0.088584304;\n   	_je+=texture2D(_cs,_iw+(-2.0*_ky))*0.08065692;\n   	_je+=texture2D(_cs,_iw+( 2.0*_ky))*0.08065692;\n   	_je+=texture2D(_cs,_iw+(-3.0*_ky))*0.068989515;\n   	_je+=texture2D(_cs,_iw+( 3.0*_ky))*0.068989515;\n   	_je+=texture2D(_cs,_iw+(-4.0*_ky))*0.055434637;\n   	_je+=texture2D(_cs,_iw+( 4.0*_ky))*0.055434637;\n   	_je+=texture2D(_cs,_iw+(-5.0*_ky))*0.04184426;\n   	_je+=texture2D(_cs,_iw+( 5.0*_ky))*0.04184426;\n   	_je+=texture2D(_cs,_iw+(-6.0*_ky))*0.029672023;\n   	_je+=texture2D(_cs,_iw+( 6.0*_ky))*0.029672023;\n   	_je+=texture2D(_cs,_iw+(-7.0*_ky))*0.019765828;\n   	_je+=texture2D(_cs,_iw+( 7.0*_ky))*0.019765828;\n   	_je+=texture2D(_cs,_iw+(-8.0*_ky))*0.012369139;\n   	_je+=texture2D(_cs,_iw+( 8.0*_ky))*0.012369139;\n	}\n	gl_FragColor=(1.0-_kx)*texture2D(_cs,_iw)+_kx*_je;\n}';
    }

    // 855 obf: h.eqz._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.field_8588);
        var1.push(ShaderElement.field_8587);
        return var1;
    }
}
