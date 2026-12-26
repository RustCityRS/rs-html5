import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 783 obf: bootstrap.bxb.a
// 783 obf: bootstrap.bxb
export class class_82 {
    private constructor() {}

    // 783 obf: bootstrap.bxb._mw
    static method_201(): string {
        return '';
    }

    // 783 obf: bootstrap.bxb._mz
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iv;\n\nuniform sampler2D _cw;\nuniform vec2 _en;\nuniform vec4 _em;\n\nvoid main(void) {\n	float _ti=_ru(gl_FragCoord.xy,_em.xy);\n	float _tk=_ti-_em.z;\n	float _tl=clamp(((_em.w-abs(_tk))/_em.w),0.0,1.0);\n	vec4 _or=vec4(0.0,0.0,0.0,0.0);\n	if (_tk>-_em.w && _tk<_em.w) {\n		vec2 _tm=_tl*_en;\n   	_or+=texture2D(_cw,_iv)*0.091396265;\n   	_or+=texture2D(_cw,_iv+(-1.0*_tm))*0.088584304;\n   	_or+=texture2D(_cw,_iv+( 1.0*_tm))*0.088584304;\n   	_or+=texture2D(_cw,_iv+(-2.0*_tm))*0.08065692;\n   	_or+=texture2D(_cw,_iv+( 2.0*_tm))*0.08065692;\n   	_or+=texture2D(_cw,_iv+(-3.0*_tm))*0.068989515;\n   	_or+=texture2D(_cw,_iv+( 3.0*_tm))*0.068989515;\n   	_or+=texture2D(_cw,_iv+(-4.0*_tm))*0.055434637;\n   	_or+=texture2D(_cw,_iv+( 4.0*_tm))*0.055434637;\n   	_or+=texture2D(_cw,_iv+(-5.0*_tm))*0.04184426;\n   	_or+=texture2D(_cw,_iv+( 5.0*_tm))*0.04184426;\n   	_or+=texture2D(_cw,_iv+(-6.0*_tm))*0.029672023;\n   	_or+=texture2D(_cw,_iv+( 6.0*_tm))*0.029672023;\n   	_or+=texture2D(_cw,_iv+(-7.0*_tm))*0.019765828;\n   	_or+=texture2D(_cw,_iv+( 7.0*_tm))*0.019765828;\n   	_or+=texture2D(_cw,_iv+(-8.0*_tm))*0.012369139;\n   	_or+=texture2D(_cw,_iv+( 8.0*_tm))*0.012369139;\n	}\n	gl_FragColor=(1.0-_tl)*texture2D(_cw,_iv)+_tl*_or;\n}';
    }

    // 783 obf: bootstrap.bxb._nf
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_276);
        var1.push(ShaderElement.field_304);
        var1.push(ShaderElement.field_303);
        return var1;
    }
}
