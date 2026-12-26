import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 855 obf: bootstrap.qv.a
// 855 obf: bootstrap.qv
export class class_104 {
    private constructor() {}

    // 855 obf: bootstrap.qv._ni
    static method_357(): string {
        return '';
    }

    // 855 obf: bootstrap.qv._nk
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _ix;\n\nuniform sampler2D _cx;\nuniform vec2 _er;\nuniform vec4 _eq;\n\nvoid main(void) {\n	float _tl=_rq(gl_FragCoord.xy,_eq.xy);\n	float _tm=_tl-_eq.z;\n	float _tn=clamp(((_eq.w-abs(_tm))/_eq.w),0.0,1.0);\n	vec4 _oq=vec4(0.0,0.0,0.0,0.0);\n	if (_tm>-_eq.w && _tm<_eq.w) {\n		vec2 _tp=_tn*_er;\n   	_oq+=texture2D(_cx,_ix)*0.091396265;\n   	_oq+=texture2D(_cx,_ix+(-1.0*_tp))*0.088584304;\n   	_oq+=texture2D(_cx,_ix+( 1.0*_tp))*0.088584304;\n   	_oq+=texture2D(_cx,_ix+(-2.0*_tp))*0.08065692;\n   	_oq+=texture2D(_cx,_ix+( 2.0*_tp))*0.08065692;\n   	_oq+=texture2D(_cx,_ix+(-3.0*_tp))*0.068989515;\n   	_oq+=texture2D(_cx,_ix+( 3.0*_tp))*0.068989515;\n   	_oq+=texture2D(_cx,_ix+(-4.0*_tp))*0.055434637;\n   	_oq+=texture2D(_cx,_ix+( 4.0*_tp))*0.055434637;\n   	_oq+=texture2D(_cx,_ix+(-5.0*_tp))*0.04184426;\n   	_oq+=texture2D(_cx,_ix+( 5.0*_tp))*0.04184426;\n   	_oq+=texture2D(_cx,_ix+(-6.0*_tp))*0.029672023;\n   	_oq+=texture2D(_cx,_ix+( 6.0*_tp))*0.029672023;\n   	_oq+=texture2D(_cx,_ix+(-7.0*_tp))*0.019765828;\n   	_oq+=texture2D(_cx,_ix+( 7.0*_tp))*0.019765828;\n   	_oq+=texture2D(_cx,_ix+(-8.0*_tp))*0.012369139;\n   	_oq+=texture2D(_cx,_ix+( 8.0*_tp))*0.012369139;\n	}\n	gl_FragColor=(1.0-_tn)*texture2D(_cx,_ix)+_tn*_oq;\n}';
    }

    // 855 obf: bootstrap.qv._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_218);
        var1.push(ShaderElement.field_246);
        var1.push(ShaderElement.field_245);
        return var1;
    }
}
