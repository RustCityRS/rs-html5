// 858 f.dnf, g.ftu, bootstrap.ww (module 27)
import type { ShaderInput } from '../../../../../../hal/render/shaders/GLProgram';
import { UnpackUtils } from '../../../../../shaderlib/utils/UnpackUtils';
import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { LightScatteringEffectShader } from '../../effects/lightscattering/LightScatteringEffectShader';

type WaterEffects = Pick<EffectList, 'isEnabled'>;

function usesCameraUniform(effects: WaterEffects): boolean {
    return !effects.isEnabled(EffectType.member117) && !effects.isEnabled(EffectType.member110) && !effects.isEnabled(EffectType.member96);
}

export class WaterVS {
    static member283(): string {
        return '';
    }

    static getSource(effects: WaterEffects): string {
        const useCamera = usesCameraUniform(effects);
        const shadows = effects.isEnabled(EffectType.SHADOW_MAP);
        const scattering = effects.isEnabled(EffectType.LIGHT_SCATTERING);
        let source = '';
        source += 'precision mediump float;\n';
        source += 'attribute vec4 aVertexPosition;\n';
        source += 'attribute vec4 _if;\n';
        source += 'attribute vec4 _ih;\n';
        source += 'attribute float _ij;\n';
        if (useCamera) {
            source += 'uniform vec3 uCameraPosition;\n';
        }

        source += 'uniform mat4 uModelMatrix;\n';
        source += 'uniform mat4 uViewMatrix;\n';
        source += 'uniform mat3 _f;\n';
        source += 'uniform mat3 _i;\n';
        source += 'uniform mat4 uProjectionMatrix;\n';
        source += 'uniform mat3 _k;\n';
        source += 'uniform float _hb;\n';
        source += 'uniform float uTime;\n';
        source += 'uniform vec4 _fo;\n';
        if (shadows) {
            source += 'uniform mat4 uSunlightViewMatrix;\n';
            source += 'const mat4 _ow=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
        }
        source += 'uniform vec2 _fp;\n';
        source += 'uniform float _fq;\n';
        source += 'uniform float _gh;\n';
        source += 'uniform int _fr;\n';
        source += 'uniform float _ft;\n';
        source += 'uniform float _fy;\n';
        source += 'uniform float _ga;\n';
        source += 'uniform float _gj;\n';
        source += 'uniform float _gy;\n';
        source += 'uniform vec4 _fv;\n';
        if (useCamera && scattering) {
            source += 'uniform vec3 _o;\n';
            source += LightScatteringEffectShader.buildVSUniforms(effects);
        }

        source += 'varying vec4 vPosition;\n';
        source += 'varying vec4 vVertexAlbedo;\n';
        source += 'varying vec3 _wx;\n';
        if (shadows) {
            source += 'varying vec4 _le;\n';
        }
        source += 'varying vec4 vVertexPosition;\n';
        source += 'varying vec4 _wz;\n';
        if (scattering) {
            source += LightScatteringEffectShader.buildVaryings(effects);
        }

        // Still water skips the wave calculation when the amplitude, direction
        // length or wavelength is zero. Clamp the depth divisor for shallow edges.
        source += 'vec3 _bac(vec4 _pd, float _baa) { if (_fq == 0.0 || _baa == 0.0 || _gh == 0.0) return _pd.xyz;\n';
        source += 'float _bad=(_pd.x-_fp.x*uTime)*(_fp.x/_baa);\n';
        source += 'float _baf=(_pd.z-_fp.y*uTime)*(_fp.y/_baa);\n';
        source += 'float _bag=_fq*min((_pd.w/max(_gj, 0.0001)),1.0);\n';
        source += 'float _bah=_pd.y+sin((_bad+_baf)/_gh)*_bag;\n';
        source += 'return vec3(_pd.x,_bah,_pd.z);\n';
        source += '}\n';
        if (scattering) {
            source += LightScatteringEffectShader.buildVSFunctions(effects);
        }
        source += UnpackUtils.getSource(effects);

        source += 'void main(void) {\n';
        source += 'vec4 _baj=aVertexPosition*vec4(_ft,1.0,_ft,1.0);\n';
        source += '_baj.xyz=_k*_baj.xyz+vec3(0.0,_hb,0.0);\n';
        source += 'float _baa=length(_fp);\n';
        source += 'vec3 _bak=_bac(_baj,_baa);\n';
        source += 'vVertexPosition=uModelMatrix*vec4(_bak,1.0);\n';
        source += 'gl_Position=uProjectionMatrix*uViewMatrix*vVertexPosition;\n';
        if (shadows) {
            source += '_le=_ow*uSunlightViewMatrix*vVertexPosition;\n';
        }

        // Sample four neighbouring wave heights to reconstruct the surface normal.
        source += 'vec3 _bal=_bac(vec4(_baj.x-_ft,_ih.z,_baj.z,_ih.w-_gy),_baa);\n';
        source += 'vec3 _ban=_bac(vec4(_baj.x+_ft,_if.z,_baj.z,_if.w-_gy),_baa);\n';
        source += 'vec3 _bap=_bac(vec4(_baj.x,_ih.x,_baj.z-_ft,_ih.y-_gy),_baa);\n';
        source += 'vec3 _baq=_bac(vec4(_baj.x,_if.x,_baj.z+_ft,_if.y-_gy),_baa);\n';
        source += 'float _bas=_bal.y-_ban.y;\n';
        source += 'float _bau=_bap.y-_baq.y;\n';
        source += 'vec3 _pl=normalize(vec3(_bas,_ft*2.0,_bau));\n';
        source += '_wx=_pl;\n';

        source += 'vVertexAlbedo=vec4(ColourUnpack(float(_fr)),1.0);\n';
        source += 'float _baw=_baj.w+(_bak.y-_baj.y)-_gy;\n';
        source += 'vVertexAlbedo.a-=(1.0-min(_baw/_ga,1.0));\n';
        source += 'float _bay=smoothstep(0.0,_fy,_ij);\n';
        source += 'vVertexAlbedo.a*=_bay;\n';
        source += 'vVertexAlbedo+=_fo;\n';

        source += 'vec2 uv=vec2(_baj.x/(_fv.x*_fv.w),_baj.z/(_fv.x*_fv.w));\n';
        source += 'vec3 _bba=_i*vec3(uv.x+(uTime/_fv.x)*-_fp.x,0.0,uv.y+(uTime/_fv.x)*-_fp.y);\n';
        source += '_wz=vec4(uv.s,uv.t,_bba.x,_bba.z);\n';
        source += 'vVertexPosition.w=_baw;\n';
        source += 'vPosition.w=_fo.a+_bay;\n';
        source += 'vPosition.xyz=-uViewMatrix[3].xyz*mat3(uViewMatrix);\n';
        if (useCamera && scattering) {
            source += 'vec3 fragDirection=vVertexPosition.xyz-vPosition.xyz;\n';
            source += 'ComputeInOutScattering(fragDirection, length(fragDirection), _o, vOutScattering, vInScattering);\n';
        }
        source += '}';
        return source;
    }

    static getShaderConstants(effects: WaterEffects): ShaderInput[] {
        const inputs: ShaderInput[] = [
            ShaderElement.aVertexPosition,
            ShaderElement.member275,
            ShaderElement.member276,
            ShaderElement.member277,
            ShaderElement.uCameraPosition,
            ShaderElement.uViewMatrix,
            ShaderElement.uModelMatrix,
            ShaderElement.uProjectionMatrix,
            ShaderElement.member145,
            ShaderElement.member147,
            ShaderElement.member148,
            ShaderElement.member255,
            ShaderElement.member231,
            ShaderElement.member232,
            ShaderElement.member243,
            ShaderElement.member233,
            ShaderElement.member234,
            ShaderElement.member235,
            ShaderElement.member238,
            ShaderElement.member239,
            ShaderElement.member244,
            ShaderElement.member253,
            ShaderElement.member230
        ];
        if (effects.isEnabled(EffectType.SHADOW_MAP)) {
            inputs.push(ShaderElement.uSunlightViewMatrix);
        }
        if (usesCameraUniform(effects) && effects.isEnabled(EffectType.LIGHT_SCATTERING)) {
            inputs.push(
                ShaderElement.member150,
                ShaderElement.member182,
                ShaderElement.member183,
                ShaderElement.member184,
                ShaderElement.member185,
                ShaderElement.member186
            );
        }
        inputs.push(ShaderElement.uTime);
        return inputs;
    }
}
