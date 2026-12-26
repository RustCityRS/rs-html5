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

// 855 obf: f.ejr.b
// 855 obf: f.ejr
export class ModelGeometryFS {
    // 855 obf: f.ejr.c
    static #field_7851 = '';

    // 855 obf: f.ejr.a
    static #method_6089(arg0: number): void {
        ModelGeometryFS.#field_7851 += 'vec3 _lj;\n';
        ModelGeometryFS.#field_7851 += 'float _ll;\n';
        for (let var1 = 0; var1 < arg0; ++var1) {
            ModelGeometryFS.#field_7851 += '_lj=_bs[' + var1 + '].xyz-_lm.xyz;\n';
            ModelGeometryFS.#field_7851 += '_ll=clamp(dot(_lx,normalize(_lj)),0.0,1.0);\n';
            ModelGeometryFS.#field_7851 += '_ll*=1.0-clamp(length(_lj)*_bs[' + var1 + '].w,0.0,1.0);\n';
            ModelGeometryFS.#field_7851 += '_ll*=clamp(_bq-' + var1 + '.0, 0.0, 1.0);\n';
            ModelGeometryFS.#field_7851 += '_mb=_mb+_zg(float(_bu[' + var1 + ']))*_ll;\n';
        }
    }

    private constructor() {}

    // 855 obf: f.ejr._oi
    static method_5465(): string {
        {
            return '';
        }
    }

    // 855 obf: f.ejr._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (!arg0.isEnabled(EffectType._internal_od) && !arg0.isEnabled(EffectType.field_7190) && !arg0.isEnabled(EffectType.field_7181) && (arg0.isEnabled(EffectType.POINT_LIGHTING) || arg0.isEnabled(EffectType.field_7182))) {
            var1 += 'varying vec4 _lm;\n';
        }
        if (arg0.isEnabled(EffectType.field_7189)) {
            var1 += 'varying vec4 _jn;\n';
        }
        let var2 = false;
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'varying vec4 _lo;\n';
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var2 = true;
            }
        }
        if (arg0.isEnabled(EffectType.field_7181)) {
            var1 += 'varying vec4 _lp;\n';
        } else if (!arg0.isEnabled(EffectType._internal_od) && !arg0.isEnabled(EffectType.field_7190) && (arg0.isEnabled(EffectType.field_7179) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE))) {
            var1 += 'varying vec3 _lp;\n';
        }

        let var3 = false;
        if (!arg0.isEnabled(EffectType._internal_od) && !arg0.isEnabled(EffectType.field_7190) && !arg0.isEnabled(EffectType.field_7181) && arg0.isEnabled(EffectType.field_7179) && arg0.isEnabled(EffectType.SPECULAR_LIGHTING)) {
            var3 = true;
        }
        let var4 = false;
        if (!arg0.isEnabled(EffectType._internal_od) && !arg0.isEnabled(EffectType.field_7190) && !arg0.isEnabled(EffectType.field_7181) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'varying vec4 _lr;\n';
            var4 = true;
        }
        if (var2 || var3 || var4) {
            var1 += 'varying vec3 _ls;\n';
        }
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildVaryings(arg0);
        }
        if (!arg0.isEnabled(EffectType._internal_od) && !arg0.isEnabled(EffectType.field_7190) && !arg0.isEnabled(EffectType.field_7181) && arg0.isEnabled(EffectType.field_7179)) {
            var1 += 'uniform vec3 _l;\n';
            var1 += 'uniform vec3 _n;\n';
            var1 += 'uniform vec3 _p;\n';
            var1 += 'uniform vec3 _q;\n';
            if (arg0.isEnabled(EffectType.POINT_LIGHTING)) {
                var1 += 'uniform vec4 _bs[' + PointLightConstants.MAX_MODEL_POINTLIGHTS + '];\n';
                var1 += 'uniform int _bu[' + PointLightConstants.MAX_MODEL_POINTLIGHTS + '];\n';
                var1 += 'uniform float _bq;\n';
            }
        }
        if (!arg0.isEnabled(EffectType._internal_od) && !arg0.isEnabled(EffectType.field_7190) && !arg0.isEnabled(EffectType.field_7181) && (arg0.isEnabled(EffectType.SPECULAR_LIGHTING) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE))) {
            var1 += 'uniform vec3 _fe;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'uniform sampler2D _v;\n';
            var1 += 'uniform vec3 _w;\n';
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1 += 'uniform sampler2D _x;\n';
                var1 += 'uniform vec3 _z;\n';
            }
        }
        if (!arg0.isEnabled(EffectType._internal_od) && !arg0.isEnabled(EffectType.field_7190) && !arg0.isEnabled(EffectType.field_7181) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'uniform sampler2D _bm;\n';
            var1 += 'uniform float _bj;\n';
            var1 += 'uniform vec4 _bo;\n';
        }
        if (!arg0.isEnabled(EffectType._internal_od) && !arg0.isEnabled(EffectType.field_7190) && !arg0.isEnabled(EffectType.field_7181) && arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += 'uniform vec4 _ch;\n';
            var1 += 'uniform float _ci;\n';
            var1 += 'uniform float _ck;\n';
        }
        if (!arg0.isEnabled(EffectType._internal_od) && !arg0.isEnabled(EffectType.field_7190) && !arg0.isEnabled(EffectType.field_7181) && arg0.isEnabled(EffectType.field_7182)) {
            var1 += 'uniform vec4 _eg;\n';
            var1 += 'uniform float _ei;\n';
            var1 += 'uniform float _ek;\n';
        }
        if (!arg0.isEnabled(EffectType._internal_od) && !arg0.isEnabled(EffectType.field_7190) && !arg0.isEnabled(EffectType.field_7181) && arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
            var1 += 'uniform samplerCube _cu;\n';
        }
        if (arg0.isEnabled(EffectType.field_7183)) {
            var1 += 'uniform vec4 _er;\n';
        }
        if (arg0.isEnabled(EffectType.ALPHA_ENABLED)) {
            var1 += 'uniform float _eu;\n';
        }
        var1 += UnpackRGBAUtils.getSource(arg0);
        var1 += UnpackUtils.getSource(arg0);
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += TextureAtlasLookup.getSource(arg0);
        }
        if (!arg0.isEnabled(EffectType._internal_od) && !arg0.isEnabled(EffectType.field_7190) && !arg0.isEnabled(EffectType.field_7181) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += ShadowMapFiltering.getSource(arg0);
        }
        if (!arg0.isEnabled(EffectType._internal_od) && !arg0.isEnabled(EffectType.field_7190) && !arg0.isEnabled(EffectType.field_7181) && arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += DistanceFog.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
            var1 += LightScatteringEffectShader.buildFSFunctions(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_7183)) {
            var1 += 'float _lt=_bav(gl_FragCoord.xy,_er.xy);\n';
            var1 += 'if (_lt<_er.z && (1.0/gl_FragCoord.w)<_er.w) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1 += 'vec4 _lv=_pn(_lo,_v,_x,_ls.x,_w,_z);\n';
            } else {
                var1 += 'vec4 _lv=_pn(_lo,_v,_w);\n';
            }
            if (arg0.isEnabled(EffectType.field_7189)) {
                var1 += 'vec4 _ir=_lv*_jn;\n';
            } else {
                var1 += 'vec4 _ir=_lv;\n';
            }
        } else if (arg0.isEnabled(EffectType.field_7189)) {
            var1 += 'vec4 _ir=_jn;\n';
        } else {
            var1 += 'vec4 _ir=vec4(0.0,0.0,0.0,1.0);\n';
        }

        if (!arg0.isEnabled(EffectType._internal_od) && !arg0.isEnabled(EffectType.field_7190) && !arg0.isEnabled(EffectType.field_7181)) {
            if (arg0.isEnabled(EffectType.field_7179) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                var1 += 'vec3 _lx=normalize(_lp.xyz);\n';
            }
            if (arg0.isEnabled(EffectType.field_7179)) {
                var1 += 'float _lz=dot(_lx,_n);\n';
                var1 += 'vec3 _mb=_l+_p*clamp(_lz,0.0,1.0)+_q*clamp(_lz,-1.0,0.0);\n';
                if (arg0.isEnabled(EffectType.SPECULAR_LIGHTING)) {
                    var1 += 'vec3 _md=reflect(-_n,_lx);\n';
                    var1 += 'float _mf=pow(max(dot(_md,-_fe),0.0),_ls.y)*_ir.a;\n';
                    var1 += 'vec3 _mg=_mf*_p;\n';
                    if (arg0.isEnabled(EffectType.field_7189)) {
                        var1 += '_ir.a=_jn.a;\n';
                    }
                } else {
                    var1 += 'vec3 _mg=vec3(0.0,0.0,0.0);\n';
                }
                if (arg0.isEnabled(EffectType.POINT_LIGHTING)) {
                    if (ModelGeometryFS.#field_7851.length === 0) {
                        ModelGeometryFS.#method_6089(PointLightConstants.MAX_MODEL_POINTLIGHTS);
                    }
                    var1 += ModelGeometryFS.#field_7851;
                }
            } else {
                var1 += 'vec3 _mb=vec3(1.0,1.0,1.0);\n';
            }
            if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var1 += 'float _kj=_ku(_lr,_bm,_bj,_bo,_ls.z);\n';
            } else {
                var1 += 'float _kj=1.0;\n';
            }
            if (arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
                var1 += 'vec3 _mh=reflect(-_fe,-_lx);\n';
                var1 += '_mh.x=-_mh.x;\n';
                var1 += '_mh.y=-_mh.y;\n';
                var1 += '_ir.rgb=textureCube(_cu,_mh).rgb*_ir.a+_ir.rgb*(1.0-_ir.a);\n';
                if (arg0.isEnabled(EffectType.field_7189)) {
                    var1 += '_ir.a=_jn.a;\n';
                }
            }
        }
        if (arg0.isEnabled(EffectType.field_7189) && arg0.isEnabled(EffectType.field_7198)) {
            var1 += '_ir.a=_jn.a;\n';
        }
        if (arg0.isEnabled(EffectType.ALPHA_ENABLED)) {
            var1 += 'if (_ir.a<=_eu) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
            var1 += 'else _ir.a=1.0;\n';
        } else if (arg0.isEnabled(EffectType.field_7197)) {
            var1 += 'if (_ir.a<=0.0) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }

        if (arg0.isEnabled(EffectType.field_7181)) {
            var1 += 'gl_FragColor=_lp*0.5+0.5;\n';
        } else if (arg0.isEnabled(EffectType._internal_od)) {
            var1 += '_ir.xyz=vec3(1.0,1.0,1.0);\n';
            var1 += 'gl_FragColor=_ir;\n';
        } else if (arg0.isEnabled(EffectType.field_7190)) {
            if (arg0.isEnabled(EffectType.field_7191)) {
                var1 += '_ir=vec4(0.0,0.0,0.0,1.0);\n';
            } else {
                var1 += '_ir=_qx(gl_FragCoord.z);\n';
            }
            var1 += 'gl_FragColor=_ir;\n';
        } else {
            if (arg0.isEnabled(EffectType.field_7179)) {
                var1 += '_ir=vec4(_ir.rgb*_mb*_kj+step(1.0,_kj)*_mg,_ir.a);\n';
            } else if (arg0.isEnabled(EffectType.field_7178)) {
                var1 += '_ir=vec4(_ir.rgb*_mb,_ir.a);\n';
            }

            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += '_ir.xyz=_bbs(_ir.xyz, _bal, _bam);\n';
            }
            if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
                var1 += '_ir=_xk(_ir,_ch,_ck,_ci);\n';
            }
            if (arg0.isEnabled(EffectType.field_7182)) {
                var1 += 'float _mj=_ei-_lm.y;\n';
                var1 += 'float _ml=0.0;\n';
                var1 += 'if (_mj>0.0) {\n';
                var1 += '	_ml=_mj/(_ei-_ek);\n';
                var1 += '	_ml=clamp(_ml,0.0,1.0);\n';
                var1 += '	_ir=_ir*(1.0-_ml)+vec4(_eg,1.0)*_ml;\n';
                var1 += '}\n';
            }
            var1 += 'gl_FragColor=_ir;\n';
        }

        var1 += '}\n';
        return var1;
    }

    // 855 obf: f.ejr._oq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (!arg0.isEnabled(EffectType._internal_od) && !arg0.isEnabled(EffectType.field_7190) && !arg0.isEnabled(EffectType.field_7181) && arg0.isEnabled(EffectType.field_7179)) {
            var1.push(ShaderElement.field_7209);
            var1.push(ShaderElement.field_7210);
            var1.push(ShaderElement.field_7211);
            var1.push(ShaderElement.field_7212);
            if (arg0.isEnabled(EffectType.POINT_LIGHTING)) {
                var1.push(ShaderElement.uPointLightPositions);
                var1.push(ShaderElement.uPointLightColours);
                var1.push(ShaderElement.uPointLightCount);
            }
        }
        if (!arg0.isEnabled(EffectType._internal_od) && !arg0.isEnabled(EffectType.field_7190) && !arg0.isEnabled(EffectType.field_7181) && (arg0.isEnabled(EffectType.SPECULAR_LIGHTING) || arg0.isEnabled(EffectType.ENVIRONMENT_CUBE))) {
            var1.push(ShaderElement.field_7261);
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1.push(ShaderElement.uTextureAtlasPrimary);
            var1.push(ShaderElement.uAtlasMetaPrimary);
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1.push(ShaderElement.uTextureAtlasSecondary);
                var1.push(ShaderElement.uAtlasMetaSecondary);
            }
        }
        if (!arg0.isEnabled(EffectType._internal_od) && !arg0.isEnabled(EffectType.field_7190) && !arg0.isEnabled(EffectType.field_7181) && arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1.push(ShaderElement.field_7217);
            var1.push(ShaderElement.field_7216);
            var1.push(ShaderElement.field_7218);
        }
        if (!arg0.isEnabled(EffectType._internal_od) && !arg0.isEnabled(EffectType.field_7190) && !arg0.isEnabled(EffectType.field_7181) && arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1.push(ShaderElement.uFogColour);
            var1.push(ShaderElement.uFogFar);
            var1.push(ShaderElement.uFogNear);
        }
        if (!arg0.isEnabled(EffectType._internal_od) && !arg0.isEnabled(EffectType.field_7190) && !arg0.isEnabled(EffectType.field_7181) && arg0.isEnabled(EffectType.field_7182)) {
            var1.push(ShaderElement.field_7246);
            var1.push(ShaderElement.field_7247);
            var1.push(ShaderElement.field_7248);
        }
        if (!arg0.isEnabled(EffectType._internal_od) && !arg0.isEnabled(EffectType.field_7190) && !arg0.isEnabled(EffectType.field_7181) && arg0.isEnabled(EffectType.ENVIRONMENT_CUBE)) {
            var1.push(ShaderElement.field_7233);
        }
        if (arg0.isEnabled(EffectType.field_7183)) {
            var1.push(ShaderElement.field_7253);
        }
        if (arg0.isEnabled(EffectType.ALPHA_ENABLED)) {
            var1.push(ShaderElement.uAlphaTestThreshold);
        }
        return var1;
    }
}
