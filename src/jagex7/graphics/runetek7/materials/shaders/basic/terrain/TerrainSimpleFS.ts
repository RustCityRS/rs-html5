// 858 f.dqm, g.fjb, bootstrap.by (module 43)
import type { ShaderInput } from '../../../../../../hal/render/shaders/GLProgram';
import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { ShadowMapFiltering } from '../../shared/ShadowMapFiltering';
import { DistanceFog } from '../../shared/DistanceFog';
import { ShaderElement } from '../../ShaderElement';

export class TerrainSimpleFS {
    static member283() {
        return '';
    }

    static getSource(b: EffectList) {
        let c = '';
        c += 'precision mediump float;\n';
        if (b.isEnabled(EffectType.member109)) {
            c += 'varying vec4 vVertexAlbedo;\n';
        }
        if (b.isEnabled(EffectType.member89)) {
            c += 'varying vec3 _lc;\n';
        }
        if (b.isEnabled(EffectType.SHADOW_MAP)) {
            c += 'varying vec4 _le;\n';
        }
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            c += 'varying vec4 vTextureMeta;\n';
            c += 'varying vec4 _wj;\n';
            c += 'varying vec4 _wl;\n';
            c += 'varying vec3 _wn;\n';
        }
        if (b.isEnabled(EffectType.member101)) {
            c += 'varying vec4 _pv;\n';
        }
        if (b.isEnabled(EffectType.member89)) {
            c += 'uniform vec3 _m;\n';
            c += 'uniform vec3 _o;\n';
            c += 'uniform vec3 _p;\n';
            c += 'uniform vec3 _r;\n';
        }
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            c += 'uniform sampler2D uTextureAtlasPrimary;\n';
            c += 'uniform vec3 uAtlasMetaPrimary;\n';
            if (b.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                c += 'uniform sampler2D uTextureAtlasSecondary;\n';
                c += 'uniform vec3 uAtlasMetaSecondary;\n';
            }
        }
        if (b.isEnabled(EffectType.SHADOW_MAP)) {
            c += 'uniform sampler2D _bp;\n';
            c += 'uniform float _bm;\n';
            c += 'uniform vec4 _bq;\n';
            c += 'const vec4 bitShifts=vec4(1.0 / (256.0 * 256.0 * 256.0),1.0 / (256.0 * 256.0),1.0 / 256.0,1.0);\n';
        }
        if (b.isEnabled(EffectType.member96)) {
            c += 'uniform sampler2D _wr;\n';
            c += 'uniform vec2 _ws;\n';
        }
        if (b.isEnabled(EffectType.DISTANCE_FOG)) {
            c += 'uniform vec4 uFogColour;\n';
            c += 'uniform float uFogFar;\n';
            c += 'uniform float uFogNear;\n';
        }
        if (b.isEnabled(EffectType.member102)) {
            c += 'uniform vec4 _eu;\n';
        }
        if (b.isEnabled(EffectType.member110)) {
            c += 'const vec4 bitShift=vec4(256*256*256,256*256,256,1.0);\n';
            c += 'const vec4 bitMask=vec4(0,1.0/256.0,1.0/256.0,1.0/256.0);\n';
        }
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            c += TextureAtlasLookup.getSource(b);
        }
        if (b.isEnabled(EffectType.SHADOW_MAP)) {
            c += ShadowMapFiltering.getSource(b);
        }
        if (b.isEnabled(EffectType.DISTANCE_FOG)) {
            c += DistanceFog.getSource(b);
        }
        c += 'void main(void) {\n';
        if (b.isEnabled(EffectType.member102)) {
            c += 'float _li=_rt(gl_FragCoord.xy,_eu.xy);\n';
            c += 'if (_li<_eu.z && (1.0/gl_FragCoord.w)<_eu.w) {\n';
            c += '   discard;\n';
            c += '   return;\n';
            c += '}\n';
        }
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            if (b.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                c += 'vec4 textureMeta=vTextureMeta;\n';
                c += 'float _qb=step(32768.0,textureMeta.w);\n';
                c += 'textureMeta.w=textureMeta.w-_qb*65536.0;\n';
                c +=
                    'vec4 _qc=getTexel(textureMeta,uTextureAtlasPrimary,uTextureAtlasSecondary,_qb,uAtlasMetaPrimary,uAtlasMetaSecondary);\n';
                c += 'vec4 _qe=_wj;\n';
                c += 'float _qf=step(32768.0,_qe.w);\n';
                c += '_qe.w=_qe.w-_qf*65536.0;\n';
                c += 'vec4 _qg=getTexel(_qe,uTextureAtlasPrimary,uTextureAtlasSecondary,_qf,uAtlasMetaPrimary,uAtlasMetaSecondary);\n';
                c += 'vec4 _qi=_wl;\n';
                c += 'float _qj=step(32768.0,_qi.w);\n';
                c += '_qi.w=_qi.w-_qj*65536.0;\n';
                c += 'vec4 _ql=getTexel(_qi,uTextureAtlasPrimary,uTextureAtlasSecondary,_qj,uAtlasMetaPrimary,uAtlasMetaSecondary);\n';
            } else {
                c += 'vec4 _qc=getTexel(vTextureMeta,uTextureAtlasPrimary,uAtlasMetaPrimary);\n';
                c += 'vec4 _qg=getTexel(_wj,uTextureAtlasPrimary,uAtlasMetaPrimary);\n';
                c += 'vec4 _ql=getTexel(_wl,uTextureAtlasPrimary,uAtlasMetaPrimary);\n';
            }
            c += 'vec4 _qn=vec4(_qc*_wn.x+_qg*_wn.y+_ql*_wn.z);\n';
            c += 'vec4 result=vec4(_qn.rgb*vVertexAlbedo.rgb,vVertexAlbedo.a);\n';
        } else if (b.isEnabled(EffectType.member109)) {
            c += 'vec4 result=vVertexAlbedo;\n';
        } else if (b.isEnabled(EffectType.member110)) {
            c += 'vec4 result=fract(gl_FragCoord.z*bitShift);\n';
            c += 'result-=result.xxyz*bitMask;\n';
        }
        if (b.isEnabled(EffectType.member89)) {
            c += 'float _lm=max(dot(_lc,_o),0.0);\n';
            c += 'vec3 _pm=_m+_p*_lm-_r*_lm;\n';
        } else if (b.isEnabled(EffectType.member88)) {
            c += 'vec3 _pm=vec3(1.0,1.0,1.0);\n';
        }
        if (b.isEnabled(EffectType.SHADOW_MAP)) {
            c += '_pm*=_kp(_le,_bp,_bm,_bq,vViewSpaceDepth);\n';
        }
        if (b.isEnabled(EffectType.member96)) {
            c += '_pm*=texture2D(_wr,gl_FragCoord.xy*_ws).x;\n';
        }
        if (b.isEnabled(EffectType.member89) || b.isEnabled(EffectType.member88)) {
            c += 'result=vec4(_lc.xzy*0.5+0.5,result.a);\n';
        }
        if (b.isEnabled(EffectType.DISTANCE_FOG)) {
            c += 'result=FogBasedOnDistance(result,uFogColour,uFogNear,uFogFar);\n';
        }
        if (b.isEnabled(EffectType.member101)) {
            c += 'result=result*(1.0-_pv.w)+vec4(_pv.rgb,1.0)*_pv.w;\n';
        }
        c += 'gl_FragColor=result;\n';
        c += '}\n';
        return c;
    }

    static getShaderConstants(b: EffectList): ShaderInput[] {
        const c = new Array<ShaderInput>(0);
        if (b.isEnabled(EffectType.member89)) {
            c.push(ShaderElement.member149);
            c.push(ShaderElement.member150);
            c.push(ShaderElement.member151);
            c.push(ShaderElement.member152);
        }
        if (b.isEnabled(EffectType.TEXTURE_ATLAS)) {
            c.push(ShaderElement.uTextureAtlasPrimary);
            c.push(ShaderElement.uAtlasMetaPrimary);
            if (b.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                c.push(ShaderElement.uTextureAtlasSecondary);
                c.push(ShaderElement.uAtlasMetaSecondary);
            }
        }
        if (b.isEnabled(EffectType.SHADOW_MAP)) {
            c.push(ShaderElement.member166);
            c.push(ShaderElement.member164);
            c.push(ShaderElement.member167);
        }
        if (b.isEnabled(EffectType.DISTANCE_FOG)) {
            c.push(ShaderElement.uFogColour);
            c.push(ShaderElement.uFogFar);
            c.push(ShaderElement.uFogNear);
        }
        if (b.isEnabled(EffectType.member102)) {
            c.push(ShaderElement.member217);
        }
        return c;
    }
}
