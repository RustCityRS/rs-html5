import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';

// 789 obf: bootstrap.bss.c
// 789 obf: bootstrap.bss
export class class_90 {
    // 789 obf: bootstrap.bss.b
    static readonly #field_4495 = 2;

    // 789 obf: bootstrap.bss.a
    static readonly #field_4496 = class_90.#field_4495 / 2 - 0.5;

    // 789 obf: bootstrap.bss.d
    static readonly #field_4497 = 1 / (class_90.#field_4495 * class_90.#field_4495);

    private constructor() {}

    // 789 obf: bootstrap.bss._bsw
    static method_468(arg0: EffectList): string {
        let var1 = '\nfloat _jb(sampler2D _je, vec2 _jc) {\n';
        if (arg0.isEnabled(EffectType.field_612)) {
            var1 += '	return texture2D(_je,_jc).r;\n';
        } else {
            var1 += '	return _bbe(texture2D(_je,_jc));\n';
        }
        var1 += '}\n';
        return var1;
    }

    // 789 obf: bootstrap.bss._nf
    static getSource(arg0: EffectList): string {
        let var1 = '\n';
        var1 +=
            'precision mediump float;\nfloat _jf(vec2 _jh){\n    return fract(sin(dot(_jh.xy,vec2(12.9898,78.233)))*43758.5453);\n}\n' +
            class_90.method_468(arg0) +
            'float _ji(sampler2D _je, vec4 _jn, vec2 _jl, float _jj) {\n	vec4 _jo = vec4(\n		_jn.x + (_jl.x * _jj * _jn.w),\n		_jn.y + (_jl.y * _jj * _jn.w),\n		_jn.z, _jn.w);\n';
        if (arg0.isEnabled(EffectType.field_612)) {
            var1 += '	return texture2DProj(_je, _jo).r;\n';
        } else {
            var1 += '	return _bbe(texture2DProj(_je, _jo));\n';
        }
        var1 +=
            '}\nfloat _jq(vec4 _ju, sampler2D _je, float _jr, vec2 _jt) {\n	float _jv;\n	vec3 _jn=_ju.xyz/_ju.w;\n	_jn.z-=_jn.z*_jt.x;\n	if (_jn.x<0.0 || _jn.x>1.0 || _jn.y<0.0 || _jn.y>1.0 || _jn.z<0.0 || _jn.z>0.45) {\n		_jv=1.0;\n	}\n	else {\n		float _jw=0.0, _kb = 0.0;\n		_jw=_jb(_je,_jn.xy);\n';
        var1 +=
            '		float _jx=30.0;\n		_kb = clamp(exp(-_jx * (_jn.z - _jw)), 0.0, 1.0);\n		_jv=max(_kb, 0.0);\n	}\n	return _jv;\n}\nfloat _jy(vec4 _ju, sampler2D _je, float _jr, vec2 _jt) {\n	float _jv;\n	vec3 _jn=_ju.xyz/_ju.w;\n	_jn.z-=_jn.z*_jt.x;\n	if (_jn.x<0.0 || _jn.x>1.0 || _jn.y<0.0 || _jn.y>1.0 || _jn.z<0.0 || _jn.z>0.45) {\n		_jv=1.0;\n	}\n	else {\n		float _jw=0.0, _kb = 0.0;\n		_jw=_jb(_je,_jn.xy);\n		_kb+=step(_jw,_jn.z)*_jr;\n		_jv=max(1.0-_kb, 0.0);\n	}\n	return _jv;\n}\nfloat _jz(vec4 _ju, sampler2D _je, float _jr, vec2 _jt) {\n	float _jv;\n	vec3 _jn=_ju.xyz/_ju.w;\n	_jn.z-=_jn.z*_jt.x;\n	if (_jn.x<0.0 || _jn.x>1.0 || _jn.y<0.0 || _jn.y>1.0 || _jn.z<0.0 || _jn.z>0.45) {\n		_jv=1.0;\n	}\n	else {\n		float _kb=0.0, _jw=0.0;\n		vec2 _jc = vec2(_jn.xy);\n		_jw=_jb(_je,_jc.xy);\n		_kb+=step(_jw,_jn.z);\n		_jw=_jb(_je,_jc.xy+(vec2(-1.0, -1.0)*_jt.y));\n		_kb+=step(_jw,_jn.z);\n		_jw=_jb(_je,_jc.xy+(vec2(0.0, -1.0)*_jt.y));\n		_kb+=step(_jw,_jn.z);\n		_jw=_jb(_je,_jc.xy+(vec2(-1.0, 0.0)*_jt.y));\n		_kb+=step(_jw,_jn.z);\n		_jv = max(1.0-((_kb*_jr)*0.25), 0.0);\n	}\n	return _jv;\n}\nfloat _kd(vec4 _ju, sampler2D _je, float _jr, vec2 _jt) {\n	float _jv;\n	vec3 _jn=_ju.xyz/_ju.w;\n	_jn.z-=_jn.z*_jt.x;\n	if (_jn.x<0.0 || _jn.x>1.0 || _jn.y<0.0 || _jn.y>1.0 || _jn.z<0.0 || _jn.z>0.45) _jv=1.0;\n	else {\n		float _kb=0.0, _jw=0.0;\n		vec2 _jc;\n';
        for (let var2 = -class_90.#field_4496; var2 <= class_90.#field_4496; var2 += 1) {
            for (let var3 = -class_90.#field_4496; var3 <= class_90.#field_4496; var3 += 1) {
                var1 +=
                    '		_jc=_jn.xy+_jt.y*( vec2(cos(_jf(_ju.xy))+(' +
                    var2 +
                    '),sin(_jf(_ju.yx))+(' +
                    var3 +
                    ')) );\n		_jw=_jb(_je,_jc);\n		_kb+=step(_jw,_jn.z);\n';
            }
        }
        var1 +=
            '		_jv=max(1.0-((_kb*_jr)*' +
            class_90.#field_4497 +
            '),0.0);\n	}\n	return _jv;\n}\nfloat _kf(vec4 _ju, sampler2D _je, float _jr, vec4 _ki, float _kh) {\n';
        if (arg0.isEnabled(EffectType.field_615)) {
            var1 += '	float _kk=_jy(_ju,_je,_jr,_ki.zw);\n';
        } else if (arg0.isEnabled(EffectType.field_617)) {
            var1 += '	float _kk=_kd(_ju,_je,_jr,_ki.zw);\n';
        } else {
            var1 += '	float _kk=_jz(_ju,_je,_jr,_ki.zw);\n';
        }

        var1 += '	float _km=clamp((_kh-_ki.x)*_ki.y,0.0,1.0);\n	_kk=mix(_kk,1.0,_km);\n	return _kk;\n}\n';
        return var1;
    }
}
