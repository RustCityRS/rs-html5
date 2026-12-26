import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 783 obf: bootstrap.yb.a
// 783 obf: bootstrap.yb
export class class_167 {
    private constructor() {}

    // 783 obf: bootstrap.yb._mw
    static method_201(): string {
        return '';
    }

    // 783 obf: bootstrap.yb._mz
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iv;\n\nuniform sampler2D _cw;\nuniform float _dh;\nuniform vec4 _dj;\n\nvec3 _mc(vec3 _me, float _ly, float _ma) {\n	return clamp((_me - _ly) / (_ma - _ly),0.0,1.0);\n}\nvec3 _mh(vec3 _me, float _mf, float _mg) {\n	return mix(vec3(_mf,_mf,_mf), vec3(_mg,_mg,_mg), _me);\n}\nvec3 _mk(vec3 _me, float _mi, float _ly, float _ma, float _mf, float _mg) {\n	vec3 _ml = _mc(_me, _ly, _ma);\n	vec3 _mm = clamp(pow(_ml, vec3(_mi,_mi,_mi)),0.0,1.0);\n	return _mh(_mm, _mf, _mg);\n}\n\nvoid main(void) {\n	vec3 _me=clamp(texture2D(_cw,_iv).rgb,0.0,1.0);\n	_me=_mk(_me,_dh,_dj.x,_dj.y,_dj.z,_dj.w);\n	gl_FragColor=vec4(_me,1.0);\n}';
    }

    // 783 obf: bootstrap.yb._nf
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_276);
        var1.push(ShaderElement.field_282);
        var1.push(ShaderElement.field_283);
        return var1;
    }
}
