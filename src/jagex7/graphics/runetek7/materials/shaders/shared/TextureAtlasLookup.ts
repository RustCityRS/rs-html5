import type { EffectList } from '../../../effects/EffectList';
import { EffectType } from '../../../effects/EffectType';
import { TextureAtlasLookupMode } from './TextureAtlasLookupMode';

// 831 obf: bootstrap.bsd.b
// 831 obf: bootstrap.bsd
export class TextureAtlasLookup {
    // 831 obf: bootstrap.bsd.a
    static #field_4613 = 0.5;

    private constructor() {}

    // 831 obf: bootstrap.bsd._nfu
    static method_345(arg0: {
        // 831 obf: bootstrap.toFixed
        toFixed: (arg0: number) => unknown;
    }): void {
        TextureAtlasLookup.#field_4613 = arg0 as number;
    }

    // 831 obf: bootstrap.bsd._nfv
    static method_346(): number {
        return TextureAtlasLookup.#field_4613;
    }

    // 831 obf: bootstrap.bsd._nv
    static getSource(arg0: EffectList, arg1?: number): string {
        let var1 = '\n';
        var1 += '#extension GL_OES_standard_derivatives : enable\n';
        var1 += 'const float _ua=' + TextureAtlasLookup.#field_4613.toFixed(3) + ';\n';
        var1 += 'float _uc(float _ud, float _uf, float _ug) {\n';
        var1 += '	return (clamp(_ug,_ud,_uf)-_ud)/(_uf-_ud);\n';
        var1 += '}\n';
        var1 += 'float _uh(vec2 _ui) {\n';
        var1 += '	vec2 _uj = dFdx(_ui);\n';
        var1 += '	vec2 _ul = dFdy(_ui);\n';
        var1 += '	float _um = max(dot(_uj,_uj),dot(_ul,_ul));\n';
        var1 += '	return 0.5 * log2(_um);\n';
        var1 += '}\n';
        var1 += 'float _uo(vec2 _re, float _jy) {\n';
        var1 += '	float _up=0.0;\n';
        var1 += '	_up+=1.0-_uc(0.0, _jy, _re.x);\n';
        var1 += '	_up+=1.0-_uc(0.0, _jy, _re.y);\n';
        var1 += '	_up+=_uc(1.0-_jy, 1.0, _re.x);\n';
        var1 += '	_up+=_uc(1.0-_jy, 1.0, _re.y);\n';
        var1 += '	return 1.0+clamp(_up,0.0,1.0);\n';
        var1 += '}\n';
        if (arg1 === TextureAtlasLookupMode.field_929) {
            var1 += 'vec3 _vc(float _uq, float _ur, float _ut, float _uv, float _ux, float _uy, float _va) {\n';
            var1 += '	float _vd = 0.5/_va;\n';
            var1 += '	vec2 _vf = vec2(1,1);\n';
            var1 += '	vec2 _vh = vec2(_vd,_vd);\n';
            var1 += '	vec2 _re = clamp(vec2(_uq, _ur), _vh, _vf - _vh);\n';
            var1 += '	float _vj=_uo(_re,_vd*2.0);\n';
            var1 += '	_re = vec2(_ut, _uv) * vec2(_uy,_uy) + _re * vec2(_va,_va);\n';
            var1 += '	float _vl = _uh(_re)*_vj;\n';
            var1 += '	return vec3(_re.xy/_ux, _vl);\n';
            var1 += '}\n';
        } else if (arg1 === TextureAtlasLookupMode.field_930) {
            var1 += 'vec3 _vc(float _uq, float _ur, float _ut, float _uv, float _ux, float _uy, float _va) {\n';
            var1 += '	vec2 _vf = vec2(1,1);\n';
            var1 += '	vec2 _re = mod(vec2(_uq, _ur), _vf);\n';
            var1 += '	float _vj=_uo(_re,2.0/_va);\n';
            var1 += '	_re = vec2(_ut, _uv) * vec2(_uy,_uy) + _re * vec2(_va,_va);\n';
            var1 += '	float _vl = _uh(_re)*_vj;\n';
            var1 += '	return vec3(_re.xy/_ux, _vl);\n';
            var1 += '}\n';
        } else {
            var1 += 'varying vec4 _pb;\n';
            var1 += 'vec3 _vc(float _uq, float _ur, float _ut, float _uv, float _ux, float _uy, float _va) {\n';
            var1 += '	float _vd = 0.5/_va;\n';
            var1 += '	vec2 _vf = vec2(1,1);\n';
            var1 += '	vec2 _vn = vec2(0.5,0.5);\n';
            var1 += '	vec2 _vo = vec2(2.0,2.0);\n';
            var1 += '	vec2 _vh = vec2(_vd,_vd);\n';
            var1 += '	vec2 _re = vec2(_uq, _ur);\n';
            var1 += '	vec2 _vq = clamp(_re, _vh, _vf - _vh);\n';
            var1 += '	vec2 _vs = mod(_re, _vf);\n';
            var1 += '	vec2 _vu = _re - _vo * floor(_vn * _re);\n';
            var1 += '	vec2 _vv = _vf - abs(_vf - _vu);\n';
            var1 += '	_re = _pb.xy * _vq + _pb.zw * _vs + (_vf - _pb.xy - _pb.zw) * _vv;\n';
            var1 += '	float _vj=_uo(_re,_vd*4.0);\n';
            var1 += '	_re = vec2(_ut, _uv) * vec2(_uy,_uy) + _re * vec2(_va,_va);\n';
            var1 += '	float _vl = _uh(_re)*_vj;\n';
            var1 += '	return vec3(_re.xy/_ux, _vl);\n';
            var1 += '}\n';
        }

        if (arg0.isEnabled(EffectType.field_667)) {
            var1 += 'vec4 _wd(vec4 _qi, sampler2D _we, sampler2D _wg, float _vw, vec3 _wa, vec3 _wb, float _vy) {\n';
        } else {
            var1 += 'vec4 _wd(vec4 _qi, sampler2D _we, vec3 _wa, float _vy) {\n';
        }
        var1 += '	float _wh=_qi.z;\n';
        var1 += '	float _va=_qi.w;\n';
        var1 += '	float _wi;\n';
        var1 += '	float _uy;\n';
        var1 += '	float _ux;\n';
        if (arg0.isEnabled(EffectType.field_667)) {
            var1 += '	if (_vw>0.5) {\n';
            var1 += '		_wi=_wb.x;\n';
            var1 += '		_uy=_wb.y;\n';
            var1 += '		_ux=_wb.z;\n';
            var1 += '	}\n';
            var1 += '	else {\n';
            var1 += '		_wi=_wa.x;\n';
            var1 += '		_uy=_wa.y;\n';
            var1 += '		_ux=_wa.z;\n';
            var1 += '	}\n';
        } else {
            var1 += '	_wi=_wa.x;\n';
            var1 += '	_uy=_wa.y;\n';
            var1 += '	_ux=_wa.z;\n';
        }
        var1 += '	_wh=floor(_wh+0.5);\n';
        var1 += '	float _wj=mod(_wh,_wi);\n';
        var1 += '	float _wk=floor(_wh/_wi);\n';
        var1 += '	vec3 _wl=_vc(_qi.s,_qi.t,_wj,_wk,_ux,_uy,_va);\n\tfloat mipBias=min(-_wl.z*_vy,log2(_uy)-_uh(_wl.xy*_ux));\n';
        if (arg0.isEnabled(EffectType.field_667)) {
            var1 += '	if (_vw>0.5) {\n';
            var1 += '   	return texture2D(_wg,_wl.xy,mipBias);\n';
            var1 += '	} else {\n';
            var1 += '   	return texture2D(_we,_wl.xy,mipBias);\n';
            var1 += '	}\n';
        } else {
            var1 += '	return texture2D(_we,_wl.xy,mipBias);\n';
        }
        var1 += '}\n';
        if (arg0.isEnabled(EffectType.field_667)) {
            var1 += 'vec4 _wm(vec4 _qi, sampler2D _we, sampler2D _wg, float _vw, vec3 _wa, vec3 _wb) { \n';
            var1 += '	return _wd(_qi, _we, _wg, _vw, _wa, _wb, _ua);\n';
            var1 += '}\n';
        } else {
            var1 += 'vec4 _wm(vec4 _qi, sampler2D _we, vec3 _wa) {\n';
            var1 += '	return _wd(_qi, _we, _wa, _ua);\n';
            var1 += '}\n';
        }
        return var1;
    }
}
