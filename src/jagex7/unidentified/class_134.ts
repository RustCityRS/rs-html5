import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';

// 780 obf: bootstrap.lg.c
// 780 obf: bootstrap.lg
export class class_134 {
    // 780 obf: bootstrap.lg.b
    static readonly #field_4210 = 2;

    // 780 obf: bootstrap.lg.a
    static readonly #field_4211 = class_134.#field_4210 / 2 - 0.5;

    // 780 obf: bootstrap.lg.d
    static readonly #field_4212 = 1 / (class_134.#field_4210 * class_134.#field_4210);

    private constructor() {}

    // 780 obf: bootstrap.lg._bsv
    static method_157(arg0: EffectList): string {
        let var1 = '\nfloat _iu(sampler2D _ix, vec2 _iw) {\n';
        if (arg0.isEnabled(EffectType.field_306)) {
            var1 += '	return texture2D(_ix,_iw).r;\n';
        } else {
            var1 += '	return _bam(texture2D(_ix,_iw));\n';
        }
        var1 += '}\n';
        return var1;
    }

    // 780 obf: bootstrap.lg._mq
    static getSource(arg0: EffectList): string {
        let var1 = '\n';
        var1 +=
            'precision mediump float;\nfloat _iy(vec2 _ja){\n    return fract(sin(dot(_ja.xy,vec2(12.9898,78.233)))*43758.5453);\n}\n' +
            class_134.method_157(arg0) +
            'float _jc(sampler2D _ix, vec4 _jg, vec2 _jf, float _je) {\n	vec4 _ji = vec4(\n		_jg.x + (_jf.x * _je * _jg.w),\n		_jg.y + (_jf.y * _je * _jg.w),\n		_jg.z, _jg.w);\n';
        if (arg0.isEnabled(EffectType.field_306)) {
            var1 += '	return texture2DProj(_ix, _ji).r;\n';
        } else {
            var1 += '	return _bam(texture2DProj(_ix, _ji));\n';
        }
        var1 +=
            '}\nfloat _jj(vec4 _jo, sampler2D _ix, float _jl, vec2 _jn) {\n	float _jq;\n	vec3 _jg=_jo.xyz/_jo.w;\n	_jg.z-=_jg.z*_jn.x;\n	if (_jg.x<0.0 || _jg.x>1.0 || _jg.y<0.0 || _jg.y>1.0 || _jg.z<0.0 || _jg.z>0.45) {\n		_jq=1.0;\n	}\n	else {\n		float _jr=0.0, _jw = 0.0;\n		_jr=_iu(_ix,_jg.xy);\n';
        var1 +=
            '		float _jt=30.0;\n		_jw = clamp(exp(-_jt * (_jg.z - _jr)), 0.0, 1.0);\n		_jq=max(_jw, 0.0);\n	}\n	return _jq;\n}\nfloat _ju(vec4 _jo, sampler2D _ix, float _jl, vec2 _jn) {\n	float _jq;\n	vec3 _jg=_jo.xyz/_jo.w;\n	_jg.z-=_jg.z*_jn.x;\n	if (_jg.x<0.0 || _jg.x>1.0 || _jg.y<0.0 || _jg.y>1.0 || _jg.z<0.0 || _jg.z>0.45) {\n		_jq=1.0;\n	}\n	else {\n		float _jr=0.0, _jw = 0.0;\n		_jr=_iu(_ix,_jg.xy);\n		_jw+=step(_jr,_jg.z)*_jl;\n		_jq=max(1.0-_jw, 0.0);\n	}\n	return _jq;\n}\nfloat _jv(vec4 _jo, sampler2D _ix, float _jl, vec2 _jn) {\n	float _jq;\n	vec3 _jg=_jo.xyz/_jo.w;\n	_jg.z-=_jg.z*_jn.x;\n	if (_jg.x<0.0 || _jg.x>1.0 || _jg.y<0.0 || _jg.y>1.0 || _jg.z<0.0 || _jg.z>0.45) {\n		_jq=1.0;\n	}\n	else {\n		float _jw=0.0, _jr=0.0;\n		vec2 _iw = vec2(_jg.xy);\n		_jr=_iu(_ix,_iw.xy);\n		_jw+=step(_jr,_jg.z);\n		_jr=_iu(_ix,_iw.xy+(vec2(-1.0, -1.0)*_jn.y));\n		_jw+=step(_jr,_jg.z);\n		_jr=_iu(_ix,_iw.xy+(vec2(0.0, -1.0)*_jn.y));\n		_jw+=step(_jr,_jg.z);\n		_jr=_iu(_ix,_iw.xy+(vec2(-1.0, 0.0)*_jn.y));\n		_jw+=step(_jr,_jg.z);\n		_jq = max(1.0-((_jw*_jl)*0.25), 0.0);\n	}\n	return _jq;\n}\nfloat _jy(vec4 _jo, sampler2D _ix, float _jl, vec2 _jn) {\n	float _jq;\n	vec3 _jg=_jo.xyz/_jo.w;\n	_jg.z-=_jg.z*_jn.x;\n	if (_jg.x<0.0 || _jg.x>1.0 || _jg.y<0.0 || _jg.y>1.0 || _jg.z<0.0 || _jg.z>0.45) _jq=1.0;\n	else {\n		float _jw=0.0, _jr=0.0;\n		vec2 _iw;\n';
        for (let var2 = -class_134.#field_4211; var2 <= class_134.#field_4211; var2 += 1) {
            for (let var3 = -class_134.#field_4211; var3 <= class_134.#field_4211; var3 += 1) {
                var1 +=
                    '		_iw=_jg.xy+_jn.y*( vec2(cos(_iy(_jo.xy))+(' +
                    var2 +
                    '),sin(_iy(_jo.yx))+(' +
                    var3 +
                    ')) );\n		_jr=_iu(_ix,_iw);\n		_jw+=step(_jr,_jg.z);\n';
            }
        }
        var1 +=
            '		_jq=max(1.0-((_jw*_jl)*' +
            class_134.#field_4212 +
            '),0.0);\n	}\n	return _jq;\n}\nfloat _jz(vec4 _jo, sampler2D _ix, float _jl, vec4 _kc, float _kb) {\n';
        if (arg0.isEnabled(EffectType.field_309)) {
            var1 += '	float _kd=_ju(_jo,_ix,_jl,_kc.zw);\n';
        } else if (arg0.isEnabled(EffectType.field_311)) {
            var1 += '	float _kd=_jy(_jo,_ix,_jl,_kc.zw);\n';
        } else {
            var1 += '	float _kd=_jv(_jo,_ix,_jl,_kc.zw);\n';
        }

        var1 += '	float _kf=clamp((_kb-_kc.x)*_kc.y,0.0,1.0);\n	_kd=mix(_kd,1.0,_kf);\n	return _kd;\n}\n';
        return var1;
    }
}
