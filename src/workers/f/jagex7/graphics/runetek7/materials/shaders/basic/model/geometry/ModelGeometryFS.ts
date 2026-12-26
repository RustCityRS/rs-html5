import type { EffectList } from '../../../../../effects/EffectList';
import { UnpackRGBAUtils } from '../../../../../../shaderlib/utils/UnpackRGBAUtils';
import { UnpackUtils } from '../../../../../../shaderlib/utils/UnpackUtils';
import { EffectType } from '../../../../../effects/EffectType';
import { PointLightConstants } from '../../../../../lighting/PointLightConstants';
import { ShaderElement } from '../../../ShaderElement';
import { LightScatteringEffectShader } from '../../../effects/lightscattering/LightScatteringEffectShader';
import { DistanceFog } from '../../../shared/DistanceFog';
import { ShadowMapFiltering } from '../../../shared/ShadowMapFiltering';
import { TextureAtlasLookup } from '../../../shared/TextureAtlasLookup';

// 789 obf: f.fjc.b
// 789 obf: f.fjc
export class ModelGeometryFS {
    // 789 obf: f.fjc.c
    static #field_9217 = '';

    // 789 obf: f.fjc.a
    static #method_6970(arg0: number): void {
        ModelGeometryFS.#field_9217 += 'vec3 _kz;\n';
        ModelGeometryFS.#field_9217 += 'float _la;\n';
        for (let var1 = 0; var1 < arg0; ++var1) {
            ModelGeometryFS.#field_9217 += '_kz=_bo[' + var1 + '].xyz-_lc.xyz;\n';
            ModelGeometryFS.#field_9217 += '_la=clamp(dot(_ln,normalize(_kz)),0.0,1.0);\n';
            ModelGeometryFS.#field_9217 += '_la*=1.0-clamp(length(_kz)*_bo[' + var1 + '].w,0.0,1.0);\n';
            ModelGeometryFS.#field_9217 += '_la*=clamp(_bm-' + var1 + '.0, 0.0, 1.0);\n';
            ModelGeometryFS.#field_9217 += '_lr=_lr+_yq(float(_bp[' + var1 + ']))*_la;\n';
        }
    }

    private constructor() {}

    // 789 obf: f.fjc._oi
    static method_6309(): string {
        {
            return '';
        }
    }

    // 789 obf: f.fjc._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (!arg0.isEnabled(EffectType.field_8462) && !arg0.isEnabled(EffectType.field_8457) && !arg0.isEnabled(EffectType.field_8448) && (arg0.isEnabled(EffectType.POINT_LIGHTING) || arg0.isEnabled(EffectType.field_8449))) {
            var1 += 'varying vec4 _lc;\n';
        }
        if (arg0.isEnabled(EffectType.field_8456)) {
            var1 += 'varying vec4 _jg;\n';
        }
        let var2 = false;
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'varying vec4 _le;\n';
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var2 = true;
            }
        }
        if (arg0.isEnabled(EffectType.field_8448)) {
            var1 += 'varying vec4 _lg;\n';
        } else if (!arg0.isEnabled(EffectType.field_8462) && !arg0.isEnabled(EffectType.field_8457) && (arg0.isEnabled(EffectType.field_8446) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE))) {
            var1 += 'varying vec3 _lg;\n';
        }

        let var3 = false;
        if (!arg0.isEnabled(EffectType.field_8462) && !arg0.isEnabled(EffectType.field_8457) && !arg0.isEnabled(EffectType.field_8448) && arg0.isEnabled(EffectType.field_8446) && arg0.isEnabled(EffectType.SPECULAR_LIGHTING)) {
            var3 = true;
        }
        let var4 = false;
        if (!arg0.isEnabled(EffectType.field_8462) && !arg0.isEnabled(EffectType.field_8457) && !arg0.isEnabled(EffectType.field_8448) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'varying vec4 _li;\n';
            var4 = true;
        }
        if (var2 || var3 || var4) {
            var1 += 'varying vec3 _lj;\n';
        }
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildVaryings(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_8462) && !arg0.isEnabled(EffectType.field_8457) && !arg0.isEnabled(EffectType.field_8448) && arg0.isEnabled(EffectType.field_8446)) {
            var1 += 'uniform vec3 _m;\n';
            var1 += 'uniform vec3 _n;\n';
            var1 += 'uniform vec3 _o;\n';
            var1 += 'uniform vec3 _p;\n';
            if (arg0.isEnabled(EffectType.POINT_LIGHTING)) {
                var1 += 'uniform vec4 _bo[' + PointLightConstants.MAX_MODEL_POINTLIGHTS + '];\n';
                var1 += 'uniform int _bp[' + PointLightConstants.MAX_MODEL_POINTLIGHTS + '];\n';
                var1 += 'uniform float _bm;\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_8462) && !arg0.isEnabled(EffectType.field_8457) && !arg0.isEnabled(EffectType.field_8448) && (arg0.isEnabled(EffectType.SPECULAR_LIGHTING) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE))) {
            var1 += 'uniform vec3 _ex;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'uniform sampler2D _t;\n';
            var1 += 'uniform vec3 _u;\n';
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1 += 'uniform sampler2D _w;\n';
                var1 += 'uniform vec3 _x;\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_8462) && !arg0.isEnabled(EffectType.field_8457) && !arg0.isEnabled(EffectType.field_8448) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'uniform sampler2D _bi;\n';
            var1 += 'uniform float _bg;\n';
            var1 += 'uniform vec4 _bk;\n';
        }
        if (!arg0.isEnabled(EffectType.field_8462) && !arg0.isEnabled(EffectType.field_8457) && !arg0.isEnabled(EffectType.field_8448) && arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += 'uniform vec4 _ce;\n';
            var1 += 'uniform float _cf;\n';
            var1 += 'uniform float _ch;\n';
        }
        if (!arg0.isEnabled(EffectType.field_8462) && !arg0.isEnabled(EffectType.field_8457) && !arg0.isEnabled(EffectType.field_8448) && arg0.isEnabled(EffectType.field_8449)) {
            var1 += 'uniform vec4 _dy;\n';
            var1 += 'uniform float _dz;\n';
            var1 += 'uniform float _ea;\n';
        }
        if (!arg0.isEnabled(EffectType.field_8462) && !arg0.isEnabled(EffectType.field_8457) && !arg0.isEnabled(EffectType.field_8448) && arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
            var1 += 'uniform samplerCube _cr;\n';
        }
        if (arg0.isEnabled(EffectType.field_8450)) {
            var1 += 'uniform vec4 _ei;\n';
        }
        if (arg0.isEnabled(EffectType.ALPHA_ENABLED)) {
            var1 += 'uniform float _ek;\n';
        }
        var1 += UnpackRGBAUtils.getSource(arg0);
        var1 += UnpackUtils.getSource(arg0);
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += TextureAtlasLookup.getSource(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_8462) && !arg0.isEnabled(EffectType.field_8457) && !arg0.isEnabled(EffectType.field_8448) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += ShadowMapFiltering.getSource(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_8462) && !arg0.isEnabled(EffectType.field_8457) && !arg0.isEnabled(EffectType.field_8448) && arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += DistanceFog.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildFSFunctions(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_8450)) {
            var1 += 'float _lk=_baf(gl_FragCoord.xy,_ei.xy);\n';
            var1 += 'if (_lk<_ei.z && (1.0/gl_FragCoord.w)<_ei.w) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1 += 'vec4 _lm=_oy(_le,_t,_w,_lj.x,_u,_x);\n';
            } else {
                var1 += 'vec4 _lm=_oy(_le,_t,_u);\n';
            }
            if (arg0.isEnabled(EffectType.field_8456)) {
                var1 += 'vec4 _ik=_lm*_jg;\n';
            } else {
                var1 += 'vec4 _ik=_lm;\n';
            }
        } else if (arg0.isEnabled(EffectType.field_8456)) {
            var1 += 'vec4 _ik=_jg;\n';
        } else {
            var1 += 'vec4 _ik=vec4(0.0,0.0,0.0,1.0);\n';
        }

        if (!arg0.isEnabled(EffectType.field_8462) && !arg0.isEnabled(EffectType.field_8457) && !arg0.isEnabled(EffectType.field_8448)) {
            if (arg0.isEnabled(EffectType.field_8446) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                var1 += 'vec3 _ln=normalize(_lg.xyz);\n';
            }
            if (arg0.isEnabled(EffectType.field_8446)) {
                var1 += 'float _lp=dot(_ln,_n);\n';
                var1 += 'vec3 _lr=_m+_o*clamp(_lp,0.0,1.0)+_p*clamp(_lp,-1.0,0.0);\n';
                if (arg0.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                    var1 += 'vec3 _ls=reflect(-_n,_ln);\n';
                    var1 += 'float _lu=pow(max(dot(_ls,-_ex),0.0),_lj.y)*_ik.a;\n';
                    var1 += 'vec3 _lw=_lu*_o;\n';
                    if (arg0.isEnabled(EffectType.field_8456)) {
                        var1 += '_ik.a=_jg.a;\n';
                    }
                } else {
                    var1 += 'vec3 _lw=vec3(0.0,0.0,0.0);\n';
                }
                if (arg0.isEnabled(EffectType.POINT_LIGHTING)) {
                    if (ModelGeometryFS.#field_9217.length === 0) {
                        ModelGeometryFS.#method_6970(PointLightConstants.MAX_MODEL_POINTLIGHTS);
                    }
                    var1 += ModelGeometryFS.#field_9217;
                }
            } else {
                var1 += 'vec3 _lr=vec3(1.0,1.0,1.0);\n';
            }
            if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var1 += 'float _kb=_kl(_li,_bi,_bg,_bk,_lj.z);\n';
            } else {
                var1 += 'float _kb=1.0;\n';
            }
            if (arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                var1 += 'vec3 _ly=reflect(-_ex,-_ln);\n';
                var1 += '_ly.x=-_ly.x;\n';
                var1 += '_ly.y=-_ly.y;\n';
                var1 += '_ik.rgb=textureCube(_cr,_ly).rgb*_ik.a+_ik.rgb*(1.0-_ik.a);\n';
                if (arg0.isEnabled(EffectType.field_8456)) {
                    var1 += '_ik.a=_jg.a;\n';
                }
            }
        }
        if (arg0.isEnabled(EffectType.field_8456) && arg0.isEnabled(EffectType.field_8466)) {
            var1 += '_ik.a=_jg.a;\n';
        }
        if (arg0.isEnabled(EffectType.ALPHA_ENABLED)) {
            var1 += 'if (_ik.a<=_ek) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
            var1 += 'else _ik.a=1.0;\n';
        } else if (arg0.isEnabled(EffectType.field_8465)) {
            var1 += 'if (_ik.a<=0.0) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }

        if (arg0.isEnabled(EffectType.field_8448)) {
            var1 += 'gl_FragColor=_lg*0.5+0.5;\n';
        } else if (arg0.isEnabled(EffectType.field_8462)) {
            var1 += '_ik.xyz=vec3(1.0,1.0,1.0);\n';
            var1 += 'gl_FragColor=_ik;\n';
        } else if (arg0.isEnabled(EffectType.field_8457)) {
            if (arg0.isEnabled(EffectType.field_8458)) {
                var1 += '_ik=vec4(0.0,0.0,0.0,1.0);\n';
            } else {
                var1 += '_ik=_ql(gl_FragCoord.z);\n';
            }
            var1 += 'gl_FragColor=_ik;\n';
        } else {
            if (arg0.isEnabled(EffectType.field_8446)) {
                var1 += '_ik=vec4(_ik.rgb*_lr*_kb+step(1.0,_kb)*_lw,_ik.a);\n';
            } else if (arg0.isEnabled(EffectType.field_8445)) {
                var1 += '_ik=vec4(_ik.rgb*_lr,_ik.a);\n';
            }

            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += '_ik.xyz=_bbf(_ik.xyz, _zt, _zv);\n';
            }
            if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
                var1 += '_ik=_ws(_ik,_ce,_ch,_cf);\n';
            }
            if (arg0.isEnabled(EffectType.field_8449)) {
                var1 += 'float _lz=_dz-_lc.y;\n';
                var1 += 'float _mb=0.0;\n';
                var1 += 'if (_lz>0.0) {\n';
                var1 += '	_mb=_lz/(_dz-_ea);\n';
                var1 += '	_mb=clamp(_mb,0.0,1.0);\n';
                var1 += '	_ik=_ik*(1.0-_mb)+vec4(_dy,1.0)*_mb;\n';
                var1 += '}\n';
            }
            var1 += 'gl_FragColor=_ik;\n';
        }

        var1 += '}\n';
        return var1;
    }

    // 789 obf: f.fjc._oq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (!arg0.isEnabled(EffectType.field_8462) && !arg0.isEnabled(EffectType.field_8457) && !arg0.isEnabled(EffectType.field_8448) && arg0.isEnabled(EffectType.field_8446)) {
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
        if (!arg0.isEnabled(EffectType.field_8462) && !arg0.isEnabled(EffectType.field_8457) && !arg0.isEnabled(EffectType.field_8448) && (arg0.isEnabled(EffectType.SPECULAR_LIGHTING) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE))) {
            var1.push(ShaderElement.field_8395);
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1.push(ShaderElement.uTextureAtlasPrimary);
            var1.push(ShaderElement.uAtlasMetaPrimary);
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1.push(ShaderElement.uTextureAtlasSecondary);
                var1.push(ShaderElement.uAtlasMetaSecondary);
            }
        }
        if (!arg0.isEnabled(EffectType.field_8462) && !arg0.isEnabled(EffectType.field_8457) && !arg0.isEnabled(EffectType.field_8448) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1.push(ShaderElement._internal_dyn);
            var1.push(ShaderElement.field_8351);
            var1.push(ShaderElement.field_8352);
        }
        if (!arg0.isEnabled(EffectType.field_8462) && !arg0.isEnabled(EffectType.field_8457) && !arg0.isEnabled(EffectType.field_8448) && arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1.push(ShaderElement.uFogColour);
            var1.push(ShaderElement.uFogFar);
            var1.push(ShaderElement.uFogNear);
        }
        if (!arg0.isEnabled(EffectType.field_8462) && !arg0.isEnabled(EffectType.field_8457) && !arg0.isEnabled(EffectType.field_8448) && arg0.isEnabled(EffectType.field_8449)) {
            var1.push(ShaderElement.field_8380);
            var1.push(ShaderElement.field_8381);
            var1.push(ShaderElement.field_8382);
        }
        if (!arg0.isEnabled(EffectType.field_8462) && !arg0.isEnabled(EffectType.field_8457) && !arg0.isEnabled(EffectType.field_8448) && arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
            var1.push(ShaderElement.field_8367);
        }
        if (arg0.isEnabled(EffectType.field_8450)) {
            var1.push(ShaderElement.field_8387);
        }
        if (arg0.isEnabled(EffectType.ALPHA_ENABLED)) {
            var1.push(ShaderElement.uAlphaTestThreshold);
        }
        return var1;
    }
}
