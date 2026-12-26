import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { DistanceFog } from '../../shared/DistanceFog';
import { ShadowMapFiltering } from '../../shared/ShadowMapFiltering';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';

// 789 obf: f.fjb.a
// 789 obf: f.fjb
export class TerrainSimpleFS {
    private constructor() {}

    // 789 obf: f.fjb._oi
    static method_6309(): string {
        {
            return '';
        }
    }

    // 789 obf: f.fjb._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_8456)) {
            var1 += 'varying vec4 _jg;\n';
        }
        if (arg0.isEnabled(EffectType.field_8446)) {
            var1 += 'varying vec3 _lg;\n';
        }
        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += 'varying vec4 _li;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'varying vec4 _le;\n';
            var1 += 'varying vec4 _qp;\n';
            var1 += 'varying vec4 _qr;\n';
            var1 += 'varying vec3 _qt;\n';
        }
        if (arg0.isEnabled(EffectType.field_8449)) {
            var1 += 'varying vec4 _qu;\n';
        }
        if (arg0.isEnabled(EffectType.field_8446)) {
            var1 += 'uniform vec3 _m;\n';
            var1 += 'uniform vec3 _n;\n';
            var1 += 'uniform vec3 _o;\n';
            var1 += 'uniform vec3 _p;\n';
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
            var1 += 'uniform vec4 _bk;\n';
            var1 += 'const vec4 _qv=vec4(1.0 / (256.0 * 256.0 * 256.0),1.0 / (256.0 * 256.0),1.0 / 256.0,1.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_8448)) {
            var1 += 'uniform sampler2D _qw;\n';
            var1 += 'uniform vec2 _qx;\n';
        }
        if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += 'uniform vec4 _ce;\n';
            var1 += 'uniform float _cf;\n';
            var1 += 'uniform float _ch;\n';
        }
        if (arg0.isEnabled(EffectType.field_8450)) {
            var1 += 'uniform vec4 _ei;\n';
        }
        if (arg0.isEnabled(EffectType.field_8457)) {
            var1 += 'const vec4 _qn=vec4(256*256*256,256*256,256,1.0);\n';
            var1 += 'const vec4 _qo=vec4(0,1.0/256.0,1.0/256.0,1.0/256.0);\n';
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
        if (arg0.isEnabled(EffectType.field_8450)) {
            var1 += 'float _lk=_baf(gl_FragCoord.xy,_ei.xy);\n';
            var1 += 'if (_lk<_ei.z && (1.0/gl_FragCoord.w)<_ei.w) {\n';
            var1 += '   discard;\n';
            var1 += '   return;\n';
            var1 += '}\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1 += 'vec4 _on=_le;\n';
                var1 += 'float _qz=step(32768.0,_on.w);\n';
                var1 += '_on.w=_on.w-_qz*65536.0;\n';
                var1 += 'vec4 _rb=_oy(_on,_t,_w,_qz,_u,_x);\n';
                var1 += 'vec4 _rc=_qp;\n';
                var1 += 'float _re=step(32768.0,_rc.w);\n';
                var1 += '_rc.w=_rc.w-_re*65536.0;\n';
                var1 += 'vec4 _rf=_oy(_rc,_t,_w,_re,_u,_x);\n';
                var1 += 'vec4 _rg=_qr;\n';
                var1 += 'float _ri=step(32768.0,_rg.w);\n';
                var1 += '_rg.w=_rg.w-_ri*65536.0;\n';
                var1 += 'vec4 _rj=_oy(_rg,_t,_w,_ri,_u,_x);\n';
            } else {
                var1 += 'vec4 _rb=_oy(_le,_t,_u);\n';
                var1 += 'vec4 _rf=_oy(_qp,_t,_u);\n';
                var1 += 'vec4 _rj=_oy(_qr,_t,_u);\n';
            }
            var1 += 'vec4 _rl=vec4(_rb*_qt.x+_rf*_qt.y+_rj*_qt.z);\n';
            var1 += 'vec4 _ik=vec4(_rl.rgb*_jg.rgb,_jg.a);\n';
        } else if (arg0.isEnabled(EffectType.field_8456)) {
            var1 += 'vec4 _ik=_jg;\n';
        } else if (arg0.isEnabled(EffectType.field_8457)) {
            var1 += 'vec4 _ik=fract(gl_FragCoord.z*_qn);\n';
            var1 += '_ik-=_ik.xxyz*_qo;\n';
        }

        if (arg0.isEnabled(EffectType.field_8446)) {
            var1 += 'float _lp=max(dot(_lg,_n),0.0);\n';
            var1 += 'vec3 _rn=_m+_o*_lp-_p*_lp;\n';
        } else if (arg0.isEnabled(EffectType.field_8445)) {
            var1 += 'vec3 _rn=vec3(1.0,1.0,1.0);\n';
        }

        if (arg0.isEnabled(EffectType.SHADOW_MAP)) {
            var1 += '_rn*=_kl(_li,_bi,_bg,_bk,vViewSpaceDepth);\n';
        }
        if (arg0.isEnabled(EffectType.field_8448)) {
            var1 += '_rn*=texture2D(_qw,gl_FragCoord.xy*_qx).x;\n';
        }
        if (arg0.isEnabled(EffectType.field_8446) || arg0.isEnabled(EffectType.field_8445)) {
            var1 += '_ik=vec4(_lg.xzy*0.5+0.5,_ik.a);\n';
        }
        if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += '_ik=_ws(_ik,_ce,_ch,_cf);\n';
        }
        if (arg0.isEnabled(EffectType.field_8449)) {
            var1 += '_ik=_ik*(1.0-_qu.w)+vec4(_qu.rgb,1.0)*_qu.w;\n';
        }
        var1 += 'gl_FragColor=_ik;\n';
        var1 += '}\n';
        return var1;
    }

    // 789 obf: f.fjb._oq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_8446)) {
            var1.push(ShaderElement.field_8344);
            var1.push(ShaderElement.field_8345);
            var1.push(ShaderElement.field_8346);
            var1.push(ShaderElement.field_8347);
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
            var1.push(ShaderElement.field_8352);
        }
        if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1.push(ShaderElement.uFogColour);
            var1.push(ShaderElement.uFogFar);
            var1.push(ShaderElement.uFogNear);
        }
        if (arg0.isEnabled(EffectType.field_8450)) {
            var1.push(ShaderElement.field_8387);
        }
        return var1;
    }
}
