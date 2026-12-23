// 858 f.eei, g.fab, bootstrap.ga (module 51)
import type { ShaderInput } from '../../../../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../../../../effects/EffectList';
import { EffectType } from '../../../../../effects/EffectType';
import { AnimationConstants } from '../../../../../animation/AnimationConstants';
import { LightScatteringEffectShader } from '../../../effects/lightscattering/LightScatteringEffectShader';
import { ShaderElement } from '../../../ShaderElement';

export class ModelGeometryVS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        let c = '';
        c += 'precision mediump float;\n';
        c += 'attribute vec3 aVertexPosition;\n';
        if (b.isEnabled(EffectType.member109)) {
            c += 'attribute vec4 _ho;\n';
        }
        if (
            b.isEnabled(EffectType.member96) ||
            (!b.isEnabled(EffectType.member117) &&
                !b.isEnabled(EffectType.member110) &&
                (b.isEnabled(EffectType.member88) || b.isEnabled(EffectType.member89) || b.isEnabled(EffectType.ENVIRONMENT_CUBE)))
        ) {
            c += 'attribute vec2 _hn;\n';
        }
        if (
            !b.isEnabled(EffectType.member117) &&
            !b.isEnabled(EffectType.member110) &&
            !b.isEnabled(EffectType.member96) &&
            b.isEnabled(EffectType.member89) &&
            b.isEnabled(EffectType.SPECULAR_LIGHTING)
        ) {
            c += 'attribute float _io;\n';
        }
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            c += 'attribute vec2 _hv;\n';
            c += 'attribute vec4 _hx;\n';
            c += 'attribute vec4 _in;\n';
        }
        if (b.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || b.isEnabled(EffectType.member104)) {
            c += 'attribute vec4 _hq;\n';
        }
        if (!b.isEnabled(EffectType.member117) && !b.isEnabled(EffectType.member110) && !b.isEnabled(EffectType.member96)) {
            c += 'uniform vec3 uCameraPosition;\n';
        }
        c += 'uniform mat4 uModelMatrix;\n';
        c += 'uniform mat4 uViewMatrix;\n';
        c += 'uniform mat4 uProjectionMatrix;\n';
        if (
            b.isEnabled(EffectType.member96) ||
            (!b.isEnabled(EffectType.member117) &&
                !b.isEnabled(EffectType.member110) &&
                (b.isEnabled(EffectType.member88) || b.isEnabled(EffectType.member89) || b.isEnabled(EffectType.ENVIRONMENT_CUBE)))
        ) {
            c += 'uniform mat3 _f;\n';
        }
        if (!b.isEnabled(EffectType.member117) && !b.isEnabled(EffectType.member110) && !b.isEnabled(EffectType.member96)) {
            if (b.isEnabled(EffectType.LIGHT_SCATTERING) || b.isEnabled(EffectType.member88)) {
                c += 'uniform vec3 _o;\n';
            }
            if (b.isEnabled(EffectType.member88) && !b.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                c += 'uniform vec3 _m;\n';
                c += 'uniform vec3 _p;\n';
                c += 'uniform vec3 _r;\n';
            }
        }
        if (b.isEnabled(EffectType.member109)) {
            c += 'uniform vec4 _fo;\n';
        }
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            c += 'uniform float _be;\n';
        }
        if (b.isEnabled(EffectType.member104)) {
            c += 'uniform vec4 uBoneTransforms[' + 3 * AnimationConstants.MAX_BONECOUNT + '];\n';
            if (b.isEnabled(EffectType.member109)) {
                c += 'uniform vec4 uLabelDeltas[' + AnimationConstants.MAX_LABELCOUNT + '];\n';
            }
        }
        if (
            !b.isEnabled(EffectType.member117) &&
            !b.isEnabled(EffectType.member110) &&
            !b.isEnabled(EffectType.member96) &&
            b.isEnabled(EffectType.SHADOW_MAP)
        ) {
            c += 'uniform mat4 uSunlightViewMatrix;\n';
            c += 'const mat4 _ow=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
        }
        if (b.isEnabled(EffectType.member106)) {
            c += 'uniform float _es;\n';
        }
        if (b.isEnabled(EffectType.LIGHT_SCATTERING)) {
            c += LightScatteringEffectShader.buildVSUniforms(b);
        }
        if (
            !b.isEnabled(EffectType.member117) &&
            !b.isEnabled(EffectType.member110) &&
            !b.isEnabled(EffectType.member96) &&
            (b.isEnabled(EffectType.POINT_LIGHTING) || b.isEnabled(EffectType.member101))
        ) {
            c += 'varying vec4 vVertexPosition;\n';
        }
        if (b.isEnabled(EffectType.member109)) {
            c += 'varying vec4 vVertexAlbedo;\n';
        }
        let d = false;
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            c += 'varying vec4 vTextureMeta;\n';
            c += 'varying vec4 vSamplerWrap;\n';
            if (b.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                d = true;
            }
        }
        if (b.isEnabled(EffectType.member96)) {
            c += 'varying vec4 _lc;\n';
        } else if (
            !b.isEnabled(EffectType.member117) &&
            !b.isEnabled(EffectType.member110) &&
            (b.isEnabled(EffectType.member89) || b.isEnabled(EffectType.ENVIRONMENT_CUBE))
        ) {
            c += 'varying vec3 _lc;\n';
        }
        let g = false;
        if (
            !b.isEnabled(EffectType.member117) &&
            !b.isEnabled(EffectType.member110) &&
            !b.isEnabled(EffectType.member96) &&
            b.isEnabled(EffectType.member89) &&
            b.isEnabled(EffectType.SPECULAR_LIGHTING)
        ) {
            g = true;
        }
        let e = false;
        if (
            !b.isEnabled(EffectType.member117) &&
            !b.isEnabled(EffectType.member110) &&
            !b.isEnabled(EffectType.member96) &&
            b.isEnabled(EffectType.SHADOW_MAP)
        ) {
            c += 'varying vec4 _le;\n';
            e = true;
        }
        if (d || g || e) {
            c += 'varying vec3 _lg;\n';
        }
        if (b.isEnabled(EffectType.LIGHT_SCATTERING)) {
            c += LightScatteringEffectShader.buildVaryings(b);
        }
        if (b.isEnabled(EffectType.LIGHT_SCATTERING)) {
            c += LightScatteringEffectShader.buildVSFunctions(b);
        }
        c += 'void main(void) {\n';
        if (b.isEnabled(EffectType.member104)) {
            c += 'int boneId=int(_hq.y*3.0);\n';
            c += 'mat4 _pb=mat4(';
            c += 'vec4(uBoneTransforms[boneId].xyz,0.0),';
            c += 'vec4(uBoneTransforms[boneId].w,uBoneTransforms[boneId+1].xy,0.0),';
            c += 'vec4(uBoneTransforms[boneId+1].zw,uBoneTransforms[boneId+2].x,0.0),';
            c += 'vec4(uBoneTransforms[boneId+2].yzw,1.0));\n';
            if (
                !b.isEnabled(EffectType.member117) &&
                !b.isEnabled(EffectType.member110) &&
                !b.isEnabled(EffectType.member96) &&
                (b.isEnabled(EffectType.POINT_LIGHTING) || b.isEnabled(EffectType.member101))
            ) {
                c += 'vec4 _pd=uModelMatrix*_pb*vec4(aVertexPosition,1.0);\n';
                if (b.isEnabled(EffectType.member106)) {
                    c += '_pd.y=clamp(_pd.y,_es,999999.99);\n';
                }
                c += 'vVertexPosition=_pd;\n';
                c += 'gl_Position=uProjectionMatrix*uViewMatrix*_pd;\n';
                if (
                    !b.isEnabled(EffectType.member117) &&
                    !b.isEnabled(EffectType.member110) &&
                    !b.isEnabled(EffectType.member96) &&
                    b.isEnabled(EffectType.SHADOW_MAP)
                ) {
                    c += '_le=_ow*uSunlightViewMatrix*_pd;\n';
                }
            } else {
                c += 'vec4 _pd=uModelMatrix*_pb*vec4(aVertexPosition,1.0);\n';
                if (b.isEnabled(EffectType.member106)) {
                    c += '_pd.y=clamp(_pd.y,_es,999999.99);\n';
                }
                c += 'gl_Position=uProjectionMatrix*uViewMatrix*_pd;\n';
                if (
                    !b.isEnabled(EffectType.member117) &&
                    !b.isEnabled(EffectType.member110) &&
                    !b.isEnabled(EffectType.member96) &&
                    b.isEnabled(EffectType.SHADOW_MAP)
                ) {
                    c += '_le=_ow*uSunlightViewMatrix*_pd;\n';
                }
            }
        } else if (
            !b.isEnabled(EffectType.member117) &&
            !b.isEnabled(EffectType.member110) &&
            !b.isEnabled(EffectType.member96) &&
            (b.isEnabled(EffectType.POINT_LIGHTING) || b.isEnabled(EffectType.member101))
        ) {
            c += 'vec4 _pd=uModelMatrix*vec4(aVertexPosition,1.0);\n';
            if (b.isEnabled(EffectType.member106)) {
                c += '_pd.y=clamp(_pd.y,_es,999999.99);\n';
            }
            c += 'vVertexPosition=_pd;\n';
            c += 'gl_Position=uProjectionMatrix*uViewMatrix*_pd;\n';
            if (
                !b.isEnabled(EffectType.member117) &&
                !b.isEnabled(EffectType.member110) &&
                !b.isEnabled(EffectType.member96) &&
                b.isEnabled(EffectType.SHADOW_MAP)
            ) {
                c += '_le=_ow*uSunlightViewMatrix*_pd;\n';
            }
        } else {
            c += 'vec4 _pd=uModelMatrix*vec4(aVertexPosition,1.0);\n';
            if (b.isEnabled(EffectType.member106)) {
                c += '_pd.y=clamp(_pd.y,_es,999999.99);\n';
            }
            c += 'gl_Position=uProjectionMatrix*uViewMatrix*_pd;\n';
            if (
                !b.isEnabled(EffectType.member117) &&
                !b.isEnabled(EffectType.member110) &&
                !b.isEnabled(EffectType.member96) &&
                b.isEnabled(EffectType.SHADOW_MAP)
            ) {
                c += '_le=_ow*uSunlightViewMatrix*_pd;\n';
            }
        }
        if (b.isEnabled(EffectType.member109)) {
            c += 'vVertexAlbedo=_ho;\n';
            if (b.isEnabled(EffectType.member104)) {
                c += 'vVertexAlbedo.a+=uLabelDeltas[int(_hq.z)].a;\n';
            }
            c += 'vVertexAlbedo+=_fo;\n';
        }
        if (
            b.isEnabled(EffectType.member96) ||
            (!b.isEnabled(EffectType.member117) &&
                !b.isEnabled(EffectType.member110) &&
                (b.isEnabled(EffectType.member89) || b.isEnabled(EffectType.member88) || b.isEnabled(EffectType.ENVIRONMENT_CUBE)))
        ) {
            c += 'vec2 _pe=vec2(_hn.x,_hn.y)/16384.0-2.0;\n';
            c += 'float _pf=dot(_pe,_pe);\n';
            c += 'float _ph=sqrt(1.0-_pf/4.0);\n';
            c += 'vec3 _pj=vec3(_pe.xy*_ph,1.0-_pf/2.0);\n';
        }
        if (b.isEnabled(EffectType.member96)) {
            if (b.isEnabled(EffectType.member104)) {
                c += '_lc.xyz=_f*mat3(_pb)*_pj;\n';
            } else {
                c += '_lc.xyz=_f*_pj;\n';
            }
        } else if (!b.isEnabled(EffectType.member117) && !b.isEnabled(EffectType.member110)) {
            if (b.isEnabled(EffectType.member89) || b.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                if (b.isEnabled(EffectType.member104)) {
                    c += '_lc.xyz=_f*mat3(_pb)*_pj;\n';
                } else {
                    c += '_lc.xyz=_f*_pj;\n';
                }
            } else if (b.isEnabled(EffectType.member88)) {
                if (b.isEnabled(EffectType.member104)) {
                    c += 'vec3 _pl=_f*mat3(_pb)*_pj;\n';
                } else {
                    c += 'vec3 _pl=_f*_pj;\n';
                }
                c += 'float _lm=dot(_pl,_o);\n';
                c += 'vec3 _pm=_m+_p*clamp(_lm,0.0,1.0)+_r*clamp(_lm,-1.0,0.0);\n';
                c += 'vVertexAlbedo=vec4(vVertexAlbedo.rgb*_pm,vVertexAlbedo.a);\n';
            }
        }
        if (
            !b.isEnabled(EffectType.member117) &&
            !b.isEnabled(EffectType.member110) &&
            !b.isEnabled(EffectType.member96) &&
            b.isEnabled(EffectType.member89) &&
            b.isEnabled(EffectType.SPECULAR_LIGHTING)
        ) {
            c += '_lg.y=_io;\n';
        }
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            c += 'vTextureMeta.pq=_hx.st;\n';
            c += 'vTextureMeta.st=_hv.st+((_hx.pq-32768.0)/8192.0*_be);\n';
            c += 'vSamplerWrap=_in;\n';
            if (b.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                c += '_lg.x=_hq.x;\n';
            }
        }
        if (b.isEnabled(EffectType.member96)) {
            c += '_lc=uViewMatrix*_lc;\n';
            c += '_pd=uProjectionMatrix*uViewMatrix*_pd;\n';
            c += '_lc.w=_pd.z/_pd.w;\n';
        } else if (b.isEnabled(EffectType.member117) || b.isEnabled(EffectType.member110)) {
            c += 'const float _pn=-1.0;\n';
            c += 'gl_Position.z=max(_pn, gl_Position.z);\n';
        } else {
            if (b.isEnabled(EffectType.POINT_LIGHTING) || b.isEnabled(EffectType.member101)) {
                c += 'vec3 fragDirection=vVertexPosition.xyz-uCameraPosition;\n';
            } else {
                c += 'vec3 fragDirection=_pd.xyz-uCameraPosition;\n';
            }
            if (b.isEnabled(EffectType.SHADOW_MAP)) {
                c += '_lg.z=length(fragDirection.xyz);\n';
            }
            if (b.isEnabled(EffectType.LIGHT_SCATTERING)) {
                c += 'ComputeInOutScattering(fragDirection, length(fragDirection), _o, vOutScattering, vInScattering);\n';
            }
        }
        c += '}\n';
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        c.push(ShaderElement.aVertexPosition);
        if (b.isEnabled(EffectType.member109)) {
            c.push(ShaderElement.member265);
        }
        if (
            b.isEnabled(EffectType.member96) ||
            (!b.isEnabled(EffectType.member117) &&
                !b.isEnabled(EffectType.member110) &&
                (b.isEnabled(EffectType.member88) || b.isEnabled(EffectType.member89) || b.isEnabled(EffectType.ENVIRONMENT_CUBE)))
        ) {
            c.push(ShaderElement.member264);
        }
        if (
            !b.isEnabled(EffectType.member117) &&
            !b.isEnabled(EffectType.member110) &&
            !b.isEnabled(EffectType.member96) &&
            b.isEnabled(EffectType.member89) &&
            b.isEnabled(EffectType.SPECULAR_LIGHTING)
        ) {
            c.push(ShaderElement.member281);
        }
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            c.push(ShaderElement.member269);
            c.push(ShaderElement.uTextureAtlas);
        }
        if (b.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY) || b.isEnabled(EffectType.member104)) {
            c.push(ShaderElement.member266);
        }
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            c.push(ShaderElement.member280);
        }
        if (!b.isEnabled(EffectType.member117) && !b.isEnabled(EffectType.member110) && !b.isEnabled(EffectType.member96)) {
            c.push(ShaderElement.uCameraPosition);
        }
        c.push(ShaderElement.uViewMatrix);
        c.push(ShaderElement.uModelMatrix);
        c.push(ShaderElement.uProjectionMatrix);
        if (
            b.isEnabled(EffectType.member96) ||
            (!b.isEnabled(EffectType.member117) &&
                !b.isEnabled(EffectType.member110) &&
                (b.isEnabled(EffectType.member88) || b.isEnabled(EffectType.member89)))
        ) {
            c.push(ShaderElement.member145);
        }
        if (!b.isEnabled(EffectType.member117) && !b.isEnabled(EffectType.member110) && !b.isEnabled(EffectType.member96)) {
            if (b.isEnabled(EffectType.LIGHT_SCATTERING) || b.isEnabled(EffectType.member88)) {
                c.push(ShaderElement.member150);
            }
            if (b.isEnabled(EffectType.member88) && !b.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                c.push(ShaderElement.member149);
                c.push(ShaderElement.member151);
                c.push(ShaderElement.member152);
            }
        }
        if (b.isEnabled(EffectType.member109)) {
            c.push(ShaderElement.member230);
        }
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            c.push(ShaderElement.member160);
        }
        if (b.isEnabled(EffectType.member104)) {
            c.push(ShaderElement.uBoneTransforms);
            if (b.isEnabled(EffectType.member109)) {
                c.push(ShaderElement.uLabelDeltas);
            }
        }
        if (
            !b.isEnabled(EffectType.member117) &&
            !b.isEnabled(EffectType.member110) &&
            !b.isEnabled(EffectType.member96) &&
            b.isEnabled(EffectType.SHADOW_MAP)
        ) {
            c.push(ShaderElement.uSunlightViewMatrix);
        }
        if (b.isEnabled(EffectType.member106)) {
            c.push(ShaderElement.member215);
        }
        if (b.isEnabled(EffectType.LIGHT_SCATTERING)) {
            c.push(ShaderElement.member182);
            c.push(ShaderElement.member183);
            c.push(ShaderElement.member184);
            c.push(ShaderElement.member185);
            c.push(ShaderElement.member186);
        }
        return c;
    }
}
