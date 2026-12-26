import type { EffectList } from '../../../effects/EffectList';
import { EffectType } from '../../../effects/EffectType';

// 780 obf: e.dhj.c
// 780 obf: e.dhj
export class ShadowMapFiltering {
    // 780 obf: e.dhj.b
    static readonly #field_7510 = 2;

    // 780 obf: e.dhj.a
    static readonly #field_7511 = ShadowMapFiltering.#field_7510 / 2 - 0.5;

    // 780 obf: e.dhj.d
    static readonly #field_7512 = 1 / (ShadowMapFiltering.#field_7510 * ShadowMapFiltering.#field_7510);

    private constructor() {}

    // 780 obf: e.dhj._cfb
    static method_5208(arg0: EffectList): string {
        let var1 = '\nfloat _jp(sampler2D _js, vec2 _jr) {\n';
        if (arg0.isEnabled(EffectType.field_6857)) {
            var1 += '	return texture2D(_js,_jr).r;\n';
        } else {
            var1 += '	return _ze(texture2D(_js,_jr));\n';
        }
        var1 += '}\n';
        return var1;
    }

    // 780 obf: e.dhj._om
    static getSource(arg0: EffectList): string {
        let var1 = '\n';
        var1 +=
            'precision mediump float;\nfloat _jt(vec2 _ju){\n    return fract(sin(dot(_ju.xy,vec2(12.9898,78.233)))*43758.5453);\n}\n' +
            ShadowMapFiltering.method_5208(arg0) +
            'float _jv(sampler2D _js, vec4 _kb, vec2 _jz, float _jx) {\n	vec4 _kc = vec4(\n		_kb.x + (_jz.x * _jx * _kb.w),\n		_kb.y + (_jz.y * _jx * _kb.w),\n		_kb.z, _kb.w);\n';
        if (arg0.isEnabled(EffectType.field_6857)) {
            var1 += '	return texture2DProj(_js, _kc).r;\n';
        } else {
            var1 += '	return _ze(texture2DProj(_js, _kc));\n';
        }
        var1 +=
            '}\nfloat _ke(vec4 _ki, sampler2D _js, float _kf, vec2 _kg) {\n	float _kj;\n	vec3 _kb=_ki.xyz/_ki.w;\n	_kb.z-=_kb.z*_kg.x;\n	if (_kb.x<0.0 || _kb.x>1.0 || _kb.y<0.0 || _kb.y>1.0 || _kb.z<0.0 || _kb.z>0.45) {\n		_kj=1.0;\n	}\n	else {\n		float _kl=0.0, _kq = 0.0;\n		_kl=_jp(_js,_kb.xy);\n';
        var1 +=
            '		float _km=30.0;\n		_kq = clamp(exp(-_km * (_kb.z - _kl)), 0.0, 1.0);\n		_kj=max(_kq, 0.0);\n	}\n	return _kj;\n}\nfloat _ko(vec4 _ki, sampler2D _js, float _kf, vec2 _kg) {\n	float _kj;\n	vec3 _kb=_ki.xyz/_ki.w;\n	_kb.z-=_kb.z*_kg.x;\n	if (_kb.x<0.0 || _kb.x>1.0 || _kb.y<0.0 || _kb.y>1.0 || _kb.z<0.0 || _kb.z>0.45) {\n		_kj=1.0;\n	}\n	else {\n		float _kl=0.0, _kq = 0.0;\n		_kl=_jp(_js,_kb.xy);\n		_kq+=step(_kl,_kb.z)*_kf;\n		_kj=max(1.0-_kq, 0.0);\n	}\n	return _kj;\n}\nfloat _kp(vec4 _ki, sampler2D _js, float _kf, vec2 _kg) {\n	float _kj;\n	vec3 _kb=_ki.xyz/_ki.w;\n	_kb.z-=_kb.z*_kg.x;\n	if (_kb.x<0.0 || _kb.x>1.0 || _kb.y<0.0 || _kb.y>1.0 || _kb.z<0.0 || _kb.z>0.45) {\n		_kj=1.0;\n	}\n	else {\n		float _kq=0.0, _kl=0.0;\n		vec2 _jr = vec2(_kb.xy);\n		_kl=_jp(_js,_jr.xy);\n		_kq+=step(_kl,_kb.z);\n		_kl=_jp(_js,_jr.xy+(vec2(-1.0, -1.0)*_kg.y));\n		_kq+=step(_kl,_kb.z);\n		_kl=_jp(_js,_jr.xy+(vec2(0.0, -1.0)*_kg.y));\n		_kq+=step(_kl,_kb.z);\n		_kl=_jp(_js,_jr.xy+(vec2(-1.0, 0.0)*_kg.y));\n		_kq+=step(_kl,_kb.z);\n		_kj = max(1.0-((_kq*_kf)*0.25), 0.0);\n	}\n	return _kj;\n}\nfloat _ks(vec4 _ki, sampler2D _js, float _kf, vec2 _kg) {\n	float _kj;\n	vec3 _kb=_ki.xyz/_ki.w;\n	_kb.z-=_kb.z*_kg.x;\n	if (_kb.x<0.0 || _kb.x>1.0 || _kb.y<0.0 || _kb.y>1.0 || _kb.z<0.0 || _kb.z>0.45) _kj=1.0;\n	else {\n		float _kq=0.0, _kl=0.0;\n		vec2 _jr;\n';
        for (let var2 = -ShadowMapFiltering.#field_7511; var2 <= ShadowMapFiltering.#field_7511; var2 += 1) {
            for (let var3 = -ShadowMapFiltering.#field_7511; var3 <= ShadowMapFiltering.#field_7511; var3 += 1) {
                var1 +=
                    '		_jr=_kb.xy+_kg.y*( vec2(cos(_jt(_ki.xy))+(' +
                    var2 +
                    '),sin(_jt(_ki.yx))+(' +
                    var3 +
                    ')) );\n		_kl=_jp(_js,_jr);\n		_kq+=step(_kl,_kb.z);\n';
            }
        }
        var1 +=
            '		_kj=max(1.0-((_kq*_kf)*' +
            ShadowMapFiltering.#field_7512 +
            '),0.0);\n	}\n	return _kj;\n}\nfloat _ku(vec4 _ki, sampler2D _js, float _kf, vec4 _kx, float _kv) {\n';
        if (arg0.isEnabled(EffectType.field_6858)) {
            var1 += '	float _kz=_ko(_ki,_js,_kf,_kx.zw);\n';
        } else if (arg0.isEnabled(EffectType.field_6860)) {
            var1 += '	float _kz=_ks(_ki,_js,_kf,_kx.zw);\n';
        } else {
            var1 += '	float _kz=_kp(_ki,_js,_kf,_kx.zw);\n';
        }

        var1 += '	float _lb=clamp((_kv-_kx.x)*_kx.y,0.0,1.0);\n	_kz=mix(_kz,1.0,_lb);\n	return _kz;\n}\n';
        return var1;
    }
}
