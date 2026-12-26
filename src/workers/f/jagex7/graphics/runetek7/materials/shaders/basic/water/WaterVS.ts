import type { EffectList } from '../../../../effects/EffectList';
import { UnpackUtils } from '../../../../../shaderlib/utils/UnpackUtils';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { LightScatteringEffectShader } from '../../effects/lightscattering/LightScatteringEffectShader';

// 854 obf: f.dnf.a
// 854 obf: f.dnf
export class WaterVS {
    private constructor() {}

    // 854 obf: f.dnf._oi
    static method_5457(): string {
        {
            return '';
        }
    }

    // 854 obf: f.dnf._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'attribute vec4 _he;\n';
        var1 += 'attribute vec4 _hv;\n';
        var1 += 'attribute vec4 _hx;\n';
        var1 += 'attribute float _hy;\n';
        if (!arg0.isEnabled(EffectType.field_7204) && !arg0.isEnabled(EffectType.field_7199) && !arg0.isEnabled(EffectType._internal_nv)) {
            var1 += 'uniform vec3 _fh;\n';
        }
        var1 += 'uniform mat4 _d;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'uniform mat3 _e;\n';
        var1 += 'uniform mat3 _h;\n';
        var1 += 'uniform mat4 _b;\n';
        var1 += 'uniform mat3 _j;\n';
        var1 += 'uniform float _gu;\n';
        var1 += 'uniform float _fc;\n';
        var1 += 'uniform vec4 _fi;\n';
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'uniform mat4 _bk;\n';
            var1 += 'const mat4 _wm=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
        }
        var1 += 'uniform vec2 _fj;\n';
        var1 += 'uniform float _fk;\n';
        var1 += 'uniform float _gc;\n';
        var1 += 'uniform int _fm;\n';
        var1 += 'uniform float _fn;\n';
        var1 += 'uniform float _fu;\n';
        var1 += 'uniform float _fv;\n';
        var1 += 'uniform float _gd;\n';
        var1 += 'uniform float _gr;\n';
        var1 += 'uniform vec4 _fo;\n';
        if (!arg0.isEnabled(EffectType.field_7204) && !arg0.isEnabled(EffectType.field_7199) && !arg0.isEnabled(EffectType._internal_nv)) {
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += 'uniform vec3 _n;\n';
                var1 += LightScatteringEffectShader.buildVSUniforms(arg0);
            }
        }
        var1 += 'varying vec4 _tq;\n';
        var1 += 'varying vec4 _jn;\n';
        var1 += 'varying vec3 _ts;\n';
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'varying vec4 _lr;\n';
        }
        var1 += 'varying vec4 _lm;\n';
        var1 += 'varying vec4 _tu;\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildVaryings(arg0);
        }
        var1 += 'vec3 _xu(vec4 _ws, float _xs) {\nif (_fk==0.0 || _xs==0.0 || _gc==0.0) return _ws.xyz;\n';
        var1 += 'float _xw=(_ws.x-_fj.x*_fc)*(_fj.x/_xs);\n';
        var1 += 'float _xx=(_ws.z-_fj.y*_fc)*(_fj.y/_xs);\n';
        var1 += 'float _xy=_fk*(_gd>0.0?min((_ws.w/_gd),1.0):step(0.0,_ws.w));\n';
        var1 += 'float _xz=_ws.y+sin((_xw+_xx)/_gc)*_xy;\n';
        var1 += 'return vec3(_ws.x,_xz,_ws.z);\n';
        var1 += '}\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildVSFunctions(arg0);
        }
        var1 += UnpackUtils.getSource(arg0);
        var1 += 'void main(void) {\n';
        var1 += 'vec4 _ya=_he*vec4(_fn,1.0,_fn,1.0);\n';
        var1 += '_ya.xyz=_j*_ya.xyz+vec3(0.0,_gu,0.0);\n';
        var1 += 'float _xs=length(_fj);\n';
        var1 += 'vec3 _yb=_xu(_ya,_xs);\n';
        var1 += '_lm=_d*vec4(_yb,1.0);\n';
        var1 += 'gl_Position=_b*_c*_lm;\n';
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += '_lr=_wm*_bk*_lm;\n';
        }
        var1 += 'vec3 _yc=_xu(vec4(_ya.x-_fn,_hx.z,_ya.z,_hx.w-_gr),_xs);\n';
        var1 += 'vec3 _yd=_xu(vec4(_ya.x+_fn,_hv.z,_ya.z,_hv.w-_gr),_xs);\n';
        var1 += 'vec3 _yf=_xu(vec4(_ya.x,_hx.x,_ya.z-_fn,_hx.y-_gr),_xs);\n';
        var1 += 'vec3 _yh=_xu(vec4(_ya.x,_hv.x,_ya.z+_fn,_hv.y-_gr),_xs);\n';
        var1 += 'float _yi=_yc.y-_yd.y;\n';
        var1 += 'float _yk=_yf.y-_yh.y;\n';
        var1 += 'vec3 _wx=normalize(vec3(_yi,_fn*2.0,_yk));\n';
        var1 += '_ts=_wx;\n';
        var1 += '_jn=vec4(_zg(float(_fm)),1.0);\n';
        var1 += 'float _ym=_ya.w+(_yb.y-_ya.y)-_gr;\n';
        var1 += '_jn.a-=(1.0-min(_ym/_fv,1.0));\n';
        var1 += 'float _yn=smoothstep(0.0,_fu,_hy);\n';
        var1 += '_jn.a*=_yn;\n';
        var1 += '_jn+=_fi;\n';
        var1 += 'vec2 _nk=vec2(_ya.x/(_fo.x*_fo.w),_ya.z/(_fo.x*_fo.w));\n';
        var1 += 'vec3 _yo=_h*vec3(_nk.x+(_fc/_fo.x)*-_fj.x,0.0,_nk.y+(_fc/_fo.x)*-_fj.y);\n';
        var1 += '_tu=vec4(_nk.s,_nk.t,_yo.x,_yo.z);\n';
        var1 += '_lm.w=_ym;\n';
        var1 += '_tq.w=_fi.a+_yn;\n';
        var1 += '_tq.xyz=-_c[3].xyz*mat3(_c);\n';
        if (!arg0.isEnabled(EffectType.field_7204) && !arg0.isEnabled(EffectType.field_7199) && !arg0.isEnabled(EffectType._internal_nv)) {
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += 'vec3 _iv=_lm.xyz-_tq.xyz;\n';
                var1 += 'ComputeInOutScattering(_iv, length(_iv), _n, _bal, _bam);\n';
            }
        }
        var1 += '}';
        return var1;
    }

    // 854 obf: f.dnf._oq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.aVertexPosition);
        var1.push(ShaderElement.field_7313);
        var1.push(ShaderElement.field_7314);
        var1.push(ShaderElement.field_7315);
        var1.push(ShaderElement.uCameraPosition);
        var1.push(ShaderElement.uViewMatrix);
        var1.push(ShaderElement.uModelMatrix);
        var1.push(ShaderElement.uProjectionMatrix);
        var1.push(ShaderElement.field_7216);
        var1.push(ShaderElement.field_7218);
        var1.push(ShaderElement.field_7219);
        var1.push(ShaderElement.field_7296);
        var1.push(ShaderElement.field_7274);
        var1.push(ShaderElement.field_7275);
        var1.push(ShaderElement.field_7286);
        var1.push(ShaderElement.field_7276);
        var1.push(ShaderElement.field_7277);
        var1.push(ShaderElement.field_7278);
        var1.push(ShaderElement.field_7281);
        var1.push(ShaderElement.field_7282);
        var1.push(ShaderElement.field_7287);
        var1.push(ShaderElement.field_7294);
        var1.push(ShaderElement.field_7273);
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1.push(ShaderElement.uSunlightViewMatrix);
        }
        if (!arg0.isEnabled(EffectType.field_7204) && !arg0.isEnabled(EffectType.field_7199) && !arg0.isEnabled(EffectType._internal_nv)) {
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1.push(ShaderElement.field_7221);
                var1.push(ShaderElement.field_7237);
                var1.push(ShaderElement.field_7238);
                var1.push(ShaderElement.field_7239);
                var1.push(ShaderElement.field_7240);
                var1.push(ShaderElement.field_7241);
            }
        }
        var1.push(ShaderElement.uTime);
        return var1;
    }
}
