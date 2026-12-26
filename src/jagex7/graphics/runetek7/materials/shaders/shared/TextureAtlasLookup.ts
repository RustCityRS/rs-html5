import type { EffectList } from '../../../effects/EffectList';
import { EffectType } from '../../../effects/EffectType';
import { TextureAtlasLookupMode } from './TextureAtlasLookupMode';

// 780 obf: bootstrap.vv.b
// 780 obf: bootstrap.vv
export class TextureAtlasLookup {
    // 780 obf: bootstrap.vv.a
    static #field_4214 = 0.5;

    private constructor() {}

    // 780 obf: bootstrap.vv._mnf
    static method_158(arg0: {
        // 780 obf: bootstrap.toFixed
        toFixed: (arg0: number) => unknown;
    }): void {
        TextureAtlasLookup.#field_4214 = arg0 as number;
    }

    // 780 obf: bootstrap.vv._mnh
    static method_159(): number {
        return TextureAtlasLookup.#field_4214;
    }

    // 780 obf: bootstrap.vv._mq
    static getSource(arg0: EffectList, arg1?: number): string {
        let var1 = '\n';
        var1 += '#extension GL_OES_standard_derivatives : enable\n';
        var1 += 'const float _td=' + TextureAtlasLookup.#field_4214.toFixed(3) + ';\n';
        var1 += 'float _tf(float _th, float _tj, float _tl) {\n';
        var1 += '	return (clamp(_tl,_th,_tj)-_th)/(_tj-_th);\n';
        var1 += '}\n';
        var1 += 'float _tn(vec2 _to) {\n';
        var1 += '	vec2 _tp = dFdx(_to);\n';
        var1 += '	vec2 _tr = dFdy(_to);\n';
        var1 += '	float _tt = max(dot(_tp,_tp),dot(_tr,_tr));\n';
        var1 += '	return 0.5 * log2(_tt);\n';
        var1 += '}\n';
        var1 += 'float _tu(vec2 _qn, float _jf) {\n';
        var1 += '	float _tw=0.0;\n';
        var1 += '	_tw+=1.0-_tf(0.0, _jf, _qn.x);\n';
        var1 += '	_tw+=1.0-_tf(0.0, _jf, _qn.y);\n';
        var1 += '	_tw+=_tf(1.0-_jf, 1.0, _qn.x);\n';
        var1 += '	_tw+=_tf(1.0-_jf, 1.0, _qn.y);\n';
        var1 += '	return 1.0+clamp(_tw,0.0,1.0);\n';
        var1 += '}\n';
        if (arg1 === TextureAtlasLookupMode.field_321) {
            var1 += 'vec3 _ui(float _tx, float _tz, float _ua, float _uc, float _ue, float _uf, float _ug) {\n';
            var1 += '	float _uj = 0.5/_ug;\n';
            var1 += '	vec2 _ul = vec2(1,1);\n';
            var1 += '	vec2 _un = vec2(_uj,_uj);\n';
            var1 += '	vec2 _qn = clamp(vec2(_tx, _tz), _un, _ul - _un);\n';
            var1 += '	float _uo=_tu(_qn,_uj*2.0);\n';
            var1 += '	_qn = vec2(_ua, _uc) * vec2(_uf,_uf) + _qn * vec2(_ug,_ug);\n';
            var1 += '	float _up = _tn(_qn)*_uo;\n';
            var1 += '	return vec3(_qn.xy/_ue, _up);\n';
            var1 += '}\n';
        } else if (arg1 === TextureAtlasLookupMode.field_322) {
            var1 += 'vec3 _ui(float _tx, float _tz, float _ua, float _uc, float _ue, float _uf, float _ug) {\n';
            var1 += '	vec2 _ul = vec2(1,1);\n';
            var1 += '	vec2 _qn = mod(vec2(_tx, _tz), _ul);\n';
            var1 += '	float _uo=_tu(_qn,2.0/_ug);\n';
            var1 += '	_qn = vec2(_ua, _uc) * vec2(_uf,_uf) + _qn * vec2(_ug,_ug);\n';
            var1 += '	float _up = _tn(_qn)*_uo;\n';
            var1 += '	return vec3(_qn.xy/_ue, _up);\n';
            var1 += '}\n';
        } else {
            var1 += 'varying vec4 _ol;\n';
            var1 += 'vec3 _ui(float _tx, float _tz, float _ua, float _uc, float _ue, float _uf, float _ug) {\n';
            var1 += '	float _uj = 0.5/_ug;\n';
            var1 += '	vec2 _ul = vec2(1,1);\n';
            var1 += '	vec2 _uq = vec2(0.5,0.5);\n';
            var1 += '	vec2 _ur = vec2(2.0,2.0);\n';
            var1 += '	vec2 _un = vec2(_uj,_uj);\n';
            var1 += '	vec2 _qn = vec2(_tx, _tz);\n';
            var1 += '	vec2 _us = clamp(_qn, _un, _ul - _un);\n';
            var1 += '	vec2 _uu = mod(_qn, _ul);\n';
            var1 += '	vec2 _uv = _qn - _ur * floor(_uq * _qn);\n';
            var1 += '	vec2 _uw = _ul - abs(_ul - _uv);\n';
            var1 += '	_qn = _ol.xy * _us + _ol.zw * _uu + (_ul - _ol.xy - _ol.zw) * _uw;\n';
            var1 += '	float _uo=_tu(_qn,_uj*4.0);\n';
            var1 += '	_qn = vec2(_ua, _uc) * vec2(_uf,_uf) + _qn * vec2(_ug,_ug);\n';
            var1 += '	float _up = _tn(_qn)*_uo;\n';
            var1 += '	return vec3(_qn.xy/_ue, _up);\n';
            var1 += '}\n';
        }

        if (arg0.isEnabled(EffectType.field_289)) {
            var1 += 'vec4 _ve(vec4 _pr, sampler2D _vg, sampler2D _vi, float _uy, vec3 _vc, vec3 _vd, float _va) {\n';
        } else {
            var1 += 'vec4 _ve(vec4 _pr, sampler2D _vg, vec3 _vc, float _va) {\n';
        }
        var1 += '	float _vk=_pr.z;\n';
        var1 += '	float _ug=_pr.w;\n';
        var1 += '	float _vl;\n';
        var1 += '	float _uf;\n';
        var1 += '	float _ue;\n';
        if (arg0.isEnabled(EffectType.field_289)) {
            var1 += '	if (_uy>0.5) {\n';
            var1 += '		_vl=_vd.x;\n';
            var1 += '		_uf=_vd.y;\n';
            var1 += '		_ue=_vd.z;\n';
            var1 += '	}\n';
            var1 += '	else {\n';
            var1 += '		_vl=_vc.x;\n';
            var1 += '		_uf=_vc.y;\n';
            var1 += '		_ue=_vc.z;\n';
            var1 += '	}\n';
        } else {
            var1 += '	_vl=_vc.x;\n';
            var1 += '	_uf=_vc.y;\n';
            var1 += '	_ue=_vc.z;\n';
        }
        var1 += '	_vk=floor(_vk+0.5);\n';
        var1 += '	float _vn=mod(_vk,_vl);\n';
        var1 += '	float _vo=floor(_vk/_vl);\n';
        var1 += '	vec3 _vp=_ui(_pr.s,_pr.t,_vn,_vo,_ue,_uf,_ug);\n\tfloat mipBias=min(-_vp.z*_va,log2(_uf)-_tn(_vp.xy*_ue));\n';
        if (arg0.isEnabled(EffectType.field_289)) {
            var1 += '	if (_uy>0.5) {\n';
            var1 += '   	return texture2D(_vi,_vp.xy,mipBias);\n';
            var1 += '	} else {\n';
            var1 += '   	return texture2D(_vg,_vp.xy,mipBias);\n';
            var1 += '	}\n';
        } else {
            var1 += '	return texture2D(_vg,_vp.xy,mipBias);\n';
        }
        var1 += '}\n';
        if (arg0.isEnabled(EffectType.field_289)) {
            var1 += 'vec4 _vr(vec4 _pr, sampler2D _vg, sampler2D _vi, float _uy, vec3 _vc, vec3 _vd) { \n';
            var1 += '	return _ve(_pr, _vg, _vi, _uy, _vc, _vd, _td);\n';
            var1 += '}\n';
        } else {
            var1 += 'vec4 _vr(vec4 _pr, sampler2D _vg, vec3 _vc) {\n';
            var1 += '	return _ve(_pr, _vg, _vc, _td);\n';
            var1 += '}\n';
        }
        return var1;
    }
}
