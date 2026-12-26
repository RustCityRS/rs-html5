import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 789 obf: bootstrap.bcc.a
// 789 obf: bootstrap.bcc
export class class_10 {
    private constructor() {}

    // 789 obf: bootstrap.bcc._mz
    static method_461(): string {
        return '';
    }

    // 789 obf: bootstrap.bcc._nf
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _is;\n\nuniform sampler2D _cx;\nuniform vec2 _ep;\nuniform vec4 _eo;\n\nvoid main(void) {\n	float _tl=_rw(gl_FragCoord.xy,_eo.xy);\n	float _tm=_tl-_eo.z;\n	float _to=clamp(((_eo.w-abs(_tm))/_eo.w),0.0,1.0);\n	vec4 _or=vec4(0.0,0.0,0.0,0.0);\n	if (_tm>-_eo.w && _tm<_eo.w) {\n		vec2 _tq=_to*_ep;\n   	_or+=texture2D(_cx,_is)*0.091396265;\n   	_or+=texture2D(_cx,_is+(-1.0*_tq))*0.088584304;\n   	_or+=texture2D(_cx,_is+( 1.0*_tq))*0.088584304;\n   	_or+=texture2D(_cx,_is+(-2.0*_tq))*0.08065692;\n   	_or+=texture2D(_cx,_is+( 2.0*_tq))*0.08065692;\n   	_or+=texture2D(_cx,_is+(-3.0*_tq))*0.068989515;\n   	_or+=texture2D(_cx,_is+( 3.0*_tq))*0.068989515;\n   	_or+=texture2D(_cx,_is+(-4.0*_tq))*0.055434637;\n   	_or+=texture2D(_cx,_is+( 4.0*_tq))*0.055434637;\n   	_or+=texture2D(_cx,_is+(-5.0*_tq))*0.04184426;\n   	_or+=texture2D(_cx,_is+( 5.0*_tq))*0.04184426;\n   	_or+=texture2D(_cx,_is+(-6.0*_tq))*0.029672023;\n   	_or+=texture2D(_cx,_is+( 6.0*_tq))*0.029672023;\n   	_or+=texture2D(_cx,_is+(-7.0*_tq))*0.019765828;\n   	_or+=texture2D(_cx,_is+( 7.0*_tq))*0.019765828;\n   	_or+=texture2D(_cx,_is+(-8.0*_tq))*0.012369139;\n   	_or+=texture2D(_cx,_is+( 8.0*_tq))*0.012369139;\n	}\n	gl_FragColor=(1.0-_to)*texture2D(_cx,_is)+_to*_or;\n}';
    }

    // 789 obf: bootstrap.bcc._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_387);
        var1.push(ShaderElement.field_415);
        var1.push(ShaderElement.field_414);
        return var1;
    }
}
