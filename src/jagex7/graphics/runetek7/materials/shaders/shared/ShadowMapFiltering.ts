import type { EffectList } from '../../../effects/EffectList';
import { EffectType } from '../../../effects/EffectType';

// 858 obf: bootstrap.bdp.c
// 858 obf: bootstrap.bdp
export class ShadowMapFiltering {
    // 858 obf: bootstrap.bdp.b
    static readonly #field_2715 = 2;

    // 858 obf: bootstrap.bdp.a
    static readonly #field_2716 = ShadowMapFiltering.#field_2715 / 2 - 0.5;

    // 858 obf: bootstrap.bdp.d
    static readonly #field_2717 = 1 / (ShadowMapFiltering.#field_2715 * ShadowMapFiltering.#field_2715);

    private constructor() {}

    // 858 obf: bootstrap.bdp._btv
    static method_129(arg0: EffectList): string {
        let var1 = '\nfloat _jo(sampler2D _jq, vec2 _jp) {\n';
        if (arg0.isEnabled(EffectType.field_219)) {
            var1 += '	return texture2D(_jq,_jp).r;\n';
        } else {
            var1 += '	return _bbb(texture2D(_jq,_jp));\n';
        }
        var1 += '}\n';
        return var1;
    }

    // 858 obf: bootstrap.bdp._nc
    static getSource(arg0: EffectList): string {
        let var1 = '\n';
        var1 +=
            'precision mediump float;\nfloat _js(vec2 _jt){\n    return fract(sin(dot(_jt.xy,vec2(12.9898,78.233)))*43758.5453);\n}\n' +
            ShadowMapFiltering.method_129(arg0) +
            'float _ju(sampler2D _jq, vec4 _jy, vec2 _jx, float _jv) {\n	vec4 _ka = vec4(\n		_jy.x + (_jx.x * _jv * _jy.w),\n		_jy.y + (_jx.y * _jv * _jy.w),\n		_jy.z, _jy.w);\n';
        if (arg0.isEnabled(EffectType.field_219)) {
            var1 += '	return texture2DProj(_jq, _ka).r;\n';
        } else {
            var1 += '	return _bbb(texture2DProj(_jq, _ka));\n';
        }
        var1 +=
            '}\nfloat _kb(vec4 _ke, sampler2D _jq, float _kc, vec2 _kd) {\n	float _kg;\n	vec3 _jy=_ke.xyz/_ke.w;\n	_jy.z-=_jy.z*_kd.x;\n	if (_jy.x<0.0 || _jy.x>1.0 || _jy.y<0.0 || _jy.y>1.0 || _jy.z<0.0 || _jy.z>0.45) {\n		_kg=1.0;\n	}\n	else {\n		float _kh=0.0, _km = 0.0;\n		_kh=_jo(_jq,_jy.xy);\n';
        var1 +=
            '		float _ki=30.0;\n		_km = clamp(exp(-_ki * (_jy.z - _kh)), 0.0, 1.0);\n		_kg=max(_km, 0.0);\n	}\n	return _kg;\n}\nfloat _kj(vec4 _ke, sampler2D _jq, float _kc, vec2 _kd) {\n	float _kg;\n	vec3 _jy=_ke.xyz/_ke.w;\n	_jy.z-=_jy.z*_kd.x;\n	if (_jy.x<0.0 || _jy.x>1.0 || _jy.y<0.0 || _jy.y>1.0 || _jy.z<0.0 || _jy.z>0.45) {\n		_kg=1.0;\n	}\n	else {\n		float _kh=0.0, _km = 0.0;\n		_kh=_jo(_jq,_jy.xy);\n		_km+=step(_kh,_jy.z)*_kc;\n		_kg=max(1.0-_km, 0.0);\n	}\n	return _kg;\n}\nfloat _kl(vec4 _ke, sampler2D _jq, float _kc, vec2 _kd) {\n	float _kg;\n	vec3 _jy=_ke.xyz/_ke.w;\n	_jy.z-=_jy.z*_kd.x;\n	if (_jy.x<0.0 || _jy.x>1.0 || _jy.y<0.0 || _jy.y>1.0 || _jy.z<0.0 || _jy.z>0.45) {\n		_kg=1.0;\n	}\n	else {\n		float _km=0.0, _kh=0.0;\n		vec2 _jp = vec2(_jy.xy);\n		_kh=_jo(_jq,_jp.xy);\n		_km+=step(_kh,_jy.z);\n		_kh=_jo(_jq,_jp.xy+(vec2(-1.0, -1.0)*_kd.y));\n		_km+=step(_kh,_jy.z);\n		_kh=_jo(_jq,_jp.xy+(vec2(0.0, -1.0)*_kd.y));\n		_km+=step(_kh,_jy.z);\n		_kh=_jo(_jq,_jp.xy+(vec2(-1.0, 0.0)*_kd.y));\n		_km+=step(_kh,_jy.z);\n		_kg = max(1.0-((_km*_kc)*0.25), 0.0);\n	}\n	return _kg;\n}\nfloat _ko(vec4 _ke, sampler2D _jq, float _kc, vec2 _kd) {\n	float _kg;\n	vec3 _jy=_ke.xyz/_ke.w;\n	_jy.z-=_jy.z*_kd.x;\n	if (_jy.x<0.0 || _jy.x>1.0 || _jy.y<0.0 || _jy.y>1.0 || _jy.z<0.0 || _jy.z>0.45) _kg=1.0;\n	else {\n		float _km=0.0, _kh=0.0;\n		vec2 _jp;\n';
        for (let var2 = -ShadowMapFiltering.#field_2716; var2 <= ShadowMapFiltering.#field_2716; var2 += 1) {
            for (let var3 = -ShadowMapFiltering.#field_2716; var3 <= ShadowMapFiltering.#field_2716; var3 += 1) {
                var1 +=
                    '		_jp=_jy.xy+_kd.y*( vec2(cos(_js(_ke.xy))+(' +
                    var2 +
                    '),sin(_js(_ke.yx))+(' +
                    var3 +
                    ')) );\n		_kh=_jo(_jq,_jp);\n		_km+=step(_kh,_jy.z);\n';
            }
        }
        var1 +=
            '		_kg=max(1.0-((_km*_kc)*' +
            ShadowMapFiltering.#field_2717 +
            '),0.0);\n	}\n	return _kg;\n}\nfloat _kp(vec4 _ke, sampler2D _jq, float _kc, vec4 _ks, float _kq) {\n';
        if (arg0.isEnabled(EffectType.field_220)) {
            var1 += '	float _kt=_kj(_ke,_jq,_kc,_ks.zw);\n';
        } else if (arg0.isEnabled(EffectType.field_222)) {
            var1 += '	float _kt=_ko(_ke,_jq,_kc,_ks.zw);\n';
        } else {
            var1 += '	float _kt=_kl(_ke,_jq,_kc,_ks.zw);\n';
        }

        var1 += '	float _kv=clamp((_kq-_ks.x)*_ks.y,0.0,1.0);\n	_kt=mix(_kt,1.0,_kv);\n	return _kt;\n}\n';
        return var1;
    }
}
