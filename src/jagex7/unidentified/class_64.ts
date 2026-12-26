import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 822 obf: bootstrap.btx.a
// 822 obf: bootstrap.btx
export class class_64 {
    private constructor() {}

    // 822 obf: bootstrap.btx._nc
    static method_214(): string {
        return '';
    }

    // 822 obf: bootstrap.btx._ng
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _il;\n\nuniform sampler2D _cr;\nuniform vec2 _ef;\nuniform vec4 _ed;\n\nvoid main(void) {\n	float _sy=_rn(gl_FragCoord.xy,_ed.xy);\n	float _sz=_sy-_ed.z;\n	float _ta=clamp(((_ed.w-abs(_sz))/_ed.w),0.0,1.0);\n	vec4 _oi=vec4(0.0,0.0,0.0,0.0);\n	if (_sz>-_ed.w && _sz<_ed.w) {\n		vec2 _tc=_ta*_ef;\n   	_oi+=texture2D(_cr,_il)*0.091396265;\n   	_oi+=texture2D(_cr,_il+(-1.0*_tc))*0.088584304;\n   	_oi+=texture2D(_cr,_il+( 1.0*_tc))*0.088584304;\n   	_oi+=texture2D(_cr,_il+(-2.0*_tc))*0.08065692;\n   	_oi+=texture2D(_cr,_il+( 2.0*_tc))*0.08065692;\n   	_oi+=texture2D(_cr,_il+(-3.0*_tc))*0.068989515;\n   	_oi+=texture2D(_cr,_il+( 3.0*_tc))*0.068989515;\n   	_oi+=texture2D(_cr,_il+(-4.0*_tc))*0.055434637;\n   	_oi+=texture2D(_cr,_il+( 4.0*_tc))*0.055434637;\n   	_oi+=texture2D(_cr,_il+(-5.0*_tc))*0.04184426;\n   	_oi+=texture2D(_cr,_il+( 5.0*_tc))*0.04184426;\n   	_oi+=texture2D(_cr,_il+(-6.0*_tc))*0.029672023;\n   	_oi+=texture2D(_cr,_il+( 6.0*_tc))*0.029672023;\n   	_oi+=texture2D(_cr,_il+(-7.0*_tc))*0.019765828;\n   	_oi+=texture2D(_cr,_il+( 7.0*_tc))*0.019765828;\n   	_oi+=texture2D(_cr,_il+(-8.0*_tc))*0.012369139;\n   	_oi+=texture2D(_cr,_il+( 8.0*_tc))*0.012369139;\n	}\n	gl_FragColor=(1.0-_ta)*texture2D(_cr,_il)+_ta*_oi;\n}';
    }

    // 822 obf: bootstrap.btx._ni
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_290);
        var1.push(ShaderElement.field_318);
        var1.push(ShaderElement.field_317);
        return var1;
    }
}
