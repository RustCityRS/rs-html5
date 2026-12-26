import type { EffectList } from '../../../effects/EffectList';
import { EffectType } from '../../../effects/EffectType';
import { TextureAtlasLookupMode } from './TextureAtlasLookupMode';

// 783 obf: e.dpu.b
// 783 obf: e.dpu
export class TextureAtlasLookup {
    // 783 obf: e.dpu.a
    static #field_7523 = 0.5;

    private constructor() {}

    // 783 obf: e.dpu._cny
    static method_5235(arg0: {
        // 783 obf: e.toFixed
        toFixed: (arg0: number) => unknown;
    }): void {
        TextureAtlasLookup.#field_7523 = arg0 as number;
    }

    // 783 obf: e.dpu._cnz
    static method_5236(): number {
        return TextureAtlasLookup.#field_7523;
    }

    // 783 obf: e.dpu._om
    static getSource(arg0: EffectList, arg1?: number): string {
        let var1 = '\n';
        var1 += '#extension GL_OES_standard_derivatives : enable\n';
        var1 += 'const float _ms=' + TextureAtlasLookup.#field_7523.toFixed(3) + ';\n';
        var1 += 'float _mu(float _mw, float _my, float _mz) {\n';
        var1 += '	return (clamp(_mz,_mw,_my)-_mw)/(_my-_mw);\n';
        var1 += '}\n';
        var1 += 'float _na(vec2 _nc) {\n';
        var1 += '	vec2 _ne = dFdx(_nc);\n';
        var1 += '	vec2 _nf = dFdy(_nc);\n';
        var1 += '	float _ng = max(dot(_ne,_ne),dot(_nf,_nf));\n';
        var1 += '	return 0.5 * log2(_ng);\n';
        var1 += '}\n';
        var1 += 'float _ni(vec2 _nk, float _jz) {\n';
        var1 += '	float _nl=0.0;\n';
        var1 += '	_nl+=1.0-_mu(0.0, _jz, _nk.x);\n';
        var1 += '	_nl+=1.0-_mu(0.0, _jz, _nk.y);\n';
        var1 += '	_nl+=_mu(1.0-_jz, 1.0, _nk.x);\n';
        var1 += '	_nl+=_mu(1.0-_jz, 1.0, _nk.y);\n';
        var1 += '	return 1.0+clamp(_nl,0.0,1.0);\n';
        var1 += '}\n';
        if (arg1 === TextureAtlasLookupMode.CLAMP) {
            var1 += 'vec3 _ny(float _nm, float _no, float _nq, float _ns, float _nu, float _nw, float _nx) {\n';
            var1 += '	float _oa = 0.5/_nx;\n';
            var1 += '	vec2 _oc = vec2(1,1);\n';
            var1 += '	vec2 _od = vec2(_oa,_oa);\n';
            var1 += '	vec2 _nk = clamp(vec2(_nm, _no), _od, _oc - _od);\n';
            var1 += '	float _of=_ni(_nk,_oa*2.0);\n';
            var1 += '	_nk = vec2(_nq, _ns) * vec2(_nw,_nw) + _nk * vec2(_nx,_nx);\n';
            var1 += '	float _og = _na(_nk)*_of;\n';
            var1 += '	return vec3(_nk.xy/_nu, _og);\n';
            var1 += '}\n';
        } else if (arg1 === TextureAtlasLookupMode.REPEAT) {
            var1 += 'vec3 _ny(float _nm, float _no, float _nq, float _ns, float _nu, float _nw, float _nx) {\n';
            var1 += '	vec2 _oc = vec2(1,1);\n';
            var1 += '	vec2 _nk = mod(vec2(_nm, _no), _oc);\n';
            var1 += '	float _of=_ni(_nk,2.0/_nx);\n';
            var1 += '	_nk = vec2(_nq, _ns) * vec2(_nw,_nw) + _nk * vec2(_nx,_nx);\n';
            var1 += '	float _og = _na(_nk)*_of;\n';
            var1 += '	return vec3(_nk.xy/_nu, _og);\n';
            var1 += '}\n';
        } else {
            var1 += 'varying vec4 _oi;\n';
            var1 += 'vec3 _ny(float _nm, float _no, float _nq, float _ns, float _nu, float _nw, float _nx) {\n';
            var1 += '	float _oa = 0.5/_nx;\n';
            var1 += '	vec2 _oc = vec2(1,1);\n';
            var1 += '	vec2 _oj = vec2(0.5,0.5);\n';
            var1 += '	vec2 _ol = vec2(2.0,2.0);\n';
            var1 += '	vec2 _od = vec2(_oa,_oa);\n';
            var1 += '	vec2 _nk = vec2(_nm, _no);\n';
            var1 += '	vec2 _om = clamp(_nk, _od, _oc - _od);\n';
            var1 += '	vec2 _on = mod(_nk, _oc);\n';
            var1 += '	vec2 _oo = _nk - _ol * floor(_oj * _nk);\n';
            var1 += '	vec2 _oq = _oc - abs(_oc - _oo);\n';
            var1 += '	_nk = _oi.xy * _om + _oi.zw * _on + (_oc - _oi.xy - _oi.zw) * _oq;\n';
            var1 += '	float _of=_ni(_nk,_oa*4.0);\n';
            var1 += '	_nk = vec2(_nq, _ns) * vec2(_nw,_nw) + _nk * vec2(_nx,_nx);\n';
            var1 += '	float _og = _na(_nk)*_of;\n';
            var1 += '	return vec3(_nk.xy/_nu, _og);\n';
            var1 += '}\n';
        }

        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += 'vec4 _ox(vec4 _oz, sampler2D _pa, sampler2D _pc, float _or, vec3 _ou, vec3 _ow, float _ot) {\n';
        } else {
            var1 += 'vec4 _ox(vec4 _oz, sampler2D _pa, vec3 _ou, float _ot) {\n';
        }
        var1 += '	float _pe=_oz.z;\n';
        var1 += '	float _nx=_oz.w;\n';
        var1 += '	float _pg;\n';
        var1 += '	float _nw;\n';
        var1 += '	float _nu;\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += '	if (_or>0.5) {\n';
            var1 += '		_pg=_ow.x;\n';
            var1 += '		_nw=_ow.y;\n';
            var1 += '		_nu=_ow.z;\n';
            var1 += '	}\n';
            var1 += '	else {\n';
            var1 += '		_pg=_ou.x;\n';
            var1 += '		_nw=_ou.y;\n';
            var1 += '		_nu=_ou.z;\n';
            var1 += '	}\n';
        } else {
            var1 += '	_pg=_ou.x;\n';
            var1 += '	_nw=_ou.y;\n';
            var1 += '	_nu=_ou.z;\n';
        }
        var1 += '	_pe=floor(_pe+0.5);\n';
        var1 += '	float _ph=mod(_pe,_pg);\n';
        var1 += '	float _pj=floor(_pe/_pg);\n';
        var1 += '	vec3 _pl=_ny(_oz.s,_oz.t,_ph,_pj,_nu,_nw,_nx);\n\tfloat mipBias=min(-_pl.z*_ot,log2(_nw)-_na(_pl.xy*_nu));\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += '	if (_or>0.5) {\n';
            var1 += '   	return texture2D(_pc,_pl.xy,mipBias);\n';
            var1 += '	} else {\n';
            var1 += '   	return texture2D(_pa,_pl.xy,mipBias);\n';
            var1 += '	}\n';
        } else {
            var1 += '	return texture2D(_pa,_pl.xy,mipBias);\n';
        }
        var1 += '}\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += 'vec4 _pn(vec4 _oz, sampler2D _pa, sampler2D _pc, float _or, vec3 _ou, vec3 _ow) { \n';
            var1 += '	return _ox(_oz, _pa, _pc, _or, _ou, _ow, _ms);\n';
            var1 += '}\n';
        } else {
            var1 += 'vec4 _pn(vec4 _oz, sampler2D _pa, vec3 _ou) {\n';
            var1 += '	return _ox(_oz, _pa, _ou, _ms);\n';
            var1 += '}\n';
        }
        return var1;
    }
}
