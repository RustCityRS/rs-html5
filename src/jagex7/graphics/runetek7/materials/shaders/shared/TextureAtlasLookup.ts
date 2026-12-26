import type { EffectList } from '../../../effects/EffectList';
import { EffectType } from '../../../effects/EffectType';
import { TextureAtlasLookupMode } from './TextureAtlasLookupMode';

// 855 obf: bootstrap.le.b
// 855 obf: bootstrap.le
export class TextureAtlasLookup {
    // 855 obf: bootstrap.le.a
    static #field_4518 = 0.5;

    private constructor() {}

    // 855 obf: bootstrap.le._neq
    static method_369(arg0: {
        // 855 obf: bootstrap.toFixed
        toFixed: (arg0: number) => unknown;
    }): void {
        TextureAtlasLookup.#field_4518 = arg0 as number;
    }

    // 855 obf: bootstrap.le._ner
    static method_370(): number {
        return TextureAtlasLookup.#field_4518;
    }

    // 855 obf: bootstrap.le._nk
    static getSource(arg0: EffectList, arg1?: number): string {
        let var1 = '\n';
        var1 += '#extension GL_OES_standard_derivatives : enable\n';
        var1 += 'const float _ts=' + TextureAtlasLookup.#field_4518.toFixed(3) + ';\n';
        var1 += 'float _tu(float _tv, float _tx, float _tz) {\n';
        var1 += '	return (clamp(_tz,_tv,_tx)-_tv)/(_tx-_tv);\n';
        var1 += '}\n';
        var1 += 'float _ub(vec2 _ud) {\n';
        var1 += '	vec2 _ue = dFdx(_ud);\n';
        var1 += '	vec2 _uf = dFdy(_ud);\n';
        var1 += '	float _ug = max(dot(_ue,_ue),dot(_uf,_uf));\n';
        var1 += '	return 0.5 * log2(_ug);\n';
        var1 += '}\n';
        var1 += 'float _ui(vec2 _qu, float _js) {\n';
        var1 += '	float _uk=0.0;\n';
        var1 += '	_uk+=1.0-_tu(0.0, _js, _qu.x);\n';
        var1 += '	_uk+=1.0-_tu(0.0, _js, _qu.y);\n';
        var1 += '	_uk+=_tu(1.0-_js, 1.0, _qu.x);\n';
        var1 += '	_uk+=_tu(1.0-_js, 1.0, _qu.y);\n';
        var1 += '	return 1.0+clamp(_uk,0.0,1.0);\n';
        var1 += '}\n';
        if (arg1 === TextureAtlasLookupMode.field_41) {
            var1 += 'vec3 _uy(float _um, float _uo, float _up, float _ur, float _ut, float _uv, float _uw) {\n';
            var1 += '	float _va = 0.5/_uw;\n';
            var1 += '	vec2 _vb = vec2(1,1);\n';
            var1 += '	vec2 _vc = vec2(_va,_va);\n';
            var1 += '	vec2 _qu = clamp(vec2(_um, _uo), _vc, _vb - _vc);\n';
            var1 += '	float _ve=_ui(_qu,_va*2.0);\n';
            var1 += '	_qu = vec2(_up, _ur) * vec2(_uv,_uv) + _qu * vec2(_uw,_uw);\n';
            var1 += '	float _vg = _ub(_qu)*_ve;\n';
            var1 += '	return vec3(_qu.xy/_ut, _vg);\n';
            var1 += '}\n';
        } else if (arg1 === TextureAtlasLookupMode.field_42) {
            var1 += 'vec3 _uy(float _um, float _uo, float _up, float _ur, float _ut, float _uv, float _uw) {\n';
            var1 += '	vec2 _vb = vec2(1,1);\n';
            var1 += '	vec2 _qu = mod(vec2(_um, _uo), _vb);\n';
            var1 += '	float _ve=_ui(_qu,2.0/_uw);\n';
            var1 += '	_qu = vec2(_up, _ur) * vec2(_uv,_uv) + _qu * vec2(_uw,_uw);\n';
            var1 += '	float _vg = _ub(_qu)*_ve;\n';
            var1 += '	return vec3(_qu.xy/_ut, _vg);\n';
            var1 += '}\n';
        } else {
            var1 += 'varying vec4 _ou;\n';
            var1 += 'vec3 _uy(float _um, float _uo, float _up, float _ur, float _ut, float _uv, float _uw) {\n';
            var1 += '	float _va = 0.5/_uw;\n';
            var1 += '	vec2 _vb = vec2(1,1);\n';
            var1 += '	vec2 _vi = vec2(0.5,0.5);\n';
            var1 += '	vec2 _vk = vec2(2.0,2.0);\n';
            var1 += '	vec2 _vc = vec2(_va,_va);\n';
            var1 += '	vec2 _qu = vec2(_um, _uo);\n';
            var1 += '	vec2 _vm = clamp(_qu, _vc, _vb - _vc);\n';
            var1 += '	vec2 _vo = mod(_qu, _vb);\n';
            var1 += '	vec2 _vp = _qu - _vk * floor(_vi * _qu);\n';
            var1 += '	vec2 _vq = _vb - abs(_vb - _vp);\n';
            var1 += '	_qu = _ou.xy * _vm + _ou.zw * _vo + (_vb - _ou.xy - _ou.zw) * _vq;\n';
            var1 += '	float _ve=_ui(_qu,_va*4.0);\n';
            var1 += '	_qu = vec2(_up, _ur) * vec2(_uv,_uv) + _qu * vec2(_uw,_uw);\n';
            var1 += '	float _vg = _ub(_qu)*_ve;\n';
            var1 += '	return vec3(_qu.xy/_ut, _vg);\n';
            var1 += '}\n';
        }

        if (arg0.isEnabled(EffectType.field_627)) {
            var1 += 'vec4 _vy(vec4 _pw, sampler2D _vz, sampler2D _wb, float _vs, vec3 _vv, vec3 _vx, float _vt) {\n';
        } else {
            var1 += 'vec4 _vy(vec4 _pw, sampler2D _vz, vec3 _vv, float _vt) {\n';
        }
        var1 += '	float _wd=_pw.z;\n';
        var1 += '	float _uw=_pw.w;\n';
        var1 += '	float _we;\n';
        var1 += '	float _uv;\n';
        var1 += '	float _ut;\n';
        if (arg0.isEnabled(EffectType.field_627)) {
            var1 += '	if (_vs>0.5) {\n';
            var1 += '		_we=_vx.x;\n';
            var1 += '		_uv=_vx.y;\n';
            var1 += '		_ut=_vx.z;\n';
            var1 += '	}\n';
            var1 += '	else {\n';
            var1 += '		_we=_vv.x;\n';
            var1 += '		_uv=_vv.y;\n';
            var1 += '		_ut=_vv.z;\n';
            var1 += '	}\n';
        } else {
            var1 += '	_we=_vv.x;\n';
            var1 += '	_uv=_vv.y;\n';
            var1 += '	_ut=_vv.z;\n';
        }
        var1 += '	_wd=floor(_wd+0.5);\n';
        var1 += '	float _wf=mod(_wd,_we);\n';
        var1 += '	float _wh=floor(_wd/_we);\n';
        var1 += '	vec3 _wi=_uy(_pw.s,_pw.t,_wf,_wh,_ut,_uv,_uw);\n\tfloat mipBias=min(-_wi.z*_vt,log2(_uv)-_ub(_wi.xy*_ut));\n';
        if (arg0.isEnabled(EffectType.field_627)) {
            var1 += '	if (_vs>0.5) {\n';
            var1 += '   	return texture2D(_wb,_wi.xy,mipBias);\n';
            var1 += '	} else {\n';
            var1 += '   	return texture2D(_vz,_wi.xy,mipBias);\n';
            var1 += '	}\n';
        } else {
            var1 += '	return texture2D(_vz,_wi.xy,mipBias);\n';
        }
        var1 += '}\n';
        if (arg0.isEnabled(EffectType.field_627)) {
            var1 += 'vec4 _wk(vec4 _pw, sampler2D _vz, sampler2D _wb, float _vs, vec3 _vv, vec3 _vx) { \n';
            var1 += '	return _vy(_pw, _vz, _wb, _vs, _vv, _vx, _ts);\n';
            var1 += '}\n';
        } else {
            var1 += 'vec4 _wk(vec4 _pw, sampler2D _vz, vec3 _vv) {\n';
            var1 += '	return _vy(_pw, _vz, _vv, _ts);\n';
            var1 += '}\n';
        }
        return var1;
    }
}
