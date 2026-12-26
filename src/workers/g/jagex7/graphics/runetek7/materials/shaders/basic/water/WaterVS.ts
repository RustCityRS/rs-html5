import type { EffectList } from '../../../../effects/EffectList';
import { UnpackUtils } from '../../../../../shaderlib/utils/UnpackUtils';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { LightScatteringEffectShader } from '../../effects/lightscattering/LightScatteringEffectShader';

// 780 obf: g.ftu.a
// 780 obf: g.ftu
export class WaterVS {
    private constructor() {}

    // 780 obf: g.ftu._oi
    static method_6198(): string {
        {
            return '';
        }
    }

    // 780 obf: g.ftu._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'attribute vec4 _gx;\n';
        var1 += 'attribute vec4 _hq;\n';
        var1 += 'attribute vec4 _hs;\n';
        var1 += 'attribute float _ht;\n';
        if (!arg0.isEnabled(EffectType.field_8326) && !arg0.isEnabled(EffectType.field_8321) && !arg0.isEnabled(EffectType.field_8312)) {
            var1 += 'uniform vec3 _ez;\n';
        }
        var1 += 'uniform mat4 _f;\n';
        var1 += 'uniform mat4 _d;\n';
        var1 += 'uniform mat3 _h;\n';
        var1 += 'uniform mat3 _k;\n';
        var1 += 'uniform mat4 _b;\n';
        var1 += 'uniform mat3 _l;\n';
        var1 += 'uniform float _gm;\n';
        var1 += 'uniform float _ew;\n';
        var1 += 'uniform vec4 _fa;\n';
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'uniform mat4 _bh;\n';
            var1 += 'const mat4 _vr=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
        }
        var1 += 'uniform vec2 _fb;\n';
        var1 += 'uniform float _fc;\n';
        var1 += 'uniform float _ft;\n';
        var1 += 'uniform int _fe;\n';
        var1 += 'uniform float _fg;\n';
        var1 += 'uniform float _fn;\n';
        var1 += 'uniform float _fo;\n';
        var1 += 'uniform float _fu;\n';
        var1 += 'uniform float _gj;\n';
        var1 += 'uniform vec4 _fh;\n';
        if (!arg0.isEnabled(EffectType.field_8326) && !arg0.isEnabled(EffectType.field_8321) && !arg0.isEnabled(EffectType.field_8312)) {
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += 'uniform vec3 _n;\n';
                var1 += LightScatteringEffectShader.buildVSUniforms(arg0);
            }
        }
        var1 += 'varying vec4 _sy;\n';
        var1 += 'varying vec4 _jg;\n';
        var1 += 'varying vec3 _ta;\n';
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'varying vec4 _li;\n';
        }
        var1 += 'varying vec4 _lc;\n';
        var1 += 'varying vec4 _tb;\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildVaryings(arg0);
        }
        var1 += 'vec3 _xa(vec4 _vw, float _wz) {\nif (_fc==0.0 || _wz==0.0 || _ft==0.0) return _vw.xyz;\n';
        var1 += 'float _xc=(_vw.x-_fb.x*_ew)*(_fb.x/_wz);\n';
        var1 += 'float _xe=(_vw.z-_fb.y*_ew)*(_fb.y/_wz);\n';
        var1 += 'float _xg=_fc*(_fu>0.0?min((_vw.w/_fu),1.0):step(0.0,_vw.w));\n';
        var1 += 'float _xi=_vw.y+sin((_xc+_xe)/_ft)*_xg;\n';
        var1 += 'return vec3(_vw.x,_xi,_vw.z);\n';
        var1 += '}\n';
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildVSFunctions(arg0);
        }
        var1 += UnpackUtils.getSource(arg0);
        var1 += 'void main(void) {\n';
        var1 += 'vec4 _xk=_gx*vec4(_fg,1.0,_fg,1.0);\n';
        var1 += '_xk.xyz=_l*_xk.xyz+vec3(0.0,_gm,0.0);\n';
        var1 += 'float _wz=length(_fb);\n';
        var1 += 'vec3 _xm=_xa(_xk,_wz);\n';
        var1 += '_lc=_f*vec4(_xm,1.0);\n';
        var1 += 'gl_Position=_b*_d*_lc;\n';
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += '_li=_vr*_bh*_lc;\n';
        }
        var1 += 'vec3 _xn=_xa(vec4(_xk.x-_fg,_hs.z,_xk.z,_hs.w-_gj),_wz);\n';
        var1 += 'vec3 _xo=_xa(vec4(_xk.x+_fg,_hq.z,_xk.z,_hq.w-_gj),_wz);\n';
        var1 += 'vec3 _xp=_xa(vec4(_xk.x,_hs.x,_xk.z-_fg,_hs.y-_gj),_wz);\n';
        var1 += 'vec3 _xq=_xa(vec4(_xk.x,_hq.x,_xk.z+_fg,_hq.y-_gj),_wz);\n';
        var1 += 'float _xs=_xn.y-_xo.y;\n';
        var1 += 'float _xu=_xp.y-_xq.y;\n';
        var1 += 'vec3 _wf=normalize(vec3(_xs,_fg*2.0,_xu));\n';
        var1 += '_ta=_wf;\n';
        var1 += '_jg=vec4(_yq(float(_fe)),1.0);\n';
        var1 += 'float _xv=_xk.w+(_xm.y-_xk.y)-_gj;\n';
        var1 += '_jg.a-=(1.0-min(_xv/_fo,1.0));\n';
        var1 += 'float _xx=smoothstep(0.0,_fn,_ht);\n';
        var1 += '_jg.a*=_xx;\n';
        var1 += '_jg+=_fa;\n';
        var1 += 'vec2 _mz=vec2(_xk.x/(_fh.x*_fh.w),_xk.z/(_fh.x*_fh.w));\n';
        var1 += 'vec3 _xy=_k*vec3(_mz.x+(_ew/_fh.x)*-_fb.x,0.0,_mz.y+(_ew/_fh.x)*-_fb.y);\n';
        var1 += '_tb=vec4(_mz.s,_mz.t,_xy.x,_xy.z);\n';
        var1 += '_lc.w=_xv;\n';
        var1 += '_sy.w=_fa.a+_xx;\n';
        var1 += '_sy.xyz=-_d[3].xyz*mat3(_d);\n';
        if (!arg0.isEnabled(EffectType.field_8326) && !arg0.isEnabled(EffectType.field_8321) && !arg0.isEnabled(EffectType.field_8312)) {
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += 'vec3 _io=_lc.xyz-_sy.xyz;\n';
                var1 += 'ComputeInOutScattering(_io, length(_io), _n, _zt, _zv);\n';
            }
        }
        var1 += '}';
        return var1;
    }

    // 780 obf: g.ftu._oq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.aVertexPosition);
        var1.push(ShaderElement.field_8301);
        var1.push(ShaderElement.field_8302);
        var1.push(ShaderElement.field_8303);
        var1.push(ShaderElement.uCameraPosition);
        var1.push(ShaderElement.uViewMatrix);
        var1.push(ShaderElement.uModelMatrix);
        var1.push(ShaderElement.uProjectionMatrix);
        var1.push(ShaderElement.field_8203);
        var1.push(ShaderElement.field_8205);
        var1.push(ShaderElement.field_8206);
        var1.push(ShaderElement.field_8284);
        var1.push(ShaderElement.field_8262);
        var1.push(ShaderElement.field_8263);
        var1.push(ShaderElement.field_8274);
        var1.push(ShaderElement.field_8264);
        var1.push(ShaderElement.field_8265);
        var1.push(ShaderElement.field_8266);
        var1.push(ShaderElement.field_8269);
        var1.push(ShaderElement.field_8270);
        var1.push(ShaderElement.field_8275);
        var1.push(ShaderElement.field_8282);
        var1.push(ShaderElement.field_8261);
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1.push(ShaderElement.uSunlightViewMatrix);
        }
        if (!arg0.isEnabled(EffectType.field_8326) && !arg0.isEnabled(EffectType.field_8321) && !arg0.isEnabled(EffectType.field_8312)) {
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1.push(ShaderElement.field_8208);
                var1.push(ShaderElement.field_8225);
                var1.push(ShaderElement.field_8226);
                var1.push(ShaderElement.field_8227);
                var1.push(ShaderElement.field_8228);
                var1.push(ShaderElement.field_8229);
            }
        }
        var1.push(ShaderElement.uTime);
        return var1;
    }
}
