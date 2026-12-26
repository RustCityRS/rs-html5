import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 854 obf: bootstrap.bdx.a
// 854 obf: bootstrap.bdx
export class class_10 {
    private constructor() {}

    // 854 obf: bootstrap.bdx._nk
    static method_241(): string {
        return '';
    }

    // 854 obf: bootstrap.bdx._no
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iu;\n\nuniform sampler2D _cs;\nuniform vec2 _ej;\nuniform vec4 _ei;\n\nvoid main(void) {\n	float _tr=_rx(gl_FragCoord.xy,_ei.xy);\n	float _tt=_tr-_ei.z;\n	float _tu=clamp(((_ei.w-abs(_tt))/_ei.w),0.0,1.0);\n	vec4 _oo=vec4(0.0,0.0,0.0,0.0);\n	if (_tt>-_ei.w && _tt<_ei.w) {\n		vec2 _tv=_tu*_ej;\n   	_oo+=texture2D(_cs,_iu)*0.091396265;\n   	_oo+=texture2D(_cs,_iu+(-1.0*_tv))*0.088584304;\n   	_oo+=texture2D(_cs,_iu+( 1.0*_tv))*0.088584304;\n   	_oo+=texture2D(_cs,_iu+(-2.0*_tv))*0.08065692;\n   	_oo+=texture2D(_cs,_iu+( 2.0*_tv))*0.08065692;\n   	_oo+=texture2D(_cs,_iu+(-3.0*_tv))*0.068989515;\n   	_oo+=texture2D(_cs,_iu+( 3.0*_tv))*0.068989515;\n   	_oo+=texture2D(_cs,_iu+(-4.0*_tv))*0.055434637;\n   	_oo+=texture2D(_cs,_iu+( 4.0*_tv))*0.055434637;\n   	_oo+=texture2D(_cs,_iu+(-5.0*_tv))*0.04184426;\n   	_oo+=texture2D(_cs,_iu+( 5.0*_tv))*0.04184426;\n   	_oo+=texture2D(_cs,_iu+(-6.0*_tv))*0.029672023;\n   	_oo+=texture2D(_cs,_iu+( 6.0*_tv))*0.029672023;\n   	_oo+=texture2D(_cs,_iu+(-7.0*_tv))*0.019765828;\n   	_oo+=texture2D(_cs,_iu+( 7.0*_tv))*0.019765828;\n   	_oo+=texture2D(_cs,_iu+(-8.0*_tv))*0.012369139;\n   	_oo+=texture2D(_cs,_iu+( 8.0*_tv))*0.012369139;\n	}\n	gl_FragColor=(1.0-_tu)*texture2D(_cs,_iu)+_tu*_oo;\n}';
    }

    // 854 obf: bootstrap.bdx._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_148);
        var1.push(ShaderElement.field_176);
        var1.push(ShaderElement.field_175);
        return var1;
    }
}
