import type { EffectList } from '../../../effects/EffectList';
import { EffectType } from '../../../effects/EffectType';
import { TextureAtlasLookupMode } from './TextureAtlasLookupMode';

// 789 obf: bootstrap.wj.b
// 789 obf: bootstrap.wj
export class TextureAtlasLookup {
    // 789 obf: bootstrap.wj.a
    static #field_4491 = 0.5;

    private constructor() {}

    // 789 obf: bootstrap.wj._mtg
    static method_466(arg0: {
        // 789 obf: bootstrap.toFixed
        toFixed: (arg0: number) => unknown;
    }): void {
        TextureAtlasLookup.#field_4491 = arg0 as number;
    }

    // 789 obf: bootstrap.wj._mti
    static method_467(): number {
        return TextureAtlasLookup.#field_4491;
    }

    // 789 obf: bootstrap.wj._nf
    static getSource(arg0: EffectList, arg1?: number): string {
        let var1 = '\n';
        var1 += '#extension GL_OES_standard_derivatives : enable\n';
        var1 += 'const float _tu=' + TextureAtlasLookup.#field_4491.toFixed(3) + ';\n';
        var1 += 'float _tv(float _tx, float _tz, float _ua) {\n';
        var1 += '	return (clamp(_ua,_tx,_tz)-_tx)/(_tz-_tx);\n';
        var1 += '}\n';
        var1 += 'float _uc(vec2 _ue) {\n';
        var1 += '	vec2 _ug = dFdx(_ue);\n';
        var1 += '	vec2 _ui = dFdy(_ue);\n';
        var1 += '	float _uj = max(dot(_ug,_ug),dot(_ui,_ui));\n';
        var1 += '	return 0.5 * log2(_uj);\n';
        var1 += '}\n';
        var1 += 'float _uk(vec2 _ra, float _jl) {\n';
        var1 += '	float _ul=0.0;\n';
        var1 += '	_ul+=1.0-_tv(0.0, _jl, _ra.x);\n';
        var1 += '	_ul+=1.0-_tv(0.0, _jl, _ra.y);\n';
        var1 += '	_ul+=_tv(1.0-_jl, 1.0, _ra.x);\n';
        var1 += '	_ul+=_tv(1.0-_jl, 1.0, _ra.y);\n';
        var1 += '	return 1.0+clamp(_ul,0.0,1.0);\n';
        var1 += '}\n';
        if (arg1 === TextureAtlasLookupMode.field_184) {
            var1 += 'vec3 _uw(float _um, float _uo, float _up, float _uq, float _ur, float _ut, float _uu) {\n';
            var1 += '	float _uy = 0.5/_uu;\n';
            var1 += '	vec2 _va = vec2(1,1);\n';
            var1 += '	vec2 _vc = vec2(_uy,_uy);\n';
            var1 += '	vec2 _ra = clamp(vec2(_um, _uo), _vc, _va - _vc);\n';
            var1 += '	float _vd=_uk(_ra,_uy*2.0);\n';
            var1 += '	_ra = vec2(_up, _uq) * vec2(_ut,_ut) + _ra * vec2(_uu,_uu);\n';
            var1 += '	float _vf = _uc(_ra)*_vd;\n';
            var1 += '	return vec3(_ra.xy/_ur, _vf);\n';
            var1 += '}\n';
        } else if (arg1 === TextureAtlasLookupMode.field_185) {
            var1 += 'vec3 _uw(float _um, float _uo, float _up, float _uq, float _ur, float _ut, float _uu) {\n';
            var1 += '	vec2 _va = vec2(1,1);\n';
            var1 += '	vec2 _ra = mod(vec2(_um, _uo), _va);\n';
            var1 += '	float _vd=_uk(_ra,2.0/_uu);\n';
            var1 += '	_ra = vec2(_up, _uq) * vec2(_ut,_ut) + _ra * vec2(_uu,_uu);\n';
            var1 += '	float _vf = _uc(_ra)*_vd;\n';
            var1 += '	return vec3(_ra.xy/_ur, _vf);\n';
            var1 += '}\n';
        } else {
            var1 += 'varying vec4 _ou;\n';
            var1 += 'vec3 _uw(float _um, float _uo, float _up, float _uq, float _ur, float _ut, float _uu) {\n';
            var1 += '	float _uy = 0.5/_uu;\n';
            var1 += '	vec2 _va = vec2(1,1);\n';
            var1 += '	vec2 _vg = vec2(0.5,0.5);\n';
            var1 += '	vec2 _vi = vec2(2.0,2.0);\n';
            var1 += '	vec2 _vc = vec2(_uy,_uy);\n';
            var1 += '	vec2 _ra = vec2(_um, _uo);\n';
            var1 += '	vec2 _vk = clamp(_ra, _vc, _va - _vc);\n';
            var1 += '	vec2 _vm = mod(_ra, _va);\n';
            var1 += '	vec2 _vn = _ra - _vi * floor(_vg * _ra);\n';
            var1 += '	vec2 _vp = _va - abs(_va - _vn);\n';
            var1 += '	_ra = _ou.xy * _vk + _ou.zw * _vm + (_va - _ou.xy - _ou.zw) * _vp;\n';
            var1 += '	float _vd=_uk(_ra,_uy*4.0);\n';
            var1 += '	_ra = vec2(_up, _uq) * vec2(_ut,_ut) + _ra * vec2(_uu,_uu);\n';
            var1 += '	float _vf = _uc(_ra)*_vd;\n';
            var1 += '	return vec3(_ra.xy/_ur, _vf);\n';
            var1 += '}\n';
        }

        if (arg0.isEnabled(EffectType.field_598)) {
            var1 += 'vec4 _vw(vec4 _pz, sampler2D _vy, sampler2D _wa, float _vq, vec3 _vt, vec3 _vu, float _vr) {\n';
        } else {
            var1 += 'vec4 _vw(vec4 _pz, sampler2D _vy, vec3 _vt, float _vr) {\n';
        }
        var1 += '	float _wc=_pz.z;\n';
        var1 += '	float _uu=_pz.w;\n';
        var1 += '	float _we;\n';
        var1 += '	float _ut;\n';
        var1 += '	float _ur;\n';
        if (arg0.isEnabled(EffectType.field_598)) {
            var1 += '	if (_vq>0.5) {\n';
            var1 += '		_we=_vu.x;\n';
            var1 += '		_ut=_vu.y;\n';
            var1 += '		_ur=_vu.z;\n';
            var1 += '	}\n';
            var1 += '	else {\n';
            var1 += '		_we=_vt.x;\n';
            var1 += '		_ut=_vt.y;\n';
            var1 += '		_ur=_vt.z;\n';
            var1 += '	}\n';
        } else {
            var1 += '	_we=_vt.x;\n';
            var1 += '	_ut=_vt.y;\n';
            var1 += '	_ur=_vt.z;\n';
        }
        var1 += '	_wc=floor(_wc+0.5);\n';
        var1 += '	float _wf=mod(_wc,_we);\n';
        var1 += '	float _wh=floor(_wc/_we);\n';
        var1 += '	vec3 _wj=_uw(_pz.s,_pz.t,_wf,_wh,_ur,_ut,_uu);\n\tfloat mipBias=min(-_wj.z*_vr,log2(_ut)-_uc(_wj.xy*_ur));\n';
        if (arg0.isEnabled(EffectType.field_598)) {
            var1 += '	if (_vq>0.5) {\n';
            var1 += '   	return texture2D(_wa,_wj.xy,mipBias);\n';
            var1 += '	} else {\n';
            var1 += '   	return texture2D(_vy,_wj.xy,mipBias);\n';
            var1 += '	}\n';
        } else {
            var1 += '	return texture2D(_vy,_wj.xy,mipBias);\n';
        }
        var1 += '}\n';
        if (arg0.isEnabled(EffectType.field_598)) {
            var1 += 'vec4 _wl(vec4 _pz, sampler2D _vy, sampler2D _wa, float _vq, vec3 _vt, vec3 _vu) { \n';
            var1 += '	return _vw(_pz, _vy, _wa, _vq, _vt, _vu, _tu);\n';
            var1 += '}\n';
        } else {
            var1 += 'vec4 _wl(vec4 _pz, sampler2D _vy, vec3 _vt) {\n';
            var1 += '	return _vw(_pz, _vy, _vt, _tu);\n';
            var1 += '}\n';
        }
        return var1;
    }
}
