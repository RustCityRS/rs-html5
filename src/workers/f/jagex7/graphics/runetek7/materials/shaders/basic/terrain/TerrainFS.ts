import type { EffectList } from '../../../../effects/EffectList';
import { UnpackRGBAUtils } from '../../../../../shaderlib/utils/UnpackRGBAUtils';
import { UnpackUtils } from '../../../../../shaderlib/utils/UnpackUtils';
import { EffectType } from '../../../../effects/EffectType';
import { PointLightConstants } from '../../../../lighting/PointLightConstants';
import { ShaderElement } from '../../ShaderElement';
import { LightScatteringEffectShader } from '../../effects/lightscattering/LightScatteringEffectShader';
import { DistanceFog } from '../../shared/DistanceFog';
import { ShadowMapFiltering } from '../../shared/ShadowMapFiltering';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';

// 789 obf: f.eud.b
// 789 obf: f.eud
export class TerrainFS {
    // 789 obf: f.eud.c
    static #field_9229 = '';

    // 789 obf: f.eud.a
    static #method_6971(arg0: number): void {
        TerrainFS.#field_9229 += 'vec3 _kz;\n';
        TerrainFS.#field_9229 += 'float _la;\n';
        for (let var1 = 0; var1 < arg0; ++var1) {
            TerrainFS.#field_9229 += '_kz=_bo[' + var1 + '].xyz-_ya.xyz;\n';
            TerrainFS.#field_9229 += '_la=clamp(dot(_ln,normalize(_kz)),0.0,1.0);\n';
            TerrainFS.#field_9229 += '_la*=1.0-clamp(length(_kz)*_bo[' + var1 + '].w,0.0,1.0);\n';
            TerrainFS.#field_9229 += '_la*=clamp(_bm-' + var1 + '.0, 0.0, 1.0);\n';
            TerrainFS.#field_9229 += '_rn=_rn+_yq(float(_bp[' + var1 + ']))*_la;\n';
        }
    }

    private constructor() {}

    // 789 obf: f.eud._oi
    static method_6309(): string {
        {
            return '';
        }
    }

    // 789 obf: f.eud._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_8448)) {
            var1 += 'varying vec4 _lg;\n';
            if (arg0.isEnabled(EffectType.field_8450)) {
                var1 += 'uniform vec4 _ei;\n';
            }
            var1 += 'void main(void) {\n';
            if (arg0.isEnabled(EffectType.field_8450)) {
                var1 += 'float _lk=_baf(gl_FragCoord.xy,_ei.xy);\n';
                var1 += 'if (_lk<_ei.z && (1.0/gl_FragCoord.w)<_ei.w) {\n';
                var1 += '   discard;\n';
                var1 += '   return;\n';
            }
            var1 += 'gl_FragColor=_lg*0.5+0.5;\n';
            var1 += '}\n';
        } else {
            if (arg0.isEnabled(EffectType.field_8456)) {
                var1 += 'varying vec4 _jg;\n';
            }
            let var2 = false;
            if (arg0.isEnabled(EffectType.field_8446)) {
                var2 = true;
            }
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1 += 'varying mat4 _le;\n';
            }
            if (arg0.isEnabled(EffectType.field_8449)) {
                var1 += 'varying vec4 _qu;\n';
            }
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += LightScatteringEffectShader.buildVaryings(arg0);
            }
            let var3 = false;
            if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var3 = true;
            }
            if (var2 || var3) {
                var1 += 'varying vec3 _lg;\n';
                var1 += 'varying vec4 _ya;\n';
            }
            if (arg0.isEnabled(EffectType.field_8446)) {
                var1 += 'uniform vec3 _m;\n';
                var1 += 'uniform vec3 _n;\n';
                var1 += 'uniform vec3 _o;\n';
                var1 += 'uniform vec3 _p;\n';
                if (arg0.isEnabled(EffectType.POINT_LIGHTING)) {
                    var1 += 'uniform vec4 _bo[' + PointLightConstants.MAX_TERRAIN_POINTLIGHTS + '];\n';
                    var1 += 'uniform int _bp[' + PointLightConstants.MAX_TERRAIN_POINTLIGHTS + '];\n';
                    var1 += 'uniform float _bm;\n';
                }
            }
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1 += 'uniform sampler2D _t;\n';
                var1 += 'uniform vec3 _u;\n';
                if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                    var1 += 'uniform sampler2D _w;\n';
                    var1 += 'uniform vec3 _x;\n';
                }
            }
            if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var1 += 'uniform sampler2D _bi;\n';
                var1 += 'uniform float _bg;\n';
                var1 += 'uniform mat4 _bh;\n';
                var1 += 'uniform vec4 _bk;\n';
                var1 += 'const mat4 _vr=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
            }
            if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
                var1 += 'uniform vec4 _ce;\n';
                var1 += 'uniform float _cf;\n';
                var1 += 'uniform float _ch;\n';
            }
            if (arg0.isEnabled(EffectType.field_8450)) {
                var1 += 'uniform vec4 _ei;\n';
            }
            var1 += UnpackRGBAUtils.getSource(arg0);
            var1 += UnpackUtils.getSource(arg0);
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1 += TextureAtlasLookup.getSource(arg0, TextureAtlasLookupMode.REPEAT);
            }
            if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var1 += ShadowMapFiltering.getSource(arg0);
            }
            if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
                var1 += DistanceFog.getSource(arg0);
            }
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += LightScatteringEffectShader.buildFSFunctions(arg0);
            }
            var1 += 'void main(void) {\n';
            if (arg0.isEnabled(EffectType.field_8450)) {
                var1 += 'float _lk=_baf(gl_FragCoord.xy,_ei.xy);\n';
                var1 += 'if (_lk<_ei.z && (1.0/gl_FragCoord.w)<_ei.w) {\n';
                var1 += '   discard;\n';
                var1 += '   return;\n';
                var1 += '}\n';
            }
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                    var1 += 'vec4 _on=_le[0];\n';
                    var1 += 'float _qz=step(32768.0,_on.w);\n';
                    var1 += '_on.w=_on.w-_qz*65536.0;\n';
                    var1 += 'vec4 _rb=_oy(_on,_t,_w,_qz,_u,_x);\n';
                    var1 += 'vec4 _rc=_le[1];\n';
                    var1 += 'float _re=step(32768.0,_rc.w);\n';
                    var1 += '_rc.w=_rc.w-_re*65536.0;\n';
                    var1 += 'vec4 _rf=_oy(_rc,_t,_w,_re,_u,_x);\n';
                    var1 += 'vec4 _rg=_le[2];\n';
                    var1 += 'float _ri=step(32768.0,_rg.w);\n';
                    var1 += '_rg.w=_rg.w-_ri*65536.0;\n';
                    var1 += 'vec4 _rj=_oy(_rg,_t,_w,_ri,_u,_x);\n';
                } else {
                    var1 += 'vec4 _rb=_oy(_le[0],_t,_u);\n';
                    var1 += 'vec4 _rf=_oy(_le[1],_t,_u);\n';
                    var1 += 'vec4 _rj=_oy(_le[2],_t,_u);\n';
                }
                var1 += 'vec4 _rl=vec4(_rb*_le[3].x+_rf*_le[3].y+_rj*_le[3].z);\n';
                var1 += 'vec4 _ik=vec4(_rl.rgb*_jg.rgb,_jg.a);\n';
            } else if (arg0.isEnabled(EffectType.field_8456)) {
                var1 += 'vec4 _ik=_jg;\n';
            } else if (arg0.isEnabled(EffectType.field_8462)) {
                var1 += 'vec4 _ik=vec4(1.0,1.0,1.0,1.0);\n';
            } else if (arg0.isEnabled(EffectType.field_8457)) {
                if (arg0.isEnabled(EffectType.field_8458)) {
                    var1 += 'vec4 _ik=vec4(0.0,0.0,0.0,1.0);\n';
                } else {
                    var1 += 'vec4 _ik=_ql(gl_FragCoord.z);\n';
                }
            }

            if (arg0.isEnabled(EffectType.field_8446)) {
                var1 += 'vec3 _ln=normalize(_lg);\n';
                var1 += 'float _lp=dot(_ln,_n);\n';
                var1 += 'vec3 _rn=_m+_o*clamp(_lp,0.0,1.0)+_p*clamp(_lp,-1.0,0.0);\n';
                if (arg0.isEnabled(EffectType.POINT_LIGHTING)) {
                    if (TerrainFS.#field_9229.length === 0) {
                        TerrainFS.#method_6971(PointLightConstants.MAX_TERRAIN_POINTLIGHTS);
                    }
                    var1 += TerrainFS.#field_9229;
                }
            } else if (arg0.isEnabled(EffectType.field_8445)) {
                var1 += 'vec3 _rn=vec3(1.0,1.0,1.0);\n';
            }

            if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var1 += 'float _yd = _kl(_vr*_bh*vec4(_ya.xyz,1.0),_bi,_bg,_bk,_ya.w);\n';
                var1 += '_rn*=_yd;\n';
            }
            if (arg0.isEnabled(EffectType.field_8448)) {
                var1 += '_rn*=texture2D(_qw,gl_FragCoord.xy*_qx).x;\n';
            }
            if (arg0.isEnabled(EffectType.field_8446) || arg0.isEnabled(EffectType.field_8445)) {
                var1 += '_ik=vec4(_ik.rgb*_rn,_ik.a);\n';
            }
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += '_ik.xyz=_bbf(_ik.xyz, _zt, _zv);\n';
            }
            if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
                var1 += '_ik=_ws(_ik,_ce,_ch,_cf);\n';
            }
            if (arg0.isEnabled(EffectType.field_8449)) {
                var1 += '_ik=_ik*(1.0-_qu.w)+vec4(_qu.rgb,1.0)*_qu.w;\n';
            }
            var1 += 'gl_FragColor=_ik;\n';
            var1 += '}\n';
        }
        return var1;
    }

    // 789 obf: f.eud._oq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_8450)) {
            var1.push(ShaderElement.field_8387);
        }
        if (arg0.isEnabled(EffectType.field_8448)) {
        } else {
            if (arg0.isEnabled(EffectType.field_8446)) {
                var1.push(ShaderElement.field_8344);
                var1.push(ShaderElement.field_8345);
                var1.push(ShaderElement.field_8346);
                var1.push(ShaderElement.field_8347);
                if (arg0.isEnabled(EffectType.POINT_LIGHTING)) {
                    var1.push(ShaderElement.uPointLightPositions);
                    var1.push(ShaderElement.uPointLightColours);
                    var1.push(ShaderElement.uPointLightCount);
                }
            }
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1.push(ShaderElement.uTextureAtlasPrimary);
                var1.push(ShaderElement.uAtlasMetaPrimary);
                if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                    var1.push(ShaderElement.uTextureAtlasSecondary);
                    var1.push(ShaderElement.uAtlasMetaSecondary);
                }
            }
            if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var1.push(ShaderElement._internal_dyn);
                var1.push(ShaderElement.field_8351);
                var1.push(ShaderElement.uSunlightViewMatrix);
                var1.push(ShaderElement.field_8352);
            }
            if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
                var1.push(ShaderElement.uFogColour);
                var1.push(ShaderElement.uFogFar);
                var1.push(ShaderElement.uFogNear);
            }
        }
        return var1;
    }
}
