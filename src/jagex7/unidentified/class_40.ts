import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 855 obf: bootstrap.brs.a
// 855 obf: bootstrap.brs
export class class_40 {
    private constructor() {}

    // 855 obf: bootstrap.brs._ni
    static method_357(): string {
        return '';
    }

    // 855 obf: bootstrap.brs._nk
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _ix;\n\nuniform sampler2D _cx;\nuniform float _df;\nuniform vec4 _dh;\n\nvec3 _lz(vec3 _ma, float _lw, float _lx) {\n	return clamp((_ma - _lw) / (_lx - _lw),0.0,1.0);\n}\nvec3 _me(vec3 _ma, float _mb, float _md) {\n	return mix(vec3(_mb,_mb,_mb), vec3(_md,_md,_md), _ma);\n}\nvec3 _mh(vec3 _ma, float _mf, float _lw, float _lx, float _mb, float _md) {\n	vec3 _mi = _lz(_ma, _lw, _lx);\n	vec3 _mk = clamp(pow(_mi, vec3(_mf,_mf,_mf)),0.0,1.0);\n	return _me(_mk, _mb, _md);\n}\n\nvoid main(void) {\n	vec3 _ma=clamp(texture2D(_cx,_ix).rgb,0.0,1.0);\n	_ma=_mh(_ma,_df,_dh.x,_dh.y,_dh.z,_dh.w);\n	gl_FragColor=vec4(_ma,1.0);\n}';
    }

    // 855 obf: bootstrap.brs._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_218);
        var1.push(ShaderElement.field_224);
        var1.push(ShaderElement.field_225);
        return var1;
    }
}
