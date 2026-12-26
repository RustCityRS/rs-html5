import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 831 obf: bootstrap.beb.a
// 831 obf: bootstrap.beb
export class class_16 {
    private constructor() {}

    // 831 obf: bootstrap.beb._nj
    static method_347(): string {
        return '';
    }

    // 831 obf: bootstrap.beb._nv
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jd;\n\nuniform sampler2D _cv;\nuniform sampler2D _cw;\nuniform vec2 _gy;\nuniform vec2 _ha;\nuniform float _hc;\nuniform float _hd;\n\nvoid main(void) {\n	vec2 _re=_gy/_ha;\n	_re=vec2(_jd.x*_re.x, _jd.y*_re.y+1.0-_re.y);\n	vec2 _rf=vec2(1.0,1.0)/_ha;\n	vec2 _rg=_rf*0.5;\n	vec4 _rh=vec4(0,0,0,0);\n	_rh+=texture2D(_cv,_re-_rg*_hc)*8.0;\n	_rh+=texture2D(_cv,_re-_rg*_hc+_rf*vec2(-1.0,0.0))*(-1.0);\n	_rh+=texture2D(_cv,_re-_rg*_hc+_rf*vec2(1.0,0.0))*(-1.0);\n	_rh+=texture2D(_cv,_re-_rg*_hc+_rf*vec2(0.0,-1.0))*(-1.0);\n	_rh+=texture2D(_cv,_re-_rg*_hc+_rf*vec2(0.0,1.0))*(-1.0);\n	_rh/=4.0;\n	vec4 _rj=vec4(0,0,0,0);\n	_rj+=texture2D(_cw,_re+_rg*_hc)*8.0;\n	_rj+=texture2D(_cw,_re+_rg*_hc+_rf*vec2(-1.0,0.0))*(-1.0);\n	_rj+=texture2D(_cw,_re+_rg*_hc+_rf*vec2(1.0,0.0))*(-1.0);\n	_rj+=texture2D(_cw,_re+_rg*_hc+_rf*vec2(0.0,-1.0))*(-1.0);\n	_rj+=texture2D(_cw,_re+_rg*_hc+_rf*vec2(0.0,1.0))*(-1.0);\n	_rj/=4.0;\n	gl_FragColor=vec4(mix(_rh.rgb, _rj.rgb, _hd),1.0);\n}';
    }

    // 831 obf: bootstrap.beb._oa
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_755);
        var1.push(ShaderElement.field_756);
        var1.push(ShaderElement.field_821);
        var1.push(ShaderElement.field_822);
        var1.push(ShaderElement.field_823);
        var1.push(ShaderElement.field_824);
        return var1;
    }
}
