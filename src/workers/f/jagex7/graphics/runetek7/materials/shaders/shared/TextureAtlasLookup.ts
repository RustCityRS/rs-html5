import type { EffectList } from '../../../effects/EffectList';
import { EffectType } from '../../../effects/EffectType';
import { TextureAtlasLookupMode } from './TextureAtlasLookupMode';

// 831 obf: f.fmx.b
// 831 obf: f.fmx
export class TextureAtlasLookup {
    // 831 obf: f.fmx.a
    static #field_9464 = 0.5;

    private constructor() {}

    // 831 obf: f.fmx._cny
    static method_6503(arg0: {
        // 831 obf: f.toFixed
        toFixed: (arg0: number) => unknown;
    }): void {
        TextureAtlasLookup.#field_9464 = arg0 as number;
    }

    // 831 obf: f.fmx._cnz
    static method_6504(): number {
        return TextureAtlasLookup.#field_9464;
    }

    // 831 obf: f.fmx._om
    static getSource(arg0: EffectList, arg1?: number): string {
        let var1 = '\n';
        var1 += '#extension GL_OES_standard_derivatives : enable\n';
        var1 += 'const float _mh=' + TextureAtlasLookup.#field_9464.toFixed(3) + ';\n';
        var1 += 'float _mj(float _ml, float _mm, float _mo) {\n';
        var1 += '	return (clamp(_mo,_ml,_mm)-_ml)/(_mm-_ml);\n';
        var1 += '}\n';
        var1 += 'float _mp(vec2 _mr) {\n';
        var1 += '	vec2 _ms = dFdx(_mr);\n';
        var1 += '	vec2 _mt = dFdy(_mr);\n';
        var1 += '	float _mv = max(dot(_ms,_ms),dot(_mt,_mt));\n';
        var1 += '	return 0.5 * log2(_mv);\n';
        var1 += '}\n';
        var1 += 'float _mx(vec2 _mz, float _js) {\n';
        var1 += '	float _nb=0.0;\n';
        var1 += '	_nb+=1.0-_mj(0.0, _js, _mz.x);\n';
        var1 += '	_nb+=1.0-_mj(0.0, _js, _mz.y);\n';
        var1 += '	_nb+=_mj(1.0-_js, 1.0, _mz.x);\n';
        var1 += '	_nb+=_mj(1.0-_js, 1.0, _mz.y);\n';
        var1 += '	return 1.0+clamp(_nb,0.0,1.0);\n';
        var1 += '}\n';
        if (arg1 === TextureAtlasLookupMode.CLAMP) {
            var1 += 'vec3 _nm(float _nd, float _nf, float _nh, float _ni, float _nj, float _nk, float _nl) {\n';
            var1 += '	float _nn = 0.5/_nl;\n';
            var1 += '	vec2 _no = vec2(1,1);\n';
            var1 += '	vec2 _nq = vec2(_nn,_nn);\n';
            var1 += '	vec2 _mz = clamp(vec2(_nd, _nf), _nq, _no - _nq);\n';
            var1 += '	float _ns=_mx(_mz,_nn*2.0);\n';
            var1 += '	_mz = vec2(_nh, _ni) * vec2(_nk,_nk) + _mz * vec2(_nl,_nl);\n';
            var1 += '	float _nt = _mp(_mz)*_ns;\n';
            var1 += '	return vec3(_mz.xy/_nj, _nt);\n';
            var1 += '}\n';
        } else if (arg1 === TextureAtlasLookupMode.REPEAT) {
            var1 += 'vec3 _nm(float _nd, float _nf, float _nh, float _ni, float _nj, float _nk, float _nl) {\n';
            var1 += '	vec2 _no = vec2(1,1);\n';
            var1 += '	vec2 _mz = mod(vec2(_nd, _nf), _no);\n';
            var1 += '	float _ns=_mx(_mz,2.0/_nl);\n';
            var1 += '	_mz = vec2(_nh, _ni) * vec2(_nk,_nk) + _mz * vec2(_nl,_nl);\n';
            var1 += '	float _nt = _mp(_mz)*_ns;\n';
            var1 += '	return vec3(_mz.xy/_nj, _nt);\n';
            var1 += '}\n';
        } else {
            var1 += 'varying vec4 _nu;\n';
            var1 += 'vec3 _nm(float _nd, float _nf, float _nh, float _ni, float _nj, float _nk, float _nl) {\n';
            var1 += '	float _nn = 0.5/_nl;\n';
            var1 += '	vec2 _no = vec2(1,1);\n';
            var1 += '	vec2 _nv = vec2(0.5,0.5);\n';
            var1 += '	vec2 _nx = vec2(2.0,2.0);\n';
            var1 += '	vec2 _nq = vec2(_nn,_nn);\n';
            var1 += '	vec2 _mz = vec2(_nd, _nf);\n';
            var1 += '	vec2 _ny = clamp(_mz, _nq, _no - _nq);\n';
            var1 += '	vec2 _oa = mod(_mz, _no);\n';
            var1 += '	vec2 _oc = _mz - _nx * floor(_nv * _mz);\n';
            var1 += '	vec2 _oe = _no - abs(_no - _oc);\n';
            var1 += '	_mz = _nu.xy * _ny + _nu.zw * _oa + (_no - _nu.xy - _nu.zw) * _oe;\n';
            var1 += '	float _ns=_mx(_mz,_nn*4.0);\n';
            var1 += '	_mz = vec2(_nh, _ni) * vec2(_nk,_nk) + _mz * vec2(_nl,_nl);\n';
            var1 += '	float _nt = _mp(_mz)*_ns;\n';
            var1 += '	return vec3(_mz.xy/_nj, _nt);\n';
            var1 += '}\n';
        }

        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += 'vec4 _om(vec4 _on, sampler2D _oo, sampler2D _op, float _og, vec3 _oj, vec3 _ol, float _oh) {\n';
        } else {
            var1 += 'vec4 _om(vec4 _on, sampler2D _oo, vec3 _oj, float _oh) {\n';
        }
        var1 += '	float _oq=_on.z;\n';
        var1 += '	float _nl=_on.w;\n';
        var1 += '	float _or;\n';
        var1 += '	float _nk;\n';
        var1 += '	float _nj;\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += '	if (_og>0.5) {\n';
            var1 += '		_or=_ol.x;\n';
            var1 += '		_nk=_ol.y;\n';
            var1 += '		_nj=_ol.z;\n';
            var1 += '	}\n';
            var1 += '	else {\n';
            var1 += '		_or=_oj.x;\n';
            var1 += '		_nk=_oj.y;\n';
            var1 += '		_nj=_oj.z;\n';
            var1 += '	}\n';
        } else {
            var1 += '	_or=_oj.x;\n';
            var1 += '	_nk=_oj.y;\n';
            var1 += '	_nj=_oj.z;\n';
        }
        var1 += '	_oq=floor(_oq+0.5);\n';
        var1 += '	float _ot=mod(_oq,_or);\n';
        var1 += '	float _ou=floor(_oq/_or);\n';
        var1 += '	vec3 _ow=_nm(_on.s,_on.t,_ot,_ou,_nj,_nk,_nl);\n\tfloat mipBias=min(-_ow.z*_oh,log2(_nk)-_mp(_ow.xy*_nj));\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += '	if (_og>0.5) {\n';
            var1 += '   	return texture2D(_op,_ow.xy,mipBias);\n';
            var1 += '	} else {\n';
            var1 += '   	return texture2D(_oo,_ow.xy,mipBias);\n';
            var1 += '	}\n';
        } else {
            var1 += '	return texture2D(_oo,_ow.xy,mipBias);\n';
        }
        var1 += '}\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += 'vec4 _oy(vec4 _on, sampler2D _oo, sampler2D _op, float _og, vec3 _oj, vec3 _ol) { \n';
            var1 += '	return _om(_on, _oo, _op, _og, _oj, _ol, _mh);\n';
            var1 += '}\n';
        } else {
            var1 += 'vec4 _oy(vec4 _on, sampler2D _oo, vec3 _oj) {\n';
            var1 += '	return _om(_on, _oo, _oj, _mh);\n';
            var1 += '}\n';
        }
        return var1;
    }
}
