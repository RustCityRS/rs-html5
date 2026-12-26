import type { EffectList } from '../../../effects/EffectList';
import { EffectType } from '../../../effects/EffectType';
import { TextureAtlasLookupMode } from './TextureAtlasLookupMode';

// 854 obf: bootstrap.kt.b
// 854 obf: bootstrap.kt
export class TextureAtlasLookup {
    // 854 obf: bootstrap.kt.a
    static #field_4415 = 0.5;

    private constructor() {}

    // 854 obf: bootstrap.kt._nep
    static method_243(arg0: {
        // 854 obf: bootstrap.toFixed
        toFixed: (arg0: number) => unknown;
    }): void {
        TextureAtlasLookup.#field_4415 = arg0 as number;
    }

    // 854 obf: bootstrap.kt._neq
    static method_244(): number {
        return TextureAtlasLookup.#field_4415;
    }

    // 854 obf: bootstrap.kt._no
    static getSource(arg0: EffectList, arg1?: number): string {
        let var1 = '\n';
        var1 += '#extension GL_OES_standard_derivatives : enable\n';
        var1 += 'const float _tz=' + TextureAtlasLookup.#field_4415.toFixed(3) + ';\n';
        var1 += 'float _ua(float _ub, float _uc, float _ud) {\n';
        var1 += '	return (clamp(_ud,_ub,_uc)-_ub)/(_uc-_ub);\n';
        var1 += '}\n';
        var1 += 'float _ue(vec2 _uf) {\n';
        var1 += '	vec2 _uh = dFdx(_uf);\n';
        var1 += '	vec2 _uj = dFdy(_uf);\n';
        var1 += '	float _ul = max(dot(_uh,_uh),dot(_uj,_uj));\n';
        var1 += '	return 0.5 * log2(_ul);\n';
        var1 += '}\n';
        var1 += 'float _un(vec2 _qx, float _jo) {\n';
        var1 += '	float _uo=0.0;\n';
        var1 += '	_uo+=1.0-_ua(0.0, _jo, _qx.x);\n';
        var1 += '	_uo+=1.0-_ua(0.0, _jo, _qx.y);\n';
        var1 += '	_uo+=_ua(1.0-_jo, 1.0, _qx.x);\n';
        var1 += '	_uo+=_ua(1.0-_jo, 1.0, _qx.y);\n';
        var1 += '	return 1.0+clamp(_uo,0.0,1.0);\n';
        var1 += '}\n';
        if (arg1 === TextureAtlasLookupMode.field_338) {
            var1 += 'vec3 _vc(float _uq, float _us, float _ut, float _uv, float _ux, float _uy, float _va) {\n';
            var1 += '	float _vd = 0.5/_va;\n';
            var1 += '	vec2 _vf = vec2(1,1);\n';
            var1 += '	vec2 _vh = vec2(_vd,_vd);\n';
            var1 += '	vec2 _qx = clamp(vec2(_uq, _us), _vh, _vf - _vh);\n';
            var1 += '	float _vi=_un(_qx,_vd*2.0);\n';
            var1 += '	_qx = vec2(_ut, _uv) * vec2(_uy,_uy) + _qx * vec2(_va,_va);\n';
            var1 += '	float _vk = _ue(_qx)*_vi;\n';
            var1 += '	return vec3(_qx.xy/_ux, _vk);\n';
            var1 += '}\n';
        } else if (arg1 === TextureAtlasLookupMode.field_339) {
            var1 += 'vec3 _vc(float _uq, float _us, float _ut, float _uv, float _ux, float _uy, float _va) {\n';
            var1 += '	vec2 _vf = vec2(1,1);\n';
            var1 += '	vec2 _qx = mod(vec2(_uq, _us), _vf);\n';
            var1 += '	float _vi=_un(_qx,2.0/_va);\n';
            var1 += '	_qx = vec2(_ut, _uv) * vec2(_uy,_uy) + _qx * vec2(_va,_va);\n';
            var1 += '	float _vk = _ue(_qx)*_vi;\n';
            var1 += '	return vec3(_qx.xy/_ux, _vk);\n';
            var1 += '}\n';
        } else {
            var1 += 'varying vec4 _oq;\n';
            var1 += 'vec3 _vc(float _uq, float _us, float _ut, float _uv, float _ux, float _uy, float _va) {\n';
            var1 += '	float _vd = 0.5/_va;\n';
            var1 += '	vec2 _vf = vec2(1,1);\n';
            var1 += '	vec2 _vm = vec2(0.5,0.5);\n';
            var1 += '	vec2 _vn = vec2(2.0,2.0);\n';
            var1 += '	vec2 _vh = vec2(_vd,_vd);\n';
            var1 += '	vec2 _qx = vec2(_uq, _us);\n';
            var1 += '	vec2 _vo = clamp(_qx, _vh, _vf - _vh);\n';
            var1 += '	vec2 _vp = mod(_qx, _vf);\n';
            var1 += '	vec2 _vq = _qx - _vn * floor(_vm * _qx);\n';
            var1 += '	vec2 _vs = _vf - abs(_vf - _vq);\n';
            var1 += '	_qx = _oq.xy * _vo + _oq.zw * _vp + (_vf - _oq.xy - _oq.zw) * _vs;\n';
            var1 += '	float _vi=_un(_qx,_vd*4.0);\n';
            var1 += '	_qx = vec2(_ut, _uv) * vec2(_uy,_uy) + _qx * vec2(_va,_va);\n';
            var1 += '	float _vk = _ue(_qx)*_vi;\n';
            var1 += '	return vec3(_qx.xy/_ux, _vk);\n';
            var1 += '}\n';
        }

        if (arg0.isEnabled(EffectType.field_310)) {
            var1 += 'vec4 _vz(vec4 _pw, sampler2D _wb, sampler2D _wc, float _vt, vec3 _vw, vec3 _vx, float _vu) {\n';
        } else {
            var1 += 'vec4 _vz(vec4 _pw, sampler2D _wb, vec3 _vw, float _vu) {\n';
        }
        var1 += '	float _we=_pw.z;\n';
        var1 += '	float _va=_pw.w;\n';
        var1 += '	float _wg;\n';
        var1 += '	float _uy;\n';
        var1 += '	float _ux;\n';
        if (arg0.isEnabled(EffectType.field_310)) {
            var1 += '	if (_vt>0.5) {\n';
            var1 += '		_wg=_vx.x;\n';
            var1 += '		_uy=_vx.y;\n';
            var1 += '		_ux=_vx.z;\n';
            var1 += '	}\n';
            var1 += '	else {\n';
            var1 += '		_wg=_vw.x;\n';
            var1 += '		_uy=_vw.y;\n';
            var1 += '		_ux=_vw.z;\n';
            var1 += '	}\n';
        } else {
            var1 += '	_wg=_vw.x;\n';
            var1 += '	_uy=_vw.y;\n';
            var1 += '	_ux=_vw.z;\n';
        }
        var1 += '	_we=floor(_we+0.5);\n';
        var1 += '	float _wi=mod(_we,_wg);\n';
        var1 += '	float _wj=floor(_we/_wg);\n';
        var1 += '	vec3 _wl=_vc(_pw.s,_pw.t,_wi,_wj,_ux,_uy,_va);\n\tfloat mipBias=min(-_wl.z*_vu,log2(_uy)-_ue(_wl.xy*_ux));\n';
        if (arg0.isEnabled(EffectType.field_310)) {
            var1 += '	if (_vt>0.5) {\n';
            var1 += '   	return texture2D(_wc,_wl.xy,mipBias);\n';
            var1 += '	} else {\n';
            var1 += '   	return texture2D(_wb,_wl.xy,mipBias);\n';
            var1 += '	}\n';
        } else {
            var1 += '	return texture2D(_wb,_wl.xy,mipBias);\n';
        }
        var1 += '}\n';
        if (arg0.isEnabled(EffectType.field_310)) {
            var1 += 'vec4 _wn(vec4 _pw, sampler2D _wb, sampler2D _wc, float _vt, vec3 _vw, vec3 _vx) { \n';
            var1 += '	return _vz(_pw, _wb, _wc, _vt, _vw, _vx, _tz);\n';
            var1 += '}\n';
        } else {
            var1 += 'vec4 _wn(vec4 _pw, sampler2D _wb, vec3 _vw) {\n';
            var1 += '	return _vz(_pw, _wb, _vw, _tz);\n';
            var1 += '}\n';
        }
        return var1;
    }
}
