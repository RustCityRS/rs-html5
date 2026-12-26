import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';

// 783 obf: bootstrap.bz.c
// 783 obf: bootstrap.bz
export class class_91 {
    // 783 obf: bootstrap.bz.b
    static readonly #field_4478 = 2;

    // 783 obf: bootstrap.bz.a
    static readonly #field_4479 = class_91.#field_4478 / 2 - 0.5;

    // 783 obf: bootstrap.bz.d
    static readonly #field_4480 = 1 / (class_91.#field_4478 * class_91.#field_4478);

    private constructor() {}

    // 783 obf: bootstrap.bz._bsp
    static method_666(arg0: EffectList): string {
        let var1 = '\nfloat _jd(sampler2D _jg, vec2 _jf) {\n';
        if (arg0.isEnabled(EffectType.field_415)) {
            var1 += '	return texture2D(_jg,_jf).r;\n';
        } else {
            var1 += '	return _bbe(texture2D(_jg,_jf));\n';
        }
        var1 += '}\n';
        return var1;
    }

    // 783 obf: bootstrap.bz._mz
    static getSource(arg0: EffectList): string {
        let var1 = '\n';
        var1 +=
            'precision mediump float;\nfloat _ji(vec2 _jj){\n    return fract(sin(dot(_jj.xy,vec2(12.9898,78.233)))*43758.5453);\n}\n' +
            class_91.method_666(arg0) +
            'float _jk(sampler2D _jg, vec4 _jo, vec2 _jn, float _jl) {\n	vec4 _jq = vec4(\n		_jo.x + (_jn.x * _jl * _jo.w),\n		_jo.y + (_jn.y * _jl * _jo.w),\n		_jo.z, _jo.w);\n';
        if (arg0.isEnabled(EffectType.field_415)) {
            var1 += '	return texture2DProj(_jg, _jq).r;\n';
        } else {
            var1 += '	return _bbe(texture2DProj(_jg, _jq));\n';
        }
        var1 +=
            '}\nfloat _jr(vec4 _jw, sampler2D _jg, float _jt, vec2 _ju) {\n	float _jx;\n	vec3 _jo=_jw.xyz/_jw.w;\n	_jo.z-=_jo.z*_ju.x;\n	if (_jo.x<0.0 || _jo.x>1.0 || _jo.y<0.0 || _jo.y>1.0 || _jo.z<0.0 || _jo.z>0.45) {\n		_jx=1.0;\n	}\n	else {\n		float _jz=0.0, _kf = 0.0;\n		_jz=_jd(_jg,_jo.xy);\n';
        var1 +=
            '		float _kb=30.0;\n		_kf = clamp(exp(-_kb * (_jo.z - _jz)), 0.0, 1.0);\n		_jx=max(_kf, 0.0);\n	}\n	return _jx;\n}\nfloat _kc(vec4 _jw, sampler2D _jg, float _jt, vec2 _ju) {\n	float _jx;\n	vec3 _jo=_jw.xyz/_jw.w;\n	_jo.z-=_jo.z*_ju.x;\n	if (_jo.x<0.0 || _jo.x>1.0 || _jo.y<0.0 || _jo.y>1.0 || _jo.z<0.0 || _jo.z>0.45) {\n		_jx=1.0;\n	}\n	else {\n		float _jz=0.0, _kf = 0.0;\n		_jz=_jd(_jg,_jo.xy);\n		_kf+=step(_jz,_jo.z)*_jt;\n		_jx=max(1.0-_kf, 0.0);\n	}\n	return _jx;\n}\nfloat _kd(vec4 _jw, sampler2D _jg, float _jt, vec2 _ju) {\n	float _jx;\n	vec3 _jo=_jw.xyz/_jw.w;\n	_jo.z-=_jo.z*_ju.x;\n	if (_jo.x<0.0 || _jo.x>1.0 || _jo.y<0.0 || _jo.y>1.0 || _jo.z<0.0 || _jo.z>0.45) {\n		_jx=1.0;\n	}\n	else {\n		float _kf=0.0, _jz=0.0;\n		vec2 _jf = vec2(_jo.xy);\n		_jz=_jd(_jg,_jf.xy);\n		_kf+=step(_jz,_jo.z);\n		_jz=_jd(_jg,_jf.xy+(vec2(-1.0, -1.0)*_ju.y));\n		_kf+=step(_jz,_jo.z);\n		_jz=_jd(_jg,_jf.xy+(vec2(0.0, -1.0)*_ju.y));\n		_kf+=step(_jz,_jo.z);\n		_jz=_jd(_jg,_jf.xy+(vec2(-1.0, 0.0)*_ju.y));\n		_kf+=step(_jz,_jo.z);\n		_jx = max(1.0-((_kf*_jt)*0.25), 0.0);\n	}\n	return _jx;\n}\nfloat _kg(vec4 _jw, sampler2D _jg, float _jt, vec2 _ju) {\n	float _jx;\n	vec3 _jo=_jw.xyz/_jw.w;\n	_jo.z-=_jo.z*_ju.x;\n	if (_jo.x<0.0 || _jo.x>1.0 || _jo.y<0.0 || _jo.y>1.0 || _jo.z<0.0 || _jo.z>0.45) _jx=1.0;\n	else {\n		float _kf=0.0, _jz=0.0;\n		vec2 _jf;\n';
        for (let var2 = -class_91.#field_4479; var2 <= class_91.#field_4479; var2 += 1) {
            for (let var3 = -class_91.#field_4479; var3 <= class_91.#field_4479; var3 += 1) {
                var1 +=
                    '		_jf=_jo.xy+_ju.y*( vec2(cos(_ji(_jw.xy))+(' +
                    var2 +
                    '),sin(_ji(_jw.yx))+(' +
                    var3 +
                    ')) );\n		_jz=_jd(_jg,_jf);\n		_kf+=step(_jz,_jo.z);\n';
            }
        }
        var1 +=
            '		_jx=max(1.0-((_kf*_jt)*' +
            class_91.#field_4480 +
            '),0.0);\n	}\n	return _jx;\n}\nfloat _kh(vec4 _jw, sampler2D _jg, float _jt, vec4 _kl, float _kj) {\n';
        if (arg0.isEnabled(EffectType.field_418)) {
            var1 += '	float _km=_kc(_jw,_jg,_jt,_kl.zw);\n';
        } else if (arg0.isEnabled(EffectType.field_420)) {
            var1 += '	float _km=_kg(_jw,_jg,_jt,_kl.zw);\n';
        } else {
            var1 += '	float _km=_kd(_jw,_jg,_jt,_kl.zw);\n';
        }

        var1 += '	float _ko=clamp((_kj-_kl.x)*_kl.y,0.0,1.0);\n	_km=mix(_km,1.0,_ko);\n	return _km;\n}\n';
        return var1;
    }
}
