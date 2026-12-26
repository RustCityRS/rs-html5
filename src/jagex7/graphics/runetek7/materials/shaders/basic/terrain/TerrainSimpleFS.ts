import type { EffectList } from '../../../../effects/EffectList';
import { class_90 } from '../../../../../../unidentified/class_90';
import { class_15 } from '../../../../../../unidentified/class_15';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';

// 789 obf: bootstrap.bzs.a
// 789 obf: bootstrap.bzs
export class TerrainSimpleFS {
    private constructor() {}

    // 789 obf: bootstrap.bzs._mz
    static method_461(): string {
        {
            return '';
        }
    }

    // 789 obf: bootstrap.bzs._nf
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_610)) {
            var1 += 'varying vec4 _ks;\n';
        }
        if (arg0.isEnabled(EffectType.field_593)) {
            var1 += 'varying vec3 _kw;\n';
        }
        if (arg0.isEnabled(EffectType.field_251)) {
            var1 += 'varying vec4 _kx;\n';
        }
        if (arg0.isEnabled(EffectType.field_597)) {
            var1 += 'varying vec4 _ku;\n';
            var1 += 'varying vec4 _ws;\n';
            var1 += 'varying vec4 _wu;\n';
            var1 += 'varying vec3 _ww;\n';
        }
        if (arg0.isEnabled(EffectType.field_603)) {
            var1 += 'varying vec4 _pt;\n';
        }
        if (arg0.isEnabled(EffectType.field_593)) {
            var1 += 'uniform vec3 _o;\n';
            var1 += 'uniform vec3 _p;\n';
            var1 += 'uniform vec3 _q;\n';
            var1 += 'uniform vec3 _s;\n';
        }
        if (arg0.isEnabled(EffectType.field_597)) {
            var1 += 'uniform sampler2D _w;\n';
            var1 += 'uniform vec3 _x;\n';
            if (arg0.isEnabled(EffectType.field_598)) {
                var1 += 'uniform sampler2D _z;\n';
                var1 += 'uniform vec3 _ba;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_251)) {
            var1 += 'uniform sampler2D _bn;\n';
            var1 += 'uniform float _bl;\n';
            var1 += 'uniform vec4 _bp;\n';
            var1 += 'const vec4 _wx=vec4(1.0 / (256.0 * 256.0 * 256.0),1.0 / (256.0 * 256.0),1.0 / 256.0,1.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_541)) {
            var1 += 'uniform sampler2D _wz;\n';
            var1 += 'uniform vec2 _xa;\n';
        }
        if (arg0.isEnabled(EffectType.field_602)) {
            var1 += 'uniform vec4 _ch;\n';
            var1 += 'uniform float _cj;\n';
            var1 += 'uniform float _cl;\n';
        }
        if (arg0.isEnabled(EffectType.field_549)) {
            var1 += 'uniform vec4 _eo;\n';
        }
        if (arg0.isEnabled(EffectType.field_611)) {
            var1 += 'const vec4 _wp=vec4(256*256*256,256*256,256,1.0);\n';
            var1 += 'const vec4 _wq=vec4(0,1.0/256.0,1.0/256.0,1.0/256.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_597)) {
            var1 += TextureAtlasLookup.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_251)) {
            var1 += class_90.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_602)) {
            var1 += class_15.getSource(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_549)) {
            var1 += 'float _kz=_rw(gl_FragCoord.xy,_eo.xy);\n';
            var1 += 'if (_kz<_eo.z && (1.0/gl_FragCoord.w)<_eo.w) {\n';
            var1 += '   discard;\n';
            var1 += '   return;\n';
            var1 += '}\n';
        }
        if (arg0.isEnabled(EffectType.field_597)) {
            if (arg0.isEnabled(EffectType.field_598)) {
                var1 += 'vec4 _pz=_ku;\n';
                var1 += 'float _qb=step(32768.0,_pz.w);\n';
                var1 += '_pz.w=_pz.w-_qb*65536.0;\n';
                var1 += 'vec4 _qd=_wl(_pz,_w,_z,_qb,_x,_ba);\n';
                var1 += 'vec4 _qf=_ws;\n';
                var1 += 'float _qh=step(32768.0,_qf.w);\n';
                var1 += '_qf.w=_qf.w-_qh*65536.0;\n';
                var1 += 'vec4 _qj=_wl(_qf,_w,_z,_qh,_x,_ba);\n';
                var1 += 'vec4 _qk=_wu;\n';
                var1 += 'float _qm=step(32768.0,_qk.w);\n';
                var1 += '_qk.w=_qk.w-_qm*65536.0;\n';
                var1 += 'vec4 _qo=_wl(_qk,_w,_z,_qm,_x,_ba);\n';
            } else {
                var1 += 'vec4 _qd=_wl(_ku,_w,_x);\n';
                var1 += 'vec4 _qj=_wl(_ws,_w,_x);\n';
                var1 += 'vec4 _qo=_wl(_wu,_w,_x);\n';
            }
            var1 += 'vec4 _qp=vec4(_qd*_ww.x+_qj*_ww.y+_qo*_ww.z);\n';
            var1 += 'vec4 _ij=vec4(_qp.rgb*_ks.rgb,_ks.a);\n';
        } else if (arg0.isEnabled(EffectType.field_610)) {
            var1 += 'vec4 _ij=_ks;\n';
        } else if (arg0.isEnabled(EffectType.field_611)) {
            var1 += 'vec4 _ij=fract(gl_FragCoord.z*_wp);\n';
            var1 += '_ij-=_ij.xxyz*_wq;\n';
        }

        if (arg0.isEnabled(EffectType.field_593)) {
            var1 += 'float _le=max(dot(_kw,_p),0.0);\n';
            var1 += 'vec3 _pi=_o+_q*_le-_s*_le;\n';
        } else if (arg0.isEnabled(EffectType.field_592)) {
            var1 += 'vec3 _pi=vec3(1.0,1.0,1.0);\n';
        }

        if (arg0.isEnabled(EffectType.field_251)) {
            var1 += '_pi*=_kf(_kx,_bn,_bl,_bp,vViewSpaceDepth);\n';
        }
        if (arg0.isEnabled(EffectType.field_541)) {
            var1 += '_pi*=texture2D(_wz,gl_FragCoord.xy*_xa).x;\n';
        }
        if (arg0.isEnabled(EffectType.field_593) || arg0.isEnabled(EffectType.field_592)) {
            var1 += '_ij=vec4(_kw.xzy*0.5+0.5,_ij.a);\n';
        }
        if (arg0.isEnabled(EffectType.field_602)) {
            var1 += '_ij=_zw(_ij,_ch,_cl,_cj);\n';
        }
        if (arg0.isEnabled(EffectType.field_603)) {
            var1 += '_ij=_ij*(1.0-_pt.w)+vec4(_pt.rgb,1.0)*_pt.w;\n';
        }
        var1 += 'gl_FragColor=_ij;\n';
        var1 += '}\n';
        return var1;
    }

    // 789 obf: bootstrap.bzs._ng
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_593)) {
            var1.push(ShaderElement.field_347);
            var1.push(ShaderElement.field_348);
            var1.push(ShaderElement.field_349);
            var1.push(ShaderElement.field_350);
        }
        if (arg0.isEnabled(EffectType.field_597)) {
            var1.push(ShaderElement.field_353);
            var1.push(ShaderElement.field_354);
            if (arg0.isEnabled(EffectType.field_598)) {
                var1.push(ShaderElement.field_355);
                var1.push(ShaderElement.field_356);
            }
        }
        if (arg0.isEnabled(EffectType.field_251)) {
            var1.push(ShaderElement.field_364);
            var1.push(ShaderElement.field_362);
            var1.push(ShaderElement.field_365);
        }
        if (arg0.isEnabled(EffectType.field_602)) {
            var1.push(ShaderElement.field_377);
            var1.push(ShaderElement.field_378);
            var1.push(ShaderElement.field_379);
        }
        if (arg0.isEnabled(EffectType.field_549)) {
            var1.push(ShaderElement.field_414);
        }
        return var1;
    }
}
