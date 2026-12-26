import type { EffectList } from '../../../effects/EffectList';
import { EffectType } from '../../../effects/EffectType';
import { TextureAtlasLookupMode } from './TextureAtlasLookupMode';

// 783 obf: bootstrap.bls.b
// 783 obf: bootstrap.bls
export class TextureAtlasLookup {
    // 783 obf: bootstrap.bls.a
    static #field_4482 = 0.5;

    private constructor() {}

    // 783 obf: bootstrap.bls._mmq
    static method_667(arg0: {
        // 783 obf: bootstrap.toFixed
        toFixed: (arg0: number) => unknown;
    }): void {
        TextureAtlasLookup.#field_4482 = arg0 as number;
    }

    // 783 obf: bootstrap.bls._mms
    static method_668(): number {
        return TextureAtlasLookup.#field_4482;
    }

    // 783 obf: bootstrap.bls._mz
    static getSource(arg0: EffectList, arg1?: number): string {
        let var1 = '\n';
        var1 += '#extension GL_OES_standard_derivatives : enable\n';
        var1 += 'const float _to=' + TextureAtlasLookup.#field_4482.toFixed(3) + ';\n';
        var1 += 'float _tp(float _tr, float _tt, float _tv) {\n';
        var1 += '	return (clamp(_tv,_tr,_tt)-_tr)/(_tt-_tr);\n';
        var1 += '}\n';
        var1 += 'float _tx(vec2 _ty) {\n';
        var1 += '	vec2 _tz = dFdx(_ty);\n';
        var1 += '	vec2 _ub = dFdy(_ty);\n';
        var1 += '	float _uc = max(dot(_tz,_tz),dot(_ub,_ub));\n';
        var1 += '	return 0.5 * log2(_uc);\n';
        var1 += '}\n';
        var1 += 'float _ue(vec2 _qu, float _jn) {\n';
        var1 += '	float _uf=0.0;\n';
        var1 += '	_uf+=1.0-_tp(0.0, _jn, _qu.x);\n';
        var1 += '	_uf+=1.0-_tp(0.0, _jn, _qu.y);\n';
        var1 += '	_uf+=_tp(1.0-_jn, 1.0, _qu.x);\n';
        var1 += '	_uf+=_tp(1.0-_jn, 1.0, _qu.y);\n';
        var1 += '	return 1.0+clamp(_uf,0.0,1.0);\n';
        var1 += '}\n';
        if (arg1 === TextureAtlasLookupMode.field_846) {
            var1 += 'vec3 _us(float _ug, float _ui, float _uj, float _ul, float _um, float _uo, float _uq) {\n';
            var1 += '	float _uu = 0.5/_uq;\n';
            var1 += '	vec2 _uw = vec2(1,1);\n';
            var1 += '	vec2 _ux = vec2(_uu,_uu);\n';
            var1 += '	vec2 _qu = clamp(vec2(_ug, _ui), _ux, _uw - _ux);\n';
            var1 += '	float _uz=_ue(_qu,_uu*2.0);\n';
            var1 += '	_qu = vec2(_uj, _ul) * vec2(_uo,_uo) + _qu * vec2(_uq,_uq);\n';
            var1 += '	float _vb = _tx(_qu)*_uz;\n';
            var1 += '	return vec3(_qu.xy/_um, _vb);\n';
            var1 += '}\n';
        } else if (arg1 === TextureAtlasLookupMode.field_847) {
            var1 += 'vec3 _us(float _ug, float _ui, float _uj, float _ul, float _um, float _uo, float _uq) {\n';
            var1 += '	vec2 _uw = vec2(1,1);\n';
            var1 += '	vec2 _qu = mod(vec2(_ug, _ui), _uw);\n';
            var1 += '	float _uz=_ue(_qu,2.0/_uq);\n';
            var1 += '	_qu = vec2(_uj, _ul) * vec2(_uo,_uo) + _qu * vec2(_uq,_uq);\n';
            var1 += '	float _vb = _tx(_qu)*_uz;\n';
            var1 += '	return vec3(_qu.xy/_um, _vb);\n';
            var1 += '}\n';
        } else {
            var1 += 'varying vec4 _ou;\n';
            var1 += 'vec3 _us(float _ug, float _ui, float _uj, float _ul, float _um, float _uo, float _uq) {\n';
            var1 += '	float _uu = 0.5/_uq;\n';
            var1 += '	vec2 _uw = vec2(1,1);\n';
            var1 += '	vec2 _vc = vec2(0.5,0.5);\n';
            var1 += '	vec2 _ve = vec2(2.0,2.0);\n';
            var1 += '	vec2 _ux = vec2(_uu,_uu);\n';
            var1 += '	vec2 _qu = vec2(_ug, _ui);\n';
            var1 += '	vec2 _vg = clamp(_qu, _ux, _uw - _ux);\n';
            var1 += '	vec2 _vi = mod(_qu, _uw);\n';
            var1 += '	vec2 _vk = _qu - _ve * floor(_vc * _qu);\n';
            var1 += '	vec2 _vm = _uw - abs(_uw - _vk);\n';
            var1 += '	_qu = _ou.xy * _vg + _ou.zw * _vi + (_uw - _ou.xy - _ou.zw) * _vm;\n';
            var1 += '	float _uz=_ue(_qu,_uu*4.0);\n';
            var1 += '	_qu = vec2(_uj, _ul) * vec2(_uo,_uo) + _qu * vec2(_uq,_uq);\n';
            var1 += '	float _vb = _tx(_qu)*_uz;\n';
            var1 += '	return vec3(_qu.xy/_um, _vb);\n';
            var1 += '}\n';
        }

        if (arg0.isEnabled(EffectType.field_401)) {
            var1 += 'vec4 _vt(vec4 _pv, sampler2D _vu, sampler2D _vv, float _vn, vec3 _vq, vec3 _vs, float _vo) {\n';
        } else {
            var1 += 'vec4 _vt(vec4 _pv, sampler2D _vu, vec3 _vq, float _vo) {\n';
        }
        var1 += '	float _vx=_pv.z;\n';
        var1 += '	float _uq=_pv.w;\n';
        var1 += '	float _vz;\n';
        var1 += '	float _uo;\n';
        var1 += '	float _um;\n';
        if (arg0.isEnabled(EffectType.field_401)) {
            var1 += '	if (_vn>0.5) {\n';
            var1 += '		_vz=_vs.x;\n';
            var1 += '		_uo=_vs.y;\n';
            var1 += '		_um=_vs.z;\n';
            var1 += '	}\n';
            var1 += '	else {\n';
            var1 += '		_vz=_vq.x;\n';
            var1 += '		_uo=_vq.y;\n';
            var1 += '		_um=_vq.z;\n';
            var1 += '	}\n';
        } else {
            var1 += '	_vz=_vq.x;\n';
            var1 += '	_uo=_vq.y;\n';
            var1 += '	_um=_vq.z;\n';
        }
        var1 += '	_vx=floor(_vx+0.5);\n';
        var1 += '	float _wb=mod(_vx,_vz);\n';
        var1 += '	float _wd=floor(_vx/_vz);\n';
        var1 += '	vec3 _we=_us(_pv.s,_pv.t,_wb,_wd,_um,_uo,_uq);\n\tfloat mipBias=min(-_we.z*_vo,log2(_uo)-_tx(_we.xy*_um));\n';
        if (arg0.isEnabled(EffectType.field_401)) {
            var1 += '	if (_vn>0.5) {\n';
            var1 += '   	return texture2D(_vv,_we.xy,mipBias);\n';
            var1 += '	} else {\n';
            var1 += '   	return texture2D(_vu,_we.xy,mipBias);\n';
            var1 += '	}\n';
        } else {
            var1 += '	return texture2D(_vu,_we.xy,mipBias);\n';
        }
        var1 += '}\n';
        if (arg0.isEnabled(EffectType.field_401)) {
            var1 += 'vec4 _wf(vec4 _pv, sampler2D _vu, sampler2D _vv, float _vn, vec3 _vq, vec3 _vs) { \n';
            var1 += '	return _vt(_pv, _vu, _vv, _vn, _vq, _vs, _to);\n';
            var1 += '}\n';
        } else {
            var1 += 'vec4 _wf(vec4 _pv, sampler2D _vu, vec3 _vq) {\n';
            var1 += '	return _vt(_pv, _vu, _vq, _to);\n';
            var1 += '}\n';
        }
        return var1;
    }
}
