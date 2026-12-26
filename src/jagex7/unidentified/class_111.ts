import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 789 obf: bootstrap.byh.a
// 789 obf: bootstrap.byh
export class class_111 {
    private constructor() {}

    // 789 obf: bootstrap.byh._mz
    static method_461(): string {
        return '';
    }

    // 789 obf: bootstrap.byh._nf
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _is;\n\nuniform sampler2D _cx;\nuniform float _dg;\nuniform vec4 _dh;\n\nvec3 _lw(vec3 _lx, float _lt, float _lu) {\n	return clamp((_lx - _lt) / (_lu - _lt),0.0,1.0);\n}\nvec3 _mb(vec3 _lx, float _ly, float _ma) {\n	return mix(vec3(_ly,_ly,_ly), vec3(_ma,_ma,_ma), _lx);\n}\nvec3 _mf(vec3 _lx, float _md, float _lt, float _lu, float _ly, float _ma) {\n	vec3 _mg = _lw(_lx, _lt, _lu);\n	vec3 _mi = clamp(pow(_mg, vec3(_md,_md,_md)),0.0,1.0);\n	return _mb(_mi, _ly, _ma);\n}\n\nvoid main(void) {\n	vec3 _lx=clamp(texture2D(_cx,_is).rgb,0.0,1.0);\n	_lx=_mf(_lx,_dg,_dh.x,_dh.y,_dh.z,_dh.w);\n	gl_FragColor=vec4(_lx,1.0);\n}';
    }

    // 789 obf: bootstrap.byh._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_387);
        var1.push(ShaderElement.field_393);
        var1.push(ShaderElement.field_394);
        return var1;
    }
}
