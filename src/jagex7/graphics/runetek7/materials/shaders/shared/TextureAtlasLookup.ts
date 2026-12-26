import type { EffectList } from '../../../effects/EffectList';
import { EffectType } from '../../../effects/EffectType';
import { TextureAtlasLookupMode } from './TextureAtlasLookupMode';

// 822 obf: bootstrap.bdy.b
// 822 obf: bootstrap.bdy
export class TextureAtlasLookup {
    // 822 obf: bootstrap.bdy.a
    static #field_4471 = 0.5;

    private constructor() {}

    // 822 obf: bootstrap.bdy._mzk
    static method_271(arg0: {
        // 822 obf: bootstrap.toFixed
        toFixed: (arg0: number) => unknown;
    }): void {
        TextureAtlasLookup.#field_4471 = arg0 as number;
    }

    // 822 obf: bootstrap.bdy._mzl
    static method_272(): number {
        return TextureAtlasLookup.#field_4471;
    }

    // 822 obf: bootstrap.bdy._ng
    static getSource(arg0: EffectList, arg1?: number): string {
        let var1 = '\n';
        var1 += '#extension GL_OES_standard_derivatives : enable\n';
        var1 += 'const float _tf=' + TextureAtlasLookup.#field_4471.toFixed(3) + ';\n';
        var1 += 'float _th(float _tj, float _tk, float _tl) {\n';
        var1 += '	return (clamp(_tl,_tj,_tk)-_tj)/(_tk-_tj);\n';
        var1 += '}\n';
        var1 += 'float _tm(vec2 _to) {\n';
        var1 += '	vec2 _tq = dFdx(_to);\n';
        var1 += '	vec2 _tr = dFdy(_to);\n';
        var1 += '	float _ts = max(dot(_tq,_tq),dot(_tr,_tr));\n';
        var1 += '	return 0.5 * log2(_ts);\n';
        var1 += '}\n';
        var1 += 'float _tt(vec2 _qo, float _jd) {\n';
        var1 += '	float _tv=0.0;\n';
        var1 += '	_tv+=1.0-_th(0.0, _jd, _qo.x);\n';
        var1 += '	_tv+=1.0-_th(0.0, _jd, _qo.y);\n';
        var1 += '	_tv+=_th(1.0-_jd, 1.0, _qo.x);\n';
        var1 += '	_tv+=_th(1.0-_jd, 1.0, _qo.y);\n';
        var1 += '	return 1.0+clamp(_tv,0.0,1.0);\n';
        var1 += '}\n';
        if (arg1 === TextureAtlasLookupMode.field_63) {
            var1 += 'vec3 _uh(float _tw, float _ty, float _tz, float _ub, float _uc, float _ue, float _uf) {\n';
            var1 += '	float _uj = 0.5/_uf;\n';
            var1 += '	vec2 _ul = vec2(1,1);\n';
            var1 += '	vec2 _un = vec2(_uj,_uj);\n';
            var1 += '	vec2 _qo = clamp(vec2(_tw, _ty), _un, _ul - _un);\n';
            var1 += '	float _up=_tt(_qo,_uj*2.0);\n';
            var1 += '	_qo = vec2(_tz, _ub) * vec2(_ue,_ue) + _qo * vec2(_uf,_uf);\n';
            var1 += '	float _uq = _tm(_qo)*_up;\n';
            var1 += '	return vec3(_qo.xy/_uc, _uq);\n';
            var1 += '}\n';
        } else if (arg1 === TextureAtlasLookupMode.field_64) {
            var1 += 'vec3 _uh(float _tw, float _ty, float _tz, float _ub, float _uc, float _ue, float _uf) {\n';
            var1 += '	vec2 _ul = vec2(1,1);\n';
            var1 += '	vec2 _qo = mod(vec2(_tw, _ty), _ul);\n';
            var1 += '	float _up=_tt(_qo,2.0/_uf);\n';
            var1 += '	_qo = vec2(_tz, _ub) * vec2(_ue,_ue) + _qo * vec2(_uf,_uf);\n';
            var1 += '	float _uq = _tm(_qo)*_up;\n';
            var1 += '	return vec3(_qo.xy/_uc, _uq);\n';
            var1 += '}\n';
        } else {
            var1 += 'varying vec4 _ol;\n';
            var1 += 'vec3 _uh(float _tw, float _ty, float _tz, float _ub, float _uc, float _ue, float _uf) {\n';
            var1 += '	float _uj = 0.5/_uf;\n';
            var1 += '	vec2 _ul = vec2(1,1);\n';
            var1 += '	vec2 _ur = vec2(0.5,0.5);\n';
            var1 += '	vec2 _ut = vec2(2.0,2.0);\n';
            var1 += '	vec2 _un = vec2(_uj,_uj);\n';
            var1 += '	vec2 _qo = vec2(_tw, _ty);\n';
            var1 += '	vec2 _uv = clamp(_qo, _un, _ul - _un);\n';
            var1 += '	vec2 _ux = mod(_qo, _ul);\n';
            var1 += '	vec2 _uz = _qo - _ut * floor(_ur * _qo);\n';
            var1 += '	vec2 _vb = _ul - abs(_ul - _uz);\n';
            var1 += '	_qo = _ol.xy * _uv + _ol.zw * _ux + (_ul - _ol.xy - _ol.zw) * _vb;\n';
            var1 += '	float _up=_tt(_qo,_uj*4.0);\n';
            var1 += '	_qo = vec2(_tz, _ub) * vec2(_ue,_ue) + _qo * vec2(_uf,_uf);\n';
            var1 += '	float _uq = _tm(_qo)*_up;\n';
            var1 += '	return vec3(_qo.xy/_uc, _uq);\n';
            var1 += '}\n';
        }

        if (arg0.isEnabled(EffectType.field_125)) {
            var1 += 'vec4 _vj(vec4 _pm, sampler2D _vl, sampler2D _vm, float _vc, vec3 _vf, vec3 _vh, float _vd) {\n';
        } else {
            var1 += 'vec4 _vj(vec4 _pm, sampler2D _vl, vec3 _vf, float _vd) {\n';
        }
        var1 += '	float _vo=_pm.z;\n';
        var1 += '	float _uf=_pm.w;\n';
        var1 += '	float _vq;\n';
        var1 += '	float _ue;\n';
        var1 += '	float _uc;\n';
        if (arg0.isEnabled(EffectType.field_125)) {
            var1 += '	if (_vc>0.5) {\n';
            var1 += '		_vq=_vh.x;\n';
            var1 += '		_ue=_vh.y;\n';
            var1 += '		_uc=_vh.z;\n';
            var1 += '	}\n';
            var1 += '	else {\n';
            var1 += '		_vq=_vf.x;\n';
            var1 += '		_ue=_vf.y;\n';
            var1 += '		_uc=_vf.z;\n';
            var1 += '	}\n';
        } else {
            var1 += '	_vq=_vf.x;\n';
            var1 += '	_ue=_vf.y;\n';
            var1 += '	_uc=_vf.z;\n';
        }
        var1 += '	_vo=floor(_vo+0.5);\n';
        var1 += '	float _vr=mod(_vo,_vq);\n';
        var1 += '	float _vt=floor(_vo/_vq);\n';
        var1 += '	vec3 _vu=_uh(_pm.s,_pm.t,_vr,_vt,_uc,_ue,_uf);\n\tfloat mipBias=min(-_vu.z*_vd,log2(_ue)-_tm(_vu.xy*_uc));\n';
        if (arg0.isEnabled(EffectType.field_125)) {
            var1 += '	if (_vc>0.5) {\n';
            var1 += '   	return texture2D(_vm,_vu.xy,mipBias);\n';
            var1 += '	} else {\n';
            var1 += '   	return texture2D(_vl,_vu.xy,mipBias);\n';
            var1 += '	}\n';
        } else {
            var1 += '	return texture2D(_vl,_vu.xy,mipBias);\n';
        }
        var1 += '}\n';
        if (arg0.isEnabled(EffectType.field_125)) {
            var1 += 'vec4 _vv(vec4 _pm, sampler2D _vl, sampler2D _vm, float _vc, vec3 _vf, vec3 _vh) { \n';
            var1 += '	return _vj(_pm, _vl, _vm, _vc, _vf, _vh, _tf);\n';
            var1 += '}\n';
        } else {
            var1 += 'vec4 _vv(vec4 _pm, sampler2D _vl, vec3 _vf) {\n';
            var1 += '	return _vj(_pm, _vl, _vf, _tf);\n';
            var1 += '}\n';
        }
        return var1;
    }
}
