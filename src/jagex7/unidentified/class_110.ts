import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 789 obf: bootstrap.byc.a
// 789 obf: bootstrap.byc
export class class_110 {
    private constructor() {}

    // 789 obf: bootstrap.byc._mz
    static method_461(): string {
        return '';
    }

    // 789 obf: bootstrap.byc._nf
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _is;\n\nuniform sampler2D _cx;\nuniform sampler2D _cy;\nuniform vec2 _gq;\nuniform vec2 _gs;\nuniform float _gt;\nuniform float _gv;\n\nvoid main(void) {\n	vec2 _ra=_gq/_gs;\n	_ra=vec2(_is.x*_ra.x, _is.y*_ra.y+1.0-_ra.y);\n	vec2 _rb=vec2(1.0,1.0)/_gs;\n	vec2 _rc=_rb*0.5;\n	vec4 _re=vec4(0,0,0,0);\n	_re+=texture2D(_cx,_ra-_rc*_gt)*8.0;\n	_re+=texture2D(_cx,_ra-_rc*_gt+_rb*vec2(-1.0,0.0))*(-1.0);\n	_re+=texture2D(_cx,_ra-_rc*_gt+_rb*vec2(1.0,0.0))*(-1.0);\n	_re+=texture2D(_cx,_ra-_rc*_gt+_rb*vec2(0.0,-1.0))*(-1.0);\n	_re+=texture2D(_cx,_ra-_rc*_gt+_rb*vec2(0.0,1.0))*(-1.0);\n	_re/=4.0;\n	vec4 _rf=vec4(0,0,0,0);\n	_rf+=texture2D(_cy,_ra+_rc*_gt)*8.0;\n	_rf+=texture2D(_cy,_ra+_rc*_gt+_rb*vec2(-1.0,0.0))*(-1.0);\n	_rf+=texture2D(_cy,_ra+_rc*_gt+_rb*vec2(1.0,0.0))*(-1.0);\n	_rf+=texture2D(_cy,_ra+_rc*_gt+_rb*vec2(0.0,-1.0))*(-1.0);\n	_rf+=texture2D(_cy,_ra+_rc*_gt+_rb*vec2(0.0,1.0))*(-1.0);\n	_rf/=4.0;\n	gl_FragColor=vec4(mix(_re.rgb, _rf.rgb, _gv),1.0);\n}';
    }

    // 789 obf: bootstrap.byc._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_387);
        var1.push(ShaderElement.field_388);
        var1.push(ShaderElement.field_453);
        var1.push(ShaderElement.field_454);
        var1.push(ShaderElement.field_455);
        var1.push(ShaderElement.field_456);
        return var1;
    }
}
