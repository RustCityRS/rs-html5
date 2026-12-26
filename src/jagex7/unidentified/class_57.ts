import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 831 obf: bootstrap.bte.a
// 831 obf: bootstrap.bte
export class class_57 {
    private constructor() {}

    // 831 obf: bootstrap.bte._nj
    static method_347(): string {
        return '';
    }

    // 831 obf: bootstrap.bte._nv
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jd;\n\nuniform sampler2D _cv;\nuniform float _de;\nuniform vec4 _dg;\n\nvec3 _mh(vec3 _mj, float _me, float _mf) {\n	return clamp((_mj - _me) / (_mf - _me),0.0,1.0);\n}\nvec3 _mp(vec3 _mj, float _ml, float _mn) {\n	return mix(vec3(_ml,_ml,_ml), vec3(_mn,_mn,_mn), _mj);\n}\nvec3 _ms(vec3 _mj, float _mq, float _me, float _mf, float _ml, float _mn) {\n	vec3 _mt = _mh(_mj, _me, _mf);\n	vec3 _mu = clamp(pow(_mt, vec3(_mq,_mq,_mq)),0.0,1.0);\n	return _mp(_mu, _ml, _mn);\n}\n\nvoid main(void) {\n	vec3 _mj=clamp(texture2D(_cv,_jd).rgb,0.0,1.0);\n	_mj=_ms(_mj,_de,_dg.x,_dg.y,_dg.z,_dg.w);\n	gl_FragColor=vec4(_mj,1.0);\n}';
    }

    // 831 obf: bootstrap.bte._oa
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_755);
        var1.push(ShaderElement.field_761);
        var1.push(ShaderElement.field_762);
        return var1;
    }
}
