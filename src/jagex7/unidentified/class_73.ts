import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';

// 822 obf: bootstrap.bvj.c
// 822 obf: bootstrap.bvj
export class class_73 {
    // 822 obf: bootstrap.bvj.b
    static readonly #field_4467 = 2;

    // 822 obf: bootstrap.bvj.a
    static readonly #field_4468 = class_73.#field_4467 / 2 - 0.5;

    // 822 obf: bootstrap.bvj.d
    static readonly #field_4469 = 1 / (class_73.#field_4467 * class_73.#field_4467);

    private constructor() {}

    // 822 obf: bootstrap.bvj._btd
    static method_270(arg0: EffectList): string {
        let var1 = '\nfloat _iu(sampler2D _ix, vec2 _iw) {\n';
        if (arg0.isEnabled(EffectType.field_142)) {
            var1 += '	return texture2D(_ix,_iw).r;\n';
        } else {
            var1 += '	return _bao(texture2D(_ix,_iw));\n';
        }
        var1 += '}\n';
        return var1;
    }

    // 822 obf: bootstrap.bvj._ng
    static getSource(arg0: EffectList): string {
        let var1 = '\n';
        var1 +=
            'precision mediump float;\nfloat _iy(vec2 _iz){\n    return fract(sin(dot(_iz.xy,vec2(12.9898,78.233)))*43758.5453);\n}\n' +
            class_73.method_270(arg0) +
            'float _ja(sampler2D _ix, vec4 _jf, vec2 _jd, float _jc) {\n	vec4 _jg = vec4(\n		_jf.x + (_jd.x * _jc * _jf.w),\n		_jf.y + (_jd.y * _jc * _jf.w),\n		_jf.z, _jf.w);\n';
        if (arg0.isEnabled(EffectType.field_142)) {
            var1 += '	return texture2DProj(_ix, _jg).r;\n';
        } else {
            var1 += '	return _bao(texture2DProj(_ix, _jg));\n';
        }
        var1 +=
            '}\nfloat _ji(vec4 _jn, sampler2D _ix, float _jj, vec2 _jl) {\n	float _jo;\n	vec3 _jf=_jn.xyz/_jn.w;\n	_jf.z-=_jf.z*_jl.x;\n	if (_jf.x<0.0 || _jf.x>1.0 || _jf.y<0.0 || _jf.y>1.0 || _jf.z<0.0 || _jf.z>0.45) {\n		_jo=1.0;\n	}\n	else {\n		float _jq=0.0, _jw = 0.0;\n		_jq=_iu(_ix,_jf.xy);\n';
        var1 +=
            '		float _jr=30.0;\n		_jw = clamp(exp(-_jr * (_jf.z - _jq)), 0.0, 1.0);\n		_jo=max(_jw, 0.0);\n	}\n	return _jo;\n}\nfloat _jt(vec4 _jn, sampler2D _ix, float _jj, vec2 _jl) {\n	float _jo;\n	vec3 _jf=_jn.xyz/_jn.w;\n	_jf.z-=_jf.z*_jl.x;\n	if (_jf.x<0.0 || _jf.x>1.0 || _jf.y<0.0 || _jf.y>1.0 || _jf.z<0.0 || _jf.z>0.45) {\n		_jo=1.0;\n	}\n	else {\n		float _jq=0.0, _jw = 0.0;\n		_jq=_iu(_ix,_jf.xy);\n		_jw+=step(_jq,_jf.z)*_jj;\n		_jo=max(1.0-_jw, 0.0);\n	}\n	return _jo;\n}\nfloat _jv(vec4 _jn, sampler2D _ix, float _jj, vec2 _jl) {\n	float _jo;\n	vec3 _jf=_jn.xyz/_jn.w;\n	_jf.z-=_jf.z*_jl.x;\n	if (_jf.x<0.0 || _jf.x>1.0 || _jf.y<0.0 || _jf.y>1.0 || _jf.z<0.0 || _jf.z>0.45) {\n		_jo=1.0;\n	}\n	else {\n		float _jw=0.0, _jq=0.0;\n		vec2 _iw = vec2(_jf.xy);\n		_jq=_iu(_ix,_iw.xy);\n		_jw+=step(_jq,_jf.z);\n		_jq=_iu(_ix,_iw.xy+(vec2(-1.0, -1.0)*_jl.y));\n		_jw+=step(_jq,_jf.z);\n		_jq=_iu(_ix,_iw.xy+(vec2(0.0, -1.0)*_jl.y));\n		_jw+=step(_jq,_jf.z);\n		_jq=_iu(_ix,_iw.xy+(vec2(-1.0, 0.0)*_jl.y));\n		_jw+=step(_jq,_jf.z);\n		_jo = max(1.0-((_jw*_jj)*0.25), 0.0);\n	}\n	return _jo;\n}\nfloat _jx(vec4 _jn, sampler2D _ix, float _jj, vec2 _jl) {\n	float _jo;\n	vec3 _jf=_jn.xyz/_jn.w;\n	_jf.z-=_jf.z*_jl.x;\n	if (_jf.x<0.0 || _jf.x>1.0 || _jf.y<0.0 || _jf.y>1.0 || _jf.z<0.0 || _jf.z>0.45) _jo=1.0;\n	else {\n		float _jw=0.0, _jq=0.0;\n		vec2 _iw;\n';
        for (let var2 = -class_73.#field_4468; var2 <= class_73.#field_4468; var2 += 1) {
            for (let var3 = -class_73.#field_4468; var3 <= class_73.#field_4468; var3 += 1) {
                var1 +=
                    '		_iw=_jf.xy+_jl.y*( vec2(cos(_iy(_jn.xy))+(' +
                    var2 +
                    '),sin(_iy(_jn.yx))+(' +
                    var3 +
                    ')) );\n		_jq=_iu(_ix,_iw);\n		_jw+=step(_jq,_jf.z);\n';
            }
        }
        var1 +=
            '		_jo=max(1.0-((_jw*_jj)*' +
            class_73.#field_4469 +
            '),0.0);\n	}\n	return _jo;\n}\nfloat _jz(vec4 _jn, sampler2D _ix, float _jj, vec4 _kb, float _ka) {\n';
        if (arg0.isEnabled(EffectType.field_145)) {
            var1 += '	float _kc=_jt(_jn,_ix,_jj,_kb.zw);\n';
        } else if (arg0.isEnabled(EffectType.field_147)) {
            var1 += '	float _kc=_jx(_jn,_ix,_jj,_kb.zw);\n';
        } else {
            var1 += '	float _kc=_jv(_jn,_ix,_jj,_kb.zw);\n';
        }

        var1 += '	float _ke=clamp((_ka-_kb.x)*_kb.y,0.0,1.0);\n	_kc=mix(_kc,1.0,_ke);\n	return _kc;\n}\n';
        return var1;
    }
}
