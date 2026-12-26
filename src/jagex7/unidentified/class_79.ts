import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';

// 831 obf: bootstrap.cbn.c
// 831 obf: bootstrap.cbn
export class class_79 {
    // 831 obf: bootstrap.cbn.b
    static readonly #field_4521 = 2;

    // 831 obf: bootstrap.cbn.a
    static readonly #field_4522 = class_79.#field_4521 / 2 - 0.5;

    // 831 obf: bootstrap.cbn.d
    static readonly #field_4523 = 1 / (class_79.#field_4521 * class_79.#field_4521);

    private constructor() {}

    // 831 obf: bootstrap.cbn._btu
    static method_149(arg0: EffectList): string {
        let var1 = '\nfloat _jn(sampler2D _jr, vec2 _jp) {\n';
        if (arg0.isEnabled(EffectType.field_682)) {
            var1 += '	return texture2D(_jr,_jp).r;\n';
        } else {
            var1 += '	return _bbm(texture2D(_jr,_jp));\n';
        }
        var1 += '}\n';
        return var1;
    }

    // 831 obf: bootstrap.cbn._nv
    static getSource(arg0: EffectList): string {
        let var1 = '\n';
        var1 +=
            'precision mediump float;\nfloat _js(vec2 _jt){\n    return fract(sin(dot(_jt.xy,vec2(12.9898,78.233)))*43758.5453);\n}\n' +
            class_79.method_149(arg0) +
            'float _jv(sampler2D _jr, vec4 _jz, vec2 _jy, float _jw) {\n	vec4 _ka = vec4(\n		_jz.x + (_jy.x * _jw * _jz.w),\n		_jz.y + (_jy.y * _jw * _jz.w),\n		_jz.z, _jz.w);\n';
        if (arg0.isEnabled(EffectType.field_682)) {
            var1 += '	return texture2DProj(_jr, _ka).r;\n';
        } else {
            var1 += '	return _bbm(texture2DProj(_jr, _ka));\n';
        }
        var1 +=
            '}\nfloat _kb(vec4 _kf, sampler2D _jr, float _kc, vec2 _ke) {\n	float _kg;\n	vec3 _jz=_kf.xyz/_kf.w;\n	_jz.z-=_jz.z*_ke.x;\n	if (_jz.x<0.0 || _jz.x>1.0 || _jz.y<0.0 || _jz.y>1.0 || _jz.z<0.0 || _jz.z>0.45) {\n		_kg=1.0;\n	}\n	else {\n		float _ki=0.0, _ko = 0.0;\n		_ki=_jn(_jr,_jz.xy);\n';
        var1 +=
            '		float _kk=30.0;\n		_ko = clamp(exp(-_kk * (_jz.z - _ki)), 0.0, 1.0);\n		_kg=max(_ko, 0.0);\n	}\n	return _kg;\n}\nfloat _kl(vec4 _kf, sampler2D _jr, float _kc, vec2 _ke) {\n	float _kg;\n	vec3 _jz=_kf.xyz/_kf.w;\n	_jz.z-=_jz.z*_ke.x;\n	if (_jz.x<0.0 || _jz.x>1.0 || _jz.y<0.0 || _jz.y>1.0 || _jz.z<0.0 || _jz.z>0.45) {\n		_kg=1.0;\n	}\n	else {\n		float _ki=0.0, _ko = 0.0;\n		_ki=_jn(_jr,_jz.xy);\n		_ko+=step(_ki,_jz.z)*_kc;\n		_kg=max(1.0-_ko, 0.0);\n	}\n	return _kg;\n}\nfloat _kn(vec4 _kf, sampler2D _jr, float _kc, vec2 _ke) {\n	float _kg;\n	vec3 _jz=_kf.xyz/_kf.w;\n	_jz.z-=_jz.z*_ke.x;\n	if (_jz.x<0.0 || _jz.x>1.0 || _jz.y<0.0 || _jz.y>1.0 || _jz.z<0.0 || _jz.z>0.45) {\n		_kg=1.0;\n	}\n	else {\n		float _ko=0.0, _ki=0.0;\n		vec2 _jp = vec2(_jz.xy);\n		_ki=_jn(_jr,_jp.xy);\n		_ko+=step(_ki,_jz.z);\n		_ki=_jn(_jr,_jp.xy+(vec2(-1.0, -1.0)*_ke.y));\n		_ko+=step(_ki,_jz.z);\n		_ki=_jn(_jr,_jp.xy+(vec2(0.0, -1.0)*_ke.y));\n		_ko+=step(_ki,_jz.z);\n		_ki=_jn(_jr,_jp.xy+(vec2(-1.0, 0.0)*_ke.y));\n		_ko+=step(_ki,_jz.z);\n		_kg = max(1.0-((_ko*_kc)*0.25), 0.0);\n	}\n	return _kg;\n}\nfloat _kp(vec4 _kf, sampler2D _jr, float _kc, vec2 _ke) {\n	float _kg;\n	vec3 _jz=_kf.xyz/_kf.w;\n	_jz.z-=_jz.z*_ke.x;\n	if (_jz.x<0.0 || _jz.x>1.0 || _jz.y<0.0 || _jz.y>1.0 || _jz.z<0.0 || _jz.z>0.45) _kg=1.0;\n	else {\n		float _ko=0.0, _ki=0.0;\n		vec2 _jp;\n';
        for (let var2 = -class_79.#field_4522; var2 <= class_79.#field_4522; var2 += 1) {
            for (let var3 = -class_79.#field_4522; var3 <= class_79.#field_4522; var3 += 1) {
                var1 +=
                    '		_jp=_jz.xy+_ke.y*( vec2(cos(_js(_kf.xy))+(' +
                    var2 +
                    '),sin(_js(_kf.yx))+(' +
                    var3 +
                    ')) );\n		_ki=_jn(_jr,_jp);\n		_ko+=step(_ki,_jz.z);\n';
            }
        }
        var1 +=
            '		_kg=max(1.0-((_ko*_kc)*' +
            class_79.#field_4523 +
            '),0.0);\n	}\n	return _kg;\n}\nfloat _kr(vec4 _kf, sampler2D _jr, float _kc, vec4 _ku, float _ks) {\n';
        if (arg0.isEnabled(EffectType.field_685)) {
            var1 += '	float _kw=_kl(_kf,_jr,_kc,_ku.zw);\n';
        } else if (arg0.isEnabled(EffectType.field_687)) {
            var1 += '	float _kw=_kp(_kf,_jr,_kc,_ku.zw);\n';
        } else {
            var1 += '	float _kw=_kn(_kf,_jr,_kc,_ku.zw);\n';
        }

        var1 += '	float _kx=clamp((_ks-_ku.x)*_ku.y,0.0,1.0);\n	_kw=mix(_kw,1.0,_kx);\n	return _kw;\n}\n';
        return var1;
    }
}
