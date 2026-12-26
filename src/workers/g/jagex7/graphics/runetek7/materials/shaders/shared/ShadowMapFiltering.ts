import type { EffectList } from '../../../effects/EffectList';
import { EffectType } from '../../../effects/EffectType';

// 783 obf: g.fid.c
// 783 obf: g.fid
export class ShadowMapFiltering {
    // 783 obf: g.fid.b
    static readonly #field_9094 = 2;

    // 783 obf: g.fid.a
    static readonly #field_9095 = ShadowMapFiltering.#field_9094 / 2 - 0.5;

    // 783 obf: g.fid.d
    static readonly #field_9096 = 1 / (ShadowMapFiltering.#field_9094 * ShadowMapFiltering.#field_9094);

    private constructor() {}

    // 783 obf: g.fid._cfb
    static method_6304(arg0: EffectList): string {
        let var1 = '\nfloat _jh(sampler2D _jk, vec2 _ji) {\n';
        if (arg0.isEnabled(EffectType.field_8350)) {
            var1 += '	return texture2D(_jk,_ji).r;\n';
        } else {
            var1 += '	return _yn(texture2D(_jk,_ji));\n';
        }
        var1 += '}\n';
        return var1;
    }

    // 783 obf: g.fid._om
    static getSource(arg0: EffectList): string {
        let var1 = '\n';
        var1 +=
            'precision mediump float;\nfloat _jl(vec2 _jm){\n    return fract(sin(dot(_jm.xy,vec2(12.9898,78.233)))*43758.5453);\n}\n' +
            ShadowMapFiltering.method_6304(arg0) +
            'float _jo(sampler2D _jk, vec4 _ju, vec2 _js, float _jq) {\n	vec4 _jv = vec4(\n		_ju.x + (_js.x * _jq * _ju.w),\n		_ju.y + (_js.y * _jq * _ju.w),\n		_ju.z, _ju.w);\n';
        if (arg0.isEnabled(EffectType.field_8350)) {
            var1 += '	return texture2DProj(_jk, _jv).r;\n';
        } else {
            var1 += '	return _yn(texture2DProj(_jk, _jv));\n';
        }
        var1 +=
            '}\nfloat _jw(vec4 _ka, sampler2D _jk, float _jx, vec2 _jz) {\n	float _kb;\n	vec3 _ju=_ka.xyz/_ka.w;\n	_ju.z-=_ju.z*_jz.x;\n	if (_ju.x<0.0 || _ju.x>1.0 || _ju.y<0.0 || _ju.y>1.0 || _ju.z<0.0 || _ju.z>0.45) {\n		_kb=1.0;\n	}\n	else {\n		float _kd=0.0, _ki = 0.0;\n		_kd=_jh(_jk,_ju.xy);\n';
        var1 +=
            '		float _ke=30.0;\n		_ki = clamp(exp(-_ke * (_ju.z - _kd)), 0.0, 1.0);\n		_kb=max(_ki, 0.0);\n	}\n	return _kb;\n}\nfloat _kf(vec4 _ka, sampler2D _jk, float _jx, vec2 _jz) {\n	float _kb;\n	vec3 _ju=_ka.xyz/_ka.w;\n	_ju.z-=_ju.z*_jz.x;\n	if (_ju.x<0.0 || _ju.x>1.0 || _ju.y<0.0 || _ju.y>1.0 || _ju.z<0.0 || _ju.z>0.45) {\n		_kb=1.0;\n	}\n	else {\n		float _kd=0.0, _ki = 0.0;\n		_kd=_jh(_jk,_ju.xy);\n		_ki+=step(_kd,_ju.z)*_jx;\n		_kb=max(1.0-_ki, 0.0);\n	}\n	return _kb;\n}\nfloat _kg(vec4 _ka, sampler2D _jk, float _jx, vec2 _jz) {\n	float _kb;\n	vec3 _ju=_ka.xyz/_ka.w;\n	_ju.z-=_ju.z*_jz.x;\n	if (_ju.x<0.0 || _ju.x>1.0 || _ju.y<0.0 || _ju.y>1.0 || _ju.z<0.0 || _ju.z>0.45) {\n		_kb=1.0;\n	}\n	else {\n		float _ki=0.0, _kd=0.0;\n		vec2 _ji = vec2(_ju.xy);\n		_kd=_jh(_jk,_ji.xy);\n		_ki+=step(_kd,_ju.z);\n		_kd=_jh(_jk,_ji.xy+(vec2(-1.0, -1.0)*_jz.y));\n		_ki+=step(_kd,_ju.z);\n		_kd=_jh(_jk,_ji.xy+(vec2(0.0, -1.0)*_jz.y));\n		_ki+=step(_kd,_ju.z);\n		_kd=_jh(_jk,_ji.xy+(vec2(-1.0, 0.0)*_jz.y));\n		_ki+=step(_kd,_ju.z);\n		_kb = max(1.0-((_ki*_jx)*0.25), 0.0);\n	}\n	return _kb;\n}\nfloat _kj(vec4 _ka, sampler2D _jk, float _jx, vec2 _jz) {\n	float _kb;\n	vec3 _ju=_ka.xyz/_ka.w;\n	_ju.z-=_ju.z*_jz.x;\n	if (_ju.x<0.0 || _ju.x>1.0 || _ju.y<0.0 || _ju.y>1.0 || _ju.z<0.0 || _ju.z>0.45) _kb=1.0;\n	else {\n		float _ki=0.0, _kd=0.0;\n		vec2 _ji;\n';
        for (let var2 = -ShadowMapFiltering.#field_9095; var2 <= ShadowMapFiltering.#field_9095; var2 += 1) {
            for (let var3 = -ShadowMapFiltering.#field_9095; var3 <= ShadowMapFiltering.#field_9095; var3 += 1) {
                var1 +=
                    '		_ji=_ju.xy+_jz.y*( vec2(cos(_jl(_ka.xy))+(' +
                    var2 +
                    '),sin(_jl(_ka.yx))+(' +
                    var3 +
                    ')) );\n		_kd=_jh(_jk,_ji);\n		_ki+=step(_kd,_ju.z);\n';
            }
        }
        var1 +=
            '		_kb=max(1.0-((_ki*_jx)*' +
            ShadowMapFiltering.#field_9096 +
            '),0.0);\n	}\n	return _kb;\n}\nfloat _kl(vec4 _ka, sampler2D _jk, float _jx, vec4 _kp, float _kn) {\n';
        if (arg0.isEnabled(EffectType.field_8351)) {
            var1 += '	float _kr=_kf(_ka,_jk,_jx,_kp.zw);\n';
        } else if (arg0.isEnabled(EffectType.field_8353)) {
            var1 += '	float _kr=_kj(_ka,_jk,_jx,_kp.zw);\n';
        } else {
            var1 += '	float _kr=_kg(_ka,_jk,_jx,_kp.zw);\n';
        }

        var1 += '	float _ks=clamp((_kn-_kp.x)*_kp.y,0.0,1.0);\n	_kr=mix(_kr,1.0,_ks);\n	return _kr;\n}\n';
        return var1;
    }
}
