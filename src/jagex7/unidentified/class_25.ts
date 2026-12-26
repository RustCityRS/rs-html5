import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';

// 855 obf: bootstrap.bjp.c
// 855 obf: bootstrap.bjp
export class class_25 {
    // 855 obf: bootstrap.bjp.b
    static readonly #field_4513 = 2;

    // 855 obf: bootstrap.bjp.a
    static readonly #field_4514 = class_25.#field_4513 / 2 - 0.5;

    // 855 obf: bootstrap.bjp.d
    static readonly #field_4515 = 1 / (class_25.#field_4513 * class_25.#field_4513);

    private constructor() {}

    // 855 obf: bootstrap.bjp._bsx
    static method_368(arg0: EffectList): string {
        let var1 = '\nfloat _jg(sampler2D _jk, vec2 _ji) {\n';
        if (arg0.isEnabled(EffectType.field_643)) {
            var1 += '	return texture2D(_jk,_ji).r;\n';
        } else {
            var1 += '	return _bbb(texture2D(_jk,_ji));\n';
        }
        var1 += '}\n';
        return var1;
    }

    // 855 obf: bootstrap.bjp._nk
    static getSource(arg0: EffectList): string {
        let var1 = '\n';
        var1 +=
            'precision mediump float;\nfloat _jl(vec2 _jn){\n    return fract(sin(dot(_jn.xy,vec2(12.9898,78.233)))*43758.5453);\n}\n' +
            class_25.method_368(arg0) +
            'float _jp(sampler2D _jk, vec4 _jt, vec2 _js, float _jr) {\n	vec4 _ju = vec4(\n		_jt.x + (_js.x * _jr * _jt.w),\n		_jt.y + (_js.y * _jr * _jt.w),\n		_jt.z, _jt.w);\n';
        if (arg0.isEnabled(EffectType.field_643)) {
            var1 += '	return texture2DProj(_jk, _ju).r;\n';
        } else {
            var1 += '	return _bbb(texture2DProj(_jk, _ju));\n';
        }
        var1 +=
            '}\nfloat _jw(vec4 _ka, sampler2D _jk, float _jx, vec2 _jy) {\n	float _kb;\n	vec3 _jt=_ka.xyz/_ka.w;\n	_jt.z-=_jt.z*_jy.x;\n	if (_jt.x<0.0 || _jt.x>1.0 || _jt.y<0.0 || _jt.y>1.0 || _jt.z<0.0 || _jt.z>0.45) {\n		_kb=1.0;\n	}\n	else {\n		float _kd=0.0, _ki = 0.0;\n		_kd=_jg(_jk,_jt.xy);\n';
        var1 +=
            '		float _kf=30.0;\n		_ki = clamp(exp(-_kf * (_jt.z - _kd)), 0.0, 1.0);\n		_kb=max(_ki, 0.0);\n	}\n	return _kb;\n}\nfloat _kg(vec4 _ka, sampler2D _jk, float _jx, vec2 _jy) {\n	float _kb;\n	vec3 _jt=_ka.xyz/_ka.w;\n	_jt.z-=_jt.z*_jy.x;\n	if (_jt.x<0.0 || _jt.x>1.0 || _jt.y<0.0 || _jt.y>1.0 || _jt.z<0.0 || _jt.z>0.45) {\n		_kb=1.0;\n	}\n	else {\n		float _kd=0.0, _ki = 0.0;\n		_kd=_jg(_jk,_jt.xy);\n		_ki+=step(_kd,_jt.z)*_jx;\n		_kb=max(1.0-_ki, 0.0);\n	}\n	return _kb;\n}\nfloat _kh(vec4 _ka, sampler2D _jk, float _jx, vec2 _jy) {\n	float _kb;\n	vec3 _jt=_ka.xyz/_ka.w;\n	_jt.z-=_jt.z*_jy.x;\n	if (_jt.x<0.0 || _jt.x>1.0 || _jt.y<0.0 || _jt.y>1.0 || _jt.z<0.0 || _jt.z>0.45) {\n		_kb=1.0;\n	}\n	else {\n		float _ki=0.0, _kd=0.0;\n		vec2 _ji = vec2(_jt.xy);\n		_kd=_jg(_jk,_ji.xy);\n		_ki+=step(_kd,_jt.z);\n		_kd=_jg(_jk,_ji.xy+(vec2(-1.0, -1.0)*_jy.y));\n		_ki+=step(_kd,_jt.z);\n		_kd=_jg(_jk,_ji.xy+(vec2(0.0, -1.0)*_jy.y));\n		_ki+=step(_kd,_jt.z);\n		_kd=_jg(_jk,_ji.xy+(vec2(-1.0, 0.0)*_jy.y));\n		_ki+=step(_kd,_jt.z);\n		_kb = max(1.0-((_ki*_jx)*0.25), 0.0);\n	}\n	return _kb;\n}\nfloat _kk(vec4 _ka, sampler2D _jk, float _jx, vec2 _jy) {\n	float _kb;\n	vec3 _jt=_ka.xyz/_ka.w;\n	_jt.z-=_jt.z*_jy.x;\n	if (_jt.x<0.0 || _jt.x>1.0 || _jt.y<0.0 || _jt.y>1.0 || _jt.z<0.0 || _jt.z>0.45) _kb=1.0;\n	else {\n		float _ki=0.0, _kd=0.0;\n		vec2 _ji;\n';
        for (let var2 = -class_25.#field_4514; var2 <= class_25.#field_4514; var2 += 1) {
            for (let var3 = -class_25.#field_4514; var3 <= class_25.#field_4514; var3 += 1) {
                var1 +=
                    '		_ji=_jt.xy+_jy.y*( vec2(cos(_jl(_ka.xy))+(' +
                    var2 +
                    '),sin(_jl(_ka.yx))+(' +
                    var3 +
                    ')) );\n		_kd=_jg(_jk,_ji);\n		_ki+=step(_kd,_jt.z);\n';
            }
        }
        var1 +=
            '		_kb=max(1.0-((_ki*_jx)*' +
            class_25.#field_4515 +
            '),0.0);\n	}\n	return _kb;\n}\nfloat _km(vec4 _ka, sampler2D _jk, float _jx, vec4 _kq, float _ko) {\n';
        if (arg0.isEnabled(EffectType.field_646)) {
            var1 += '	float _ks=_kg(_ka,_jk,_jx,_kq.zw);\n';
        } else if (arg0.isEnabled(EffectType.field_648)) {
            var1 += '	float _ks=_kk(_ka,_jk,_jx,_kq.zw);\n';
        } else {
            var1 += '	float _ks=_kh(_ka,_jk,_jx,_kq.zw);\n';
        }

        var1 += '	float _kt=clamp((_ko-_kq.x)*_kq.y,0.0,1.0);\n	_ks=mix(_ks,1.0,_kt);\n	return _ks;\n}\n';
        return var1;
    }
}
