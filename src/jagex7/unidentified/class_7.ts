import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';

// 854 obf: bootstrap.bcp.c
// 854 obf: bootstrap.bcp
export class class_7 {
    // 854 obf: bootstrap.bcp.b
    static readonly #field_4408 = 2;

    // 854 obf: bootstrap.bcp.a
    static readonly #field_4409 = class_7.#field_4408 / 2 - 0.5;

    // 854 obf: bootstrap.bcp.d
    static readonly #field_4410 = 1 / (class_7.#field_4408 * class_7.#field_4408);

    private constructor() {}

    // 854 obf: bootstrap.bcp._bth
    static method_242(arg0: EffectList): string {
        let var1 = '\nfloat _jc(sampler2D _jf, vec2 _je) {\n';
        if (arg0.isEnabled(EffectType.field_324)) {
            var1 += '	return texture2D(_jf,_je).r;\n';
        } else {
            var1 += '	return _bbm(texture2D(_jf,_je));\n';
        }
        var1 += '}\n';
        return var1;
    }

    // 854 obf: bootstrap.bcp._no
    static getSource(arg0: EffectList): string {
        let var1 = '\n';
        var1 +=
            'precision mediump float;\nfloat _jh(vec2 _jj){\n    return fract(sin(dot(_jj.xy,vec2(12.9898,78.233)))*43758.5453);\n}\n' +
            class_7.method_242(arg0) +
            'float _jk(sampler2D _jf, vec4 _jp, vec2 _jo, float _jm) {\n	vec4 _jq = vec4(\n		_jp.x + (_jo.x * _jm * _jp.w),\n		_jp.y + (_jo.y * _jm * _jp.w),\n		_jp.z, _jp.w);\n';
        if (arg0.isEnabled(EffectType.field_324)) {
            var1 += '	return texture2DProj(_jf, _jq).r;\n';
        } else {
            var1 += '	return _bbm(texture2DProj(_jf, _jq));\n';
        }
        var1 +=
            '}\nfloat _js(vec4 _jx, sampler2D _jf, float _ju, vec2 _jv) {\n	float _jy;\n	vec3 _jp=_jx.xyz/_jx.w;\n	_jp.z-=_jp.z*_jv.x;\n	if (_jp.x<0.0 || _jp.x>1.0 || _jp.y<0.0 || _jp.y>1.0 || _jp.z<0.0 || _jp.z>0.45) {\n		_jy=1.0;\n	}\n	else {\n		float _jz=0.0, _kd = 0.0;\n		_jz=_jc(_jf,_jp.xy);\n';
        var1 +=
            '		float _ka=30.0;\n		_kd = clamp(exp(-_ka * (_jp.z - _jz)), 0.0, 1.0);\n		_jy=max(_kd, 0.0);\n	}\n	return _jy;\n}\nfloat _kb(vec4 _jx, sampler2D _jf, float _ju, vec2 _jv) {\n	float _jy;\n	vec3 _jp=_jx.xyz/_jx.w;\n	_jp.z-=_jp.z*_jv.x;\n	if (_jp.x<0.0 || _jp.x>1.0 || _jp.y<0.0 || _jp.y>1.0 || _jp.z<0.0 || _jp.z>0.45) {\n		_jy=1.0;\n	}\n	else {\n		float _jz=0.0, _kd = 0.0;\n		_jz=_jc(_jf,_jp.xy);\n		_kd+=step(_jz,_jp.z)*_ju;\n		_jy=max(1.0-_kd, 0.0);\n	}\n	return _jy;\n}\nfloat _kc(vec4 _jx, sampler2D _jf, float _ju, vec2 _jv) {\n	float _jy;\n	vec3 _jp=_jx.xyz/_jx.w;\n	_jp.z-=_jp.z*_jv.x;\n	if (_jp.x<0.0 || _jp.x>1.0 || _jp.y<0.0 || _jp.y>1.0 || _jp.z<0.0 || _jp.z>0.45) {\n		_jy=1.0;\n	}\n	else {\n		float _kd=0.0, _jz=0.0;\n		vec2 _je = vec2(_jp.xy);\n		_jz=_jc(_jf,_je.xy);\n		_kd+=step(_jz,_jp.z);\n		_jz=_jc(_jf,_je.xy+(vec2(-1.0, -1.0)*_jv.y));\n		_kd+=step(_jz,_jp.z);\n		_jz=_jc(_jf,_je.xy+(vec2(0.0, -1.0)*_jv.y));\n		_kd+=step(_jz,_jp.z);\n		_jz=_jc(_jf,_je.xy+(vec2(-1.0, 0.0)*_jv.y));\n		_kd+=step(_jz,_jp.z);\n		_jy = max(1.0-((_kd*_ju)*0.25), 0.0);\n	}\n	return _jy;\n}\nfloat _ke(vec4 _jx, sampler2D _jf, float _ju, vec2 _jv) {\n	float _jy;\n	vec3 _jp=_jx.xyz/_jx.w;\n	_jp.z-=_jp.z*_jv.x;\n	if (_jp.x<0.0 || _jp.x>1.0 || _jp.y<0.0 || _jp.y>1.0 || _jp.z<0.0 || _jp.z>0.45) _jy=1.0;\n	else {\n		float _kd=0.0, _jz=0.0;\n		vec2 _je;\n';
        for (let var2 = -class_7.#field_4409; var2 <= class_7.#field_4409; var2 += 1) {
            for (let var3 = -class_7.#field_4409; var3 <= class_7.#field_4409; var3 += 1) {
                var1 +=
                    '		_je=_jp.xy+_jv.y*( vec2(cos(_jh(_jx.xy))+(' +
                    var2 +
                    '),sin(_jh(_jx.yx))+(' +
                    var3 +
                    ')) );\n		_jz=_jc(_jf,_je);\n		_kd+=step(_jz,_jp.z);\n';
            }
        }
        var1 +=
            '		_jy=max(1.0-((_kd*_ju)*' +
            class_7.#field_4410 +
            '),0.0);\n	}\n	return _jy;\n}\nfloat _kg(vec4 _jx, sampler2D _jf, float _ju, vec4 _kj, float _kh) {\n';
        if (arg0.isEnabled(EffectType.field_327)) {
            var1 += '	float _kk=_kb(_jx,_jf,_ju,_kj.zw);\n';
        } else if (arg0.isEnabled(EffectType.field_329)) {
            var1 += '	float _kk=_ke(_jx,_jf,_ju,_kj.zw);\n';
        } else {
            var1 += '	float _kk=_kc(_jx,_jf,_ju,_kj.zw);\n';
        }

        var1 += '	float _km=clamp((_kh-_kj.x)*_kj.y,0.0,1.0);\n	_kk=mix(_kk,1.0,_km);\n	return _kk;\n}\n';
        return var1;
    }
}
