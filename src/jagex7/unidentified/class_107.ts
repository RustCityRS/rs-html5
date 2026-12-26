import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 831 obf: bootstrap.ns.a
// 831 obf: bootstrap.ns
export class class_107 {
    private constructor() {}

    // 831 obf: bootstrap.ns._nj
    static method_347(): string {
        return '';
    }

    // 831 obf: bootstrap.ns._nv
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jd;\n\nuniform sampler2D _cv;\nuniform vec2 _ep;\nuniform vec4 _en;\n\nvoid main(void) {\n	float _tt=_ry(gl_FragCoord.xy,_en.xy);\n	float _tu=_tt-_en.z;\n	float _tv=clamp(((_en.w-abs(_tu))/_en.w),0.0,1.0);\n	vec4 _oz=vec4(0.0,0.0,0.0,0.0);\n	if (_tu>-_en.w && _tu<_en.w) {\n		vec2 _tw=_tv*_ep;\n   	_oz+=texture2D(_cv,_jd)*0.091396265;\n   	_oz+=texture2D(_cv,_jd+(-1.0*_tw))*0.088584304;\n   	_oz+=texture2D(_cv,_jd+( 1.0*_tw))*0.088584304;\n   	_oz+=texture2D(_cv,_jd+(-2.0*_tw))*0.08065692;\n   	_oz+=texture2D(_cv,_jd+( 2.0*_tw))*0.08065692;\n   	_oz+=texture2D(_cv,_jd+(-3.0*_tw))*0.068989515;\n   	_oz+=texture2D(_cv,_jd+( 3.0*_tw))*0.068989515;\n   	_oz+=texture2D(_cv,_jd+(-4.0*_tw))*0.055434637;\n   	_oz+=texture2D(_cv,_jd+( 4.0*_tw))*0.055434637;\n   	_oz+=texture2D(_cv,_jd+(-5.0*_tw))*0.04184426;\n   	_oz+=texture2D(_cv,_jd+( 5.0*_tw))*0.04184426;\n   	_oz+=texture2D(_cv,_jd+(-6.0*_tw))*0.029672023;\n   	_oz+=texture2D(_cv,_jd+( 6.0*_tw))*0.029672023;\n   	_oz+=texture2D(_cv,_jd+(-7.0*_tw))*0.019765828;\n   	_oz+=texture2D(_cv,_jd+( 7.0*_tw))*0.019765828;\n   	_oz+=texture2D(_cv,_jd+(-8.0*_tw))*0.012369139;\n   	_oz+=texture2D(_cv,_jd+( 8.0*_tw))*0.012369139;\n	}\n	gl_FragColor=(1.0-_tv)*texture2D(_cv,_jd)+_tv*_oz;\n}';
    }

    // 831 obf: bootstrap.ns._oa
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_755);
        var1.push(ShaderElement.field_783);
        var1.push(ShaderElement.field_782);
        return var1;
    }
}
