import type { EffectList } from '../../../effects/EffectList';
import { EffectType } from '../../../effects/EffectType';
import { TextureAtlasLookupMode } from './TextureAtlasLookupMode';

// 858 obf: bootstrap.bvt.b
// 858 obf: bootstrap.bvt
export class TextureAtlasLookup {
    // 858 obf: bootstrap.bvt.a
    static #field_2728 = 0.5;

    private constructor() {}

    // 858 obf: bootstrap.bvt._nee
    static method_132(arg0: {
        // 858 obf: bootstrap.toFixed
        toFixed: (arg0: number) => unknown;
    }): void {
        TextureAtlasLookup.#field_2728 = arg0 as number;
    }

    // 858 obf: bootstrap.bvt._nef
    static method_133(): number {
        return TextureAtlasLookup.#field_2728;
    }

    // 858 obf: bootstrap.bvt._nc
    static getSource(arg0: EffectList, arg1?: number): string {
        let var1 = '\n';
        var1 += '#extension GL_OES_standard_derivatives : enable\n';
        var1 += 'const float _tt=' + TextureAtlasLookup.#field_2728.toFixed(3) + ';\n';
        var1 += 'float _tv(float _tx, float _tz, float _ua) {\n';
        var1 += '	return (clamp(_ua,_tx,_tz)-_tx)/(_tz-_tx);\n';
        var1 += '}\n';
        var1 += 'float _ub(vec2 _uc) {\n';
        var1 += '	vec2 _ue = dFdx(_uc);\n';
        var1 += '	vec2 _ug = dFdy(_uc);\n';
        var1 += '	float _ui = max(dot(_ue,_ue),dot(_ug,_ug));\n';
        var1 += '	return 0.5 * log2(_ui);\n';
        var1 += '}\n';
        var1 += 'float _uk(vec2 _qy, float _jx) {\n';
        var1 += '	float _ul=0.0;\n';
        var1 += '	_ul+=1.0-_tv(0.0, _jx, _qy.x);\n';
        var1 += '	_ul+=1.0-_tv(0.0, _jx, _qy.y);\n';
        var1 += '	_ul+=_tv(1.0-_jx, 1.0, _qy.x);\n';
        var1 += '	_ul+=_tv(1.0-_jx, 1.0, _qy.y);\n';
        var1 += '	return 1.0+clamp(_ul,0.0,1.0);\n';
        var1 += '}\n';
        if (arg1 === TextureAtlasLookupMode.CLAMP) {
            var1 += 'vec3 _ut(float _um, float _un, float _uo, float _up, float _uq, float _ur, float _us) {\n';
            var1 += '	float _uv = 0.5/_us;\n';
            var1 += '	vec2 _uw = vec2(1,1);\n';
            var1 += '	vec2 _ux = vec2(_uv,_uv);\n';
            var1 += '	vec2 _qy = clamp(vec2(_um, _un), _ux, _uw - _ux);\n';
            var1 += '	float _uy=_uk(_qy,_uv*2.0);\n';
            var1 += '	_qy = vec2(_uo, _up) * vec2(_ur,_ur) + _qy * vec2(_us,_us);\n';
            var1 += '	float _uz = _ub(_qy)*_uy;\n';
            var1 += '	return vec3(_qy.xy/_uq, _uz);\n';
            var1 += '}\n';
        } else if (arg1 === TextureAtlasLookupMode.REPEAT) {
            var1 += 'vec3 _ut(float _um, float _un, float _uo, float _up, float _uq, float _ur, float _us) {\n';
            var1 += '	vec2 _uw = vec2(1,1);\n';
            var1 += '	vec2 _qy = mod(vec2(_um, _un), _uw);\n';
            var1 += '	float _uy=_uk(_qy,2.0/_us);\n';
            var1 += '	_qy = vec2(_uo, _up) * vec2(_ur,_ur) + _qy * vec2(_us,_us);\n';
            var1 += '	float _uz = _ub(_qy)*_uy;\n';
            var1 += '	return vec3(_qy.xy/_uq, _uz);\n';
            var1 += '}\n';
        } else {
            var1 += 'varying vec4 _ox;\n';
            var1 += 'vec3 _ut(float _um, float _un, float _uo, float _up, float _uq, float _ur, float _us) {\n';
            var1 += '	float _uv = 0.5/_us;\n';
            var1 += '	vec2 _uw = vec2(1,1);\n';
            var1 += '	vec2 _va = vec2(0.5,0.5);\n';
            var1 += '	vec2 _vb = vec2(2.0,2.0);\n';
            var1 += '	vec2 _ux = vec2(_uv,_uv);\n';
            var1 += '	vec2 _qy = vec2(_um, _un);\n';
            var1 += '	vec2 _vc = clamp(_qy, _ux, _uw - _ux);\n';
            var1 += '	vec2 _vd = mod(_qy, _uw);\n';
            var1 += '	vec2 _vf = _qy - _vb * floor(_va * _qy);\n';
            var1 += '	vec2 _vh = _uw - abs(_uw - _vf);\n';
            var1 += '	_qy = _ox.xy * _vc + _ox.zw * _vd + (_uw - _ox.xy - _ox.zw) * _vh;\n';
            var1 += '	float _uy=_uk(_qy,_uv*4.0);\n';
            var1 += '	_qy = vec2(_uo, _up) * vec2(_ur,_ur) + _qy * vec2(_us,_us);\n';
            var1 += '	float _uz = _ub(_qy)*_uy;\n';
            var1 += '	return vec3(_qy.xy/_uq, _uz);\n';
            var1 += '}\n';
        }

        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += 'vec4 _vp(vec4 _pz, sampler2D _vr, sampler2D _vt, float _vi, vec3 _vm, vec3 _vo, float _vk) {\n';
        } else {
            var1 += 'vec4 _vp(vec4 _pz, sampler2D _vr, vec3 _vm, float _vk) {\n';
        }
        var1 += '	float _vu=_pz.z;\n';
        var1 += '	float _us=_pz.w;\n';
        var1 += '	float _vv;\n';
        var1 += '	float _ur;\n';
        var1 += '	float _uq;\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += '	if (_vi>0.5) {\n';
            var1 += '		_vv=_vo.x;\n';
            var1 += '		_ur=_vo.y;\n';
            var1 += '		_uq=_vo.z;\n';
            var1 += '	}\n';
            var1 += '	else {\n';
            var1 += '		_vv=_vm.x;\n';
            var1 += '		_ur=_vm.y;\n';
            var1 += '		_uq=_vm.z;\n';
            var1 += '	}\n';
        } else {
            var1 += '	_vv=_vm.x;\n';
            var1 += '	_ur=_vm.y;\n';
            var1 += '	_uq=_vm.z;\n';
        }
        var1 += '	_vu=floor(_vu+0.5);\n';
        var1 += '	float _vx=mod(_vu,_vv);\n';
        var1 += '	float _vz=floor(_vu/_vv);\n';
        var1 += '	vec3 _wa=_ut(_pz.s,_pz.t,_vx,_vz,_uq,_ur,_us);\n\tfloat mipBias=min(-_wa.z*_vk,log2(_ur)-_ub(_wa.xy*_uq));\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += '	if (_vi>0.5) {\n';
            var1 += '   	return texture2D(_vt,_wa.xy,mipBias);\n';
            var1 += '	} else {\n';
            var1 += '   	return texture2D(_vr,_wa.xy,mipBias);\n';
            var1 += '	}\n';
        } else {
            var1 += '	return texture2D(_vr,_wa.xy,mipBias);\n';
        }
        var1 += '}\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += 'vec4 _wc(vec4 _pz, sampler2D _vr, sampler2D _vt, float _vi, vec3 _vm, vec3 _vo) { \n';
            var1 += '	return _vp(_pz, _vr, _vt, _vi, _vm, _vo, _tt);\n';
            var1 += '}\n';
        } else {
            var1 += 'vec4 _wc(vec4 _pz, sampler2D _vr, vec3 _vm) {\n';
            var1 += '	return _vp(_pz, _vr, _vm, _tt);\n';
            var1 += '}\n';
        }
        return var1;
    }
}
