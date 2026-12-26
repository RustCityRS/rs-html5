import type { EffectList } from '../../../../effects/EffectList';
import { class_134 } from '../../../../../../unidentified/class_134';
import { class_41 } from '../../../../../../unidentified/class_41';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';

// 780 obf: bootstrap.bot.a
// 780 obf: bootstrap.bot
export class TerrainSimpleFS {
    private constructor() {}

    // 780 obf: bootstrap.bot._mp
    static method_135(): string {
        {
            return '';
        }
    }

    // 780 obf: bootstrap.bot._mq
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_304)) {
            var1 += 'varying vec4 _kl;\n';
        }
        if (arg0.isEnabled(EffectType.field_284)) {
            var1 += 'varying vec3 _kp;\n';
        }
        if (arg0.isEnabled(EffectType.field_290)) {
            var1 += 'varying vec4 _kq;\n';
        }
        if (arg0.isEnabled(EffectType.field_288)) {
            var1 += 'varying vec4 _kn;\n';
            var1 += 'varying vec4 _wb;\n';
            var1 += 'varying vec4 _wd;\n';
            var1 += 'varying vec3 _we;\n';
        }
        if (arg0.isEnabled(EffectType.field_296)) {
            var1 += 'varying vec4 _pl;\n';
        }
        if (arg0.isEnabled(EffectType.field_284)) {
            var1 += 'uniform vec3 _n;\n';
            var1 += 'uniform vec3 _p;\n';
            var1 += 'uniform vec3 _q;\n';
            var1 += 'uniform vec3 _s;\n';
        }
        if (arg0.isEnabled(EffectType.field_288)) {
            var1 += 'uniform sampler2D _w;\n';
            var1 += 'uniform vec3 _x;\n';
            if (arg0.isEnabled(EffectType.field_289)) {
                var1 += 'uniform sampler2D _y;\n';
                var1 += 'uniform vec3 _z;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_290)) {
            var1 += 'uniform sampler2D _bk;\n';
            var1 += 'uniform float _bh;\n';
            var1 += 'uniform vec4 _bm;\n';
            var1 += 'const vec4 _wg=vec4(1.0 / (256.0 * 256.0 * 256.0),1.0 / (256.0 * 256.0),1.0 / 256.0,1.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_291)) {
            var1 += 'uniform sampler2D _wh;\n';
            var1 += 'uniform vec2 _wi;\n';
        }
        if (arg0.isEnabled(EffectType.field_295)) {
            var1 += 'uniform vec4 _cd;\n';
            var1 += 'uniform float _cf;\n';
            var1 += 'uniform float _cg;\n';
        }
        if (arg0.isEnabled(EffectType.field_297)) {
            var1 += 'uniform vec4 _ef;\n';
        }
        if (arg0.isEnabled(EffectType.field_305)) {
            var1 += 'const vec4 _vx=vec4(256*256*256,256*256,256,1.0);\n';
            var1 += 'const vec4 _vz=vec4(0,1.0/256.0,1.0/256.0,1.0/256.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_288)) {
            var1 += TextureAtlasLookup.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_290)) {
            var1 += class_134.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_295)) {
            var1 += class_41.getSource(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_297)) {
            var1 += 'float _kt=_rg(gl_FragCoord.xy,_ef.xy);\n';
            var1 += 'if (_kt<_ef.z && (1.0/gl_FragCoord.w)<_ef.w) {\n';
            var1 += '   discard;\n';
            var1 += '   return;\n';
            var1 += '}\n';
        }
        if (arg0.isEnabled(EffectType.field_288)) {
            if (arg0.isEnabled(EffectType.field_289)) {
                var1 += 'vec4 _pr=_kn;\n';
                var1 += 'float _ps=step(32768.0,_pr.w);\n';
                var1 += '_pr.w=_pr.w-_ps*65536.0;\n';
                var1 += 'vec4 _pt=_vr(_pr,_w,_y,_ps,_x,_z);\n';
                var1 += 'vec4 _pv=_wb;\n';
                var1 += 'float _pw=step(32768.0,_pv.w);\n';
                var1 += '_pv.w=_pv.w-_pw*65536.0;\n';
                var1 += 'vec4 _py=_vr(_pv,_w,_y,_pw,_x,_z);\n';
                var1 += 'vec4 _pz=_wd;\n';
                var1 += 'float _qa=step(32768.0,_pz.w);\n';
                var1 += '_pz.w=_pz.w-_qa*65536.0;\n';
                var1 += 'vec4 _qb=_vr(_pz,_w,_y,_qa,_x,_z);\n';
            } else {
                var1 += 'vec4 _pt=_vr(_kn,_w,_x);\n';
                var1 += 'vec4 _py=_vr(_wb,_w,_x);\n';
                var1 += 'vec4 _qb=_vr(_wd,_w,_x);\n';
            }
            var1 += 'vec4 _qc=vec4(_pt*_we.x+_py*_we.y+_qb*_we.z);\n';
            var1 += 'vec4 _id=vec4(_qc.rgb*_kl.rgb,_kl.a);\n';
        } else if (arg0.isEnabled(EffectType.field_304)) {
            var1 += 'vec4 _id=_kl;\n';
        } else if (arg0.isEnabled(EffectType.field_305)) {
            var1 += 'vec4 _id=fract(gl_FragCoord.z*_vx);\n';
            var1 += '_id-=_id.xxyz*_vz;\n';
        }

        if (arg0.isEnabled(EffectType.field_284)) {
            var1 += 'float _kx=max(dot(_kp,_p),0.0);\n';
            var1 += 'vec3 _oz=_n+_q*_kx-_s*_kx;\n';
        } else if (arg0.isEnabled(EffectType.field_283)) {
            var1 += 'vec3 _oz=vec3(1.0,1.0,1.0);\n';
        }

        if (arg0.isEnabled(EffectType.field_290)) {
            var1 += '_oz*=_jz(_kq,_bk,_bh,_bm,vViewSpaceDepth);\n';
        }
        if (arg0.isEnabled(EffectType.field_291)) {
            var1 += '_oz*=texture2D(_wh,gl_FragCoord.xy*_wi).x;\n';
        }
        if (arg0.isEnabled(EffectType.field_284) || arg0.isEnabled(EffectType.field_283)) {
            var1 += '_id=vec4(_kp.xzy*0.5+0.5,_id.a);\n';
        }
        if (arg0.isEnabled(EffectType.field_295)) {
            var1 += '_id=_zi(_id,_cd,_cg,_cf);\n';
        }
        if (arg0.isEnabled(EffectType.field_296)) {
            var1 += '_id=_id*(1.0-_pl.w)+vec4(_pl.rgb,1.0)*_pl.w;\n';
        }
        var1 += 'gl_FragColor=_id;\n';
        var1 += '}\n';
        return var1;
    }

    // 780 obf: bootstrap.bot._mu
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_284)) {
            var1.push(ShaderElement.field_70);
            var1.push(ShaderElement.field_71);
            var1.push(ShaderElement.field_72);
            var1.push(ShaderElement.field_73);
        }
        if (arg0.isEnabled(EffectType.field_288)) {
            var1.push(ShaderElement.field_76);
            var1.push(ShaderElement.field_77);
            if (arg0.isEnabled(EffectType.field_289)) {
                var1.push(ShaderElement.field_78);
                var1.push(ShaderElement.field_79);
            }
        }
        if (arg0.isEnabled(EffectType.field_290)) {
            var1.push(ShaderElement.field_87);
            var1.push(ShaderElement.field_85);
            var1.push(ShaderElement.field_88);
        }
        if (arg0.isEnabled(EffectType.field_295)) {
            var1.push(ShaderElement.field_100);
            var1.push(ShaderElement.field_101);
            var1.push(ShaderElement.field_102);
        }
        if (arg0.isEnabled(EffectType.field_297)) {
            var1.push(ShaderElement.field_137);
        }
        return var1;
    }
}
