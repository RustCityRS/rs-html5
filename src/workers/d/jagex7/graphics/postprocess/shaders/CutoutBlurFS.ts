import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 831 obf: d.edn.a
// 831 obf: d.edn
export class CutoutBlurFS {
    private constructor() {}

    // 831 obf: d.edn._oi
    static method_5448(): string {
        return '';
    }

    // 831 obf: d.edn._om
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jc;\n\nuniform sampler2D _cw;\nuniform vec2 _et;\nuniform vec4 _er;\n\nvoid main(void) {\n	float _lc=_bav(gl_FragCoord.xy,_er.xy);\n	float _le=_lc-_er.z;\n	float _lg=clamp(((_er.w-abs(_le))/_er.w),0.0,1.0);\n	vec4 _jl=vec4(0.0,0.0,0.0,0.0);\n	if (_le>-_er.w && _le<_er.w) {\n		vec2 _lh=_lg*_et;\n   	_jl+=texture2D(_cw,_jc)*0.091396265;\n   	_jl+=texture2D(_cw,_jc+(-1.0*_lh))*0.088584304;\n   	_jl+=texture2D(_cw,_jc+( 1.0*_lh))*0.088584304;\n   	_jl+=texture2D(_cw,_jc+(-2.0*_lh))*0.08065692;\n   	_jl+=texture2D(_cw,_jc+( 2.0*_lh))*0.08065692;\n   	_jl+=texture2D(_cw,_jc+(-3.0*_lh))*0.068989515;\n   	_jl+=texture2D(_cw,_jc+( 3.0*_lh))*0.068989515;\n   	_jl+=texture2D(_cw,_jc+(-4.0*_lh))*0.055434637;\n   	_jl+=texture2D(_cw,_jc+( 4.0*_lh))*0.055434637;\n   	_jl+=texture2D(_cw,_jc+(-5.0*_lh))*0.04184426;\n   	_jl+=texture2D(_cw,_jc+( 5.0*_lh))*0.04184426;\n   	_jl+=texture2D(_cw,_jc+(-6.0*_lh))*0.029672023;\n   	_jl+=texture2D(_cw,_jc+( 6.0*_lh))*0.029672023;\n   	_jl+=texture2D(_cw,_jc+(-7.0*_lh))*0.019765828;\n   	_jl+=texture2D(_cw,_jc+( 7.0*_lh))*0.019765828;\n   	_jl+=texture2D(_cw,_jc+(-8.0*_lh))*0.012369139;\n   	_jl+=texture2D(_cw,_jc+( 8.0*_lh))*0.012369139;\n	}\n	gl_FragColor=(1.0-_lg)*texture2D(_cw,_jc)+_lg*_jl;\n}';
    }

    // 831 obf: d.edn._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.field_7331);
        var1.push(ShaderElement.field_7330);
        return var1;
    }
}
