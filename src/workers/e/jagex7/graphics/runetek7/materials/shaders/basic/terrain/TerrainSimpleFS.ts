import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { DistanceFog } from '../../shared/DistanceFog';
import { ShadowMapFiltering } from '../../shared/ShadowMapFiltering';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';

// 789 obf: e.dqm.a
// 789 obf: e.dqm
export class TerrainSimpleFS {
    private constructor() {}

    // 789 obf: e.dqm._oi
    static method_5317(): string {
        {
            return '';
        }
    }

    // 789 obf: e.dqm._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_6997)) {
            var1 += 'varying vec4 _jn;\n';
        }
        if (arg0.isEnabled(EffectType.field_6987)) {
            var1 += 'varying vec3 _lp;\n';
        }
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'varying vec4 _lr;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'varying vec4 _lo;\n';
            var1 += 'varying vec4 _rc;\n';
            var1 += 'varying vec4 _re;\n';
            var1 += 'varying vec3 _rf;\n';
        }
        if (arg0.isEnabled(EffectType.field_6990)) {
            var1 += 'varying vec4 _rh;\n';
        }
        if (arg0.isEnabled(EffectType.field_6987)) {
            var1 += 'uniform vec3 _l;\n';
            var1 += 'uniform vec3 _n;\n';
            var1 += 'uniform vec3 _p;\n';
            var1 += 'uniform vec3 _q;\n';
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
            var1 += 'uniform vec4 _bo;\n';
            var1 += 'const vec4 _ri=vec4(1.0 / (256.0 * 256.0 * 256.0),1.0 / (256.0 * 256.0),1.0 / 256.0,1.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_6989)) {
            var1 += 'uniform sampler2D _rk;\n';
            var1 += 'uniform vec2 _rm;\n';
        }
        if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += 'uniform vec4 _ch;\n';
            var1 += 'uniform float _ci;\n';
            var1 += 'uniform float _ck;\n';
        }
        if (arg0.isEnabled(EffectType.field_6991)) {
            var1 += 'uniform vec4 _er;\n';
        }
        if (arg0.isEnabled(EffectType.field_6998)) {
            var1 += 'const vec4 _qz=vec4(256*256*256,256*256,256,1.0);\n';
            var1 += 'const vec4 _rb=vec4(0,1.0/256.0,1.0/256.0,1.0/256.0);\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += TextureAtlasLookup.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += ShadowMapFiltering.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += DistanceFog.getSource(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_6991)) {
            var1 += 'float _lt=_bav(gl_FragCoord.xy,_er.xy);\n';
            var1 += 'if (_lt<_er.z && (1.0/gl_FragCoord.w)<_er.w) {\n';
            var1 += '   discard;\n';
            var1 += '   return;\n';
            var1 += '}\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1 += 'vec4 _oz=_lo;\n';
                var1 += 'float _ro=step(32768.0,_oz.w);\n';
                var1 += '_oz.w=_oz.w-_ro*65536.0;\n';
                var1 += 'vec4 _rq=_pn(_oz,_v,_x,_ro,_w,_z);\n';
                var1 += 'vec4 _rs=_rc;\n';
                var1 += 'float _ru=step(32768.0,_rs.w);\n';
                var1 += '_rs.w=_rs.w-_ru*65536.0;\n';
                var1 += 'vec4 _rv=_pn(_rs,_v,_x,_ru,_w,_z);\n';
                var1 += 'vec4 _rx=_re;\n';
                var1 += 'float _rz=step(32768.0,_rx.w);\n';
                var1 += '_rx.w=_rx.w-_rz*65536.0;\n';
                var1 += 'vec4 _sa=_pn(_rx,_v,_x,_rz,_w,_z);\n';
            } else {
                var1 += 'vec4 _rq=_pn(_lo,_v,_w);\n';
                var1 += 'vec4 _rv=_pn(_rc,_v,_w);\n';
                var1 += 'vec4 _sa=_pn(_re,_v,_w);\n';
            }
            var1 += 'vec4 _sb=vec4(_rq*_rf.x+_rv*_rf.y+_sa*_rf.z);\n';
            var1 += 'vec4 _ir=vec4(_sb.rgb*_jn.rgb,_jn.a);\n';
        } else if (arg0.isEnabled(EffectType.field_6997)) {
            var1 += 'vec4 _ir=_jn;\n';
        } else if (arg0.isEnabled(EffectType.field_6998)) {
            var1 += 'vec4 _ir=fract(gl_FragCoord.z*_qz);\n';
            var1 += '_ir-=_ir.xxyz*_rb;\n';
        }

        if (arg0.isEnabled(EffectType.field_6987)) {
            var1 += 'float _lz=max(dot(_lp,_n),0.0);\n';
            var1 += 'vec3 _sd=_l+_p*_lz-_q*_lz;\n';
        } else if (arg0.isEnabled(EffectType.field_6986)) {
            var1 += 'vec3 _sd=vec3(1.0,1.0,1.0);\n';
        }

        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += '_sd*=_ku(_lr,_bm,_bj,_bo,vViewSpaceDepth);\n';
        }
        if (arg0.isEnabled(EffectType.field_6989)) {
            var1 += '_sd*=texture2D(_rk,gl_FragCoord.xy*_rm).x;\n';
        }
        if (arg0.isEnabled(EffectType.field_6987) || arg0.isEnabled(EffectType.field_6986)) {
            var1 += '_ir=vec4(_lp.xzy*0.5+0.5,_ir.a);\n';
        }
        if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += '_ir=_xk(_ir,_ch,_ck,_ci);\n';
        }
        if (arg0.isEnabled(EffectType.field_6990)) {
            var1 += '_ir=_ir*(1.0-_rh.w)+vec4(_rh.rgb,1.0)*_rh.w;\n';
        }
        var1 += 'gl_FragColor=_ir;\n';
        var1 += '}\n';
        return var1;
    }

    // 789 obf: e.dqm._oq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_6987)) {
            var1.push(ShaderElement.field_7019);
            var1.push(ShaderElement.field_7020);
            var1.push(ShaderElement.field_7021);
            var1.push(ShaderElement.field_7022);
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
            var1.push(ShaderElement.field_7026);
            var1.push(ShaderElement.field_7027);
        }
        if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1.push(ShaderElement.uFogColour);
            var1.push(ShaderElement.uFogFar);
            var1.push(ShaderElement.uFogNear);
        }
        if (arg0.isEnabled(EffectType.field_6991)) {
            var1.push(ShaderElement.field_7062);
        }
        return var1;
    }
}
