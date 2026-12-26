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

// 854 obf: f.efw.b
// 854 obf: f.efw
export class TerrainFS {
    // 854 obf: f.efw.c
    static #field_7886 = '';

    // 854 obf: f.efw.a
    static #method_6150(arg0: number): void {
        TerrainFS.#field_7886 += 'vec3 _lj;\n';
        TerrainFS.#field_7886 += 'float _ll;\n';
        for (let var1 = 0; var1 < arg0; ++var1) {
            TerrainFS.#field_7886 += '_lj=_bs[' + var1 + '].xyz-_yr.xyz;\n';
            TerrainFS.#field_7886 += '_ll=clamp(dot(_lx,normalize(_lj)),0.0,1.0);\n';
            TerrainFS.#field_7886 += '_ll*=1.0-clamp(length(_lj)*_bs[' + var1 + '].w,0.0,1.0);\n';
            TerrainFS.#field_7886 += '_ll*=clamp(_bq-' + var1 + '.0, 0.0, 1.0);\n';
            TerrainFS.#field_7886 += '_sd=_sd+_zg(float(_bu[' + var1 + ']))*_ll;\n';
        }
    }

    private constructor() {}

    // 854 obf: f.efw._oi
    static method_5457(): string {
        {
            return '';
        }
    }

    // 854 obf: f.efw._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType._internal_nv)) {
            var1 += 'varying vec4 _lp;\n';
            if (arg0.isEnabled(EffectType.field_7192)) {
                var1 += 'uniform vec4 _er;\n';
            }
            var1 += 'void main(void) {\n';
            if (arg0.isEnabled(EffectType.field_7192)) {
                var1 += 'float _lt=_bav(gl_FragCoord.xy,_er.xy);\n';
                var1 += 'if (_lt<_er.z && (1.0/gl_FragCoord.w)<_er.w) {\n';
                var1 += '   discard;\n';
                var1 += '   return;\n';
            }
            var1 += 'gl_FragColor=_lp*0.5+0.5;\n';
            var1 += '}\n';
        } else {
            if (arg0.isEnabled(EffectType.field_7198)) {
                var1 += 'varying vec4 _jn;\n';
            }
            let var2 = false;
            if (arg0.isEnabled(EffectType.field_7189)) {
                var2 = true;
            }
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1 += 'varying mat4 _lo;\n';
            }
            if (arg0.isEnabled(EffectType.field_7191)) {
                var1 += 'varying vec4 _rh;\n';
            }
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += LightScatteringEffectShader.buildVaryings(arg0);
            }
            let var3 = false;
            if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var3 = true;
            }
            if (var2 || var3) {
                var1 += 'varying vec3 _lp;\n';
                var1 += 'varying vec4 _yr;\n';
            }
            if (arg0.isEnabled(EffectType.field_7189)) {
                var1 += 'uniform vec3 _l;\n';
                var1 += 'uniform vec3 _n;\n';
                var1 += 'uniform vec3 _p;\n';
                var1 += 'uniform vec3 _q;\n';
                if (arg0.isEnabled(EffectType.POINT_LIGHTING)) {
                    var1 += 'uniform vec4 _bs[' + PointLightConstants.MAX_TERRAIN_POINTLIGHTS + '];\n';
                    var1 += 'uniform int _bu[' + PointLightConstants.MAX_TERRAIN_POINTLIGHTS + '];\n';
                    var1 += 'uniform float _bq;\n';
                }
            }
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                var1 += 'uniform sampler2D _v;\n';
                var1 += 'uniform vec3 _w;\n';
                if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                    var1 += 'uniform sampler2D _x;\n';
                    var1 += 'uniform vec3 _z;\n';
                }
            }
            if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var1 += 'uniform sampler2D _bm;\n';
                var1 += 'uniform float _bj;\n';
                var1 += 'uniform mat4 _bk;\n';
                var1 += 'uniform vec4 _bo;\n';
                var1 += 'const mat4 _wm=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
            }
            if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
                var1 += 'uniform vec4 _ch;\n';
                var1 += 'uniform float _ci;\n';
                var1 += 'uniform float _ck;\n';
            }
            if (arg0.isEnabled(EffectType.field_7192)) {
                var1 += 'uniform vec4 _er;\n';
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
            if (arg0.isEnabled(EffectType.field_7192)) {
                var1 += 'float _lt=_bav(gl_FragCoord.xy,_er.xy);\n';
                var1 += 'if (_lt<_er.z && (1.0/gl_FragCoord.w)<_er.w) {\n';
                var1 += '   discard;\n';
                var1 += '   return;\n';
                var1 += '}\n';
            }
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
                if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                    var1 += 'vec4 _oz=_lo[0];\n';
                    var1 += 'float _ro=step(32768.0,_oz.w);\n';
                    var1 += '_oz.w=_oz.w-_ro*65536.0;\n';
                    var1 += 'vec4 _rq=_pn(_oz,_v,_x,_ro,_w,_z);\n';
                    var1 += 'vec4 _rs=_lo[1];\n';
                    var1 += 'float _ru=step(32768.0,_rs.w);\n';
                    var1 += '_rs.w=_rs.w-_ru*65536.0;\n';
                    var1 += 'vec4 _rv=_pn(_rs,_v,_x,_ru,_w,_z);\n';
                    var1 += 'vec4 _rx=_lo[2];\n';
                    var1 += 'float _rz=step(32768.0,_rx.w);\n';
                    var1 += '_rx.w=_rx.w-_rz*65536.0;\n';
                    var1 += 'vec4 _sa=_pn(_rx,_v,_x,_rz,_w,_z);\n';
                } else {
                    var1 += 'vec4 _rq=_pn(_lo[0],_v,_w);\n';
                    var1 += 'vec4 _rv=_pn(_lo[1],_v,_w);\n';
                    var1 += 'vec4 _sa=_pn(_lo[2],_v,_w);\n';
                }
                var1 += 'vec4 _sb=vec4(_rq*_lo[3].x+_rv*_lo[3].y+_sa*_lo[3].z);\n';
                var1 += 'vec4 _ir=vec4(_sb.rgb*_jn.rgb,_jn.a);\n';
            } else if (arg0.isEnabled(EffectType.field_7198)) {
                var1 += 'vec4 _ir=_jn;\n';
            } else if (arg0.isEnabled(EffectType.field_7204)) {
                var1 += 'vec4 _ir=vec4(1.0,1.0,1.0,1.0);\n';
            } else if (arg0.isEnabled(EffectType.field_7199)) {
                if (arg0.isEnabled(EffectType.field_7200)) {
                    var1 += 'vec4 _ir=vec4(0.0,0.0,0.0,1.0);\n';
                } else {
                    var1 += 'vec4 _ir=_qx(gl_FragCoord.z);\n';
                }
            }

            if (arg0.isEnabled(EffectType.field_7189)) {
                var1 += 'vec3 _lx=normalize(_lp);\n';
                var1 += 'float _lz=dot(_lx,_n);\n';
                var1 += 'vec3 _sd=_l+_p*clamp(_lz,0.0,1.0)+_q*clamp(_lz,-1.0,0.0);\n';
                if (arg0.isEnabled(EffectType.POINT_LIGHTING)) {
                    if (TerrainFS.#field_7886.length === 0) {
                        TerrainFS.#method_6150(PointLightConstants.MAX_TERRAIN_POINTLIGHTS);
                    }
                    var1 += TerrainFS.#field_7886;
                }
            } else if (arg0.isEnabled(EffectType.field_7188)) {
                var1 += 'vec3 _sd=vec3(1.0,1.0,1.0);\n';
            }

            if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
                var1 += 'float _yu = _ku(_wm*_bk*vec4(_yr.xyz,1.0),_bm,_bj,_bo,_yr.w);\n';
                var1 += '_sd*=_yu;\n';
            }
            if (arg0.isEnabled(EffectType._internal_nv)) {
                var1 += '_sd*=texture2D(_rk,gl_FragCoord.xy*_rm).x;\n';
            }
            if (arg0.isEnabled(EffectType.field_7189) || arg0.isEnabled(EffectType.field_7188)) {
                var1 += '_ir=vec4(_ir.rgb*_sd,_ir.a);\n';
            }
            if (arg0.isEnabled(EffectType.LIGHT_SCATTERING)) {
                var1 += '_ir.xyz=_bbs(_ir.xyz, _bal, _bam);\n';
            }
            if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
                var1 += '_ir=_xk(_ir,_ch,_ck,_ci);\n';
            }
            if (arg0.isEnabled(EffectType.field_7191)) {
                var1 += '_ir=_ir*(1.0-_rh.w)+vec4(_rh.rgb,1.0)*_rh.w;\n';
            }
            var1 += 'gl_FragColor=_ir;\n';
            var1 += '}\n';
        }
        return var1;
    }

    // 854 obf: f.efw._oq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_7192)) {
            var1.push(ShaderElement.field_7263);
        }
        if (arg0.isEnabled(EffectType._internal_nv)) {
        } else {
            if (arg0.isEnabled(EffectType.field_7189)) {
                var1.push(ShaderElement.field_7220);
                var1.push(ShaderElement.field_7221);
                var1.push(ShaderElement.field_7222);
                var1.push(ShaderElement.field_7223);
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
                var1.push(ShaderElement.field_7227);
                var1.push(ShaderElement.field_7226);
                var1.push(ShaderElement.uSunlightViewMatrix);
                var1.push(ShaderElement.field_7228);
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
