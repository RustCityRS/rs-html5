import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 858 obf: bootstrap.vl.a
// 858 obf: bootstrap.vl
export class CutoutBlurFS {
    private constructor() {}

    // 858 obf: bootstrap.vl._mz
    static method_86(): string {
        return '';
    }

    // 858 obf: bootstrap.vl._nc
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jf;\n\nuniform sampler2D _dc;\nuniform vec2 _ew;\nuniform vec4 _eu;\n\nvoid main(void) {\n	float _tn=_rt(gl_FragCoord.xy,_eu.xy);\n	float _to=_tn-_eu.z;\n	float _tp=clamp(((_eu.w-abs(_to))/_eu.w),0.0,1.0);\n	vec4 _ou=vec4(0.0,0.0,0.0,0.0);\n	if (_to>-_eu.w && _to<_eu.w) {\n		vec2 _tq=_tp*_ew;\n   	_ou+=texture2D(_dc,_jf)*0.091396265;\n   	_ou+=texture2D(_dc,_jf+(-1.0*_tq))*0.088584304;\n   	_ou+=texture2D(_dc,_jf+( 1.0*_tq))*0.088584304;\n   	_ou+=texture2D(_dc,_jf+(-2.0*_tq))*0.08065692;\n   	_ou+=texture2D(_dc,_jf+( 2.0*_tq))*0.08065692;\n   	_ou+=texture2D(_dc,_jf+(-3.0*_tq))*0.068989515;\n   	_ou+=texture2D(_dc,_jf+( 3.0*_tq))*0.068989515;\n   	_ou+=texture2D(_dc,_jf+(-4.0*_tq))*0.055434637;\n   	_ou+=texture2D(_dc,_jf+( 4.0*_tq))*0.055434637;\n   	_ou+=texture2D(_dc,_jf+(-5.0*_tq))*0.04184426;\n   	_ou+=texture2D(_dc,_jf+( 5.0*_tq))*0.04184426;\n   	_ou+=texture2D(_dc,_jf+(-6.0*_tq))*0.029672023;\n   	_ou+=texture2D(_dc,_jf+( 6.0*_tq))*0.029672023;\n   	_ou+=texture2D(_dc,_jf+(-7.0*_tq))*0.019765828;\n   	_ou+=texture2D(_dc,_jf+( 7.0*_tq))*0.019765828;\n   	_ou+=texture2D(_dc,_jf+(-8.0*_tq))*0.012369139;\n   	_ou+=texture2D(_dc,_jf+( 8.0*_tq))*0.012369139;\n	}\n	gl_FragColor=(1.0-_tp)*texture2D(_dc,_jf)+_tp*_ou;\n}';
    }

    // 858 obf: bootstrap.vl._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.field_149);
        var1.push(ShaderElement.field_148);
        return var1;
    }
}
