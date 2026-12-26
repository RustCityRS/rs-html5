import type { EffectList } from '../../../../effects/EffectList';
import { class_79 } from '../../../../../../unidentified/class_79';
import { class_43 } from '../../../../../../unidentified/class_43';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';

// 831 obf: bootstrap.lt.a
// 831 obf: bootstrap.lt
export class TerrainSimpleFS {
    private constructor() {}

    // 831 obf: bootstrap.lt._nj
    static method_347(): string {
        {
            return '';
        }
    }

    // 831 obf: bootstrap.lt._nv
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_680)) {
            var1 += 'varying vec4 _le;\n';
        }
        if (arg0.isEnabled(EffectType.field_662)) {
            var1 += 'varying vec3 _lg;\n';
        }
        if (arg0.isEnabled(EffectType.field_668)) {
            var1 += 'varying vec4 _li;\n';
        }
        if (arg0.isEnabled(EffectType.field_666)) {
            var1 += 'varying vec4 _lf;\n';
            var1 += 'varying vec4 _wu;\n';
            var1 += 'varying vec4 _wv;\n';
            var1 += 'varying vec3 _wx;\n';
        }
        if (arg0.isEnabled(EffectType.field_673)) {
            var1 += 'varying vec4 _qe;\n';
        }
        if (arg0.isEnabled(EffectType.field_662)) {
            var1 += 'uniform vec3 _m;\n';
            var1 += 'uniform vec3 _o;\n';
            var1 += 'uniform vec3 _p;\n';
            var1 += 'uniform vec3 _q;\n';
        }
        if (arg0.isEnabled(EffectType.field_666)) {
            var1 += 'uniform sampler2D _w;\n';
            var1 += 'uniform vec3 _y;\n';
            if (arg0.isEnabled(EffectType.field_667)) {
                var1 += 'uniform sampler2D _z;\n';
                var1 += 'uniform vec3 _ba;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_668)) {
            var1 += 'uniform sampler2D _bl;\n';
            var1 += 'uniform float _bi;\n';
            var1 += 'uniform vec4 _bm;\n';
            var1 += 'const vec4 _wz=vec4(1.0 / (256.0 * 256.0 * 256.0),1.0 / (256.0 * 256.0),1.0 / 256.0,1.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_644)) {
            var1 += 'uniform sampler2D _xb;\n';
            var1 += 'uniform vec2 _xd;\n';
        }
        if (arg0.isEnabled(EffectType.field_672)) {
            var1 += 'uniform vec4 _ch;\n';
            var1 += 'uniform float _ci;\n';
            var1 += 'uniform float _cj;\n';
        }
        if (arg0.isEnabled(EffectType.field_654)) {
            var1 += 'uniform vec4 _en;\n';
        }
        if (arg0.isEnabled(EffectType.field_681)) {
            var1 += 'const vec4 _wr=vec4(256*256*256,256*256,256,1.0);\n';
            var1 += 'const vec4 _ws=vec4(0,1.0/256.0,1.0/256.0,1.0/256.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_666)) {
            var1 += TextureAtlasLookup.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_668)) {
            var1 += class_79.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_672)) {
            var1 += class_43.getSource(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_654)) {
            var1 += 'float _lk=_ry(gl_FragCoord.xy,_en.xy);\n';
            var1 += 'if (_lk<_en.z && (1.0/gl_FragCoord.w)<_en.w) {\n';
            var1 += '   discard;\n';
            var1 += '   return;\n';
            var1 += '}\n';
        }
        if (arg0.isEnabled(EffectType.field_666)) {
            if (arg0.isEnabled(EffectType.field_667)) {
                var1 += 'vec4 _qi=_lf;\n';
                var1 += 'float _qj=step(32768.0,_qi.w);\n';
                var1 += '_qi.w=_qi.w-_qj*65536.0;\n';
                var1 += 'vec4 _ql=_wm(_qi,_w,_z,_qj,_y,_ba);\n';
                var1 += 'vec4 _qm=_wu;\n';
                var1 += 'float _qn=step(32768.0,_qm.w);\n';
                var1 += '_qm.w=_qm.w-_qn*65536.0;\n';
                var1 += 'vec4 _qo=_wm(_qm,_w,_z,_qn,_y,_ba);\n';
                var1 += 'vec4 _qp=_wv;\n';
                var1 += 'float _qq=step(32768.0,_qp.w);\n';
                var1 += '_qp.w=_qp.w-_qq*65536.0;\n';
                var1 += 'vec4 _qs=_wm(_qp,_w,_z,_qq,_y,_ba);\n';
            } else {
                var1 += 'vec4 _ql=_wm(_lf,_w,_y);\n';
                var1 += 'vec4 _qo=_wm(_wu,_w,_y);\n';
                var1 += 'vec4 _qs=_wm(_wv,_w,_y);\n';
            }
            var1 += 'vec4 _qu=vec4(_ql*_wx.x+_qo*_wx.y+_qs*_wx.z);\n';
            var1 += 'vec4 _iv=vec4(_qu.rgb*_le.rgb,_le.a);\n';
        } else if (arg0.isEnabled(EffectType.field_680)) {
            var1 += 'vec4 _iv=_le;\n';
        } else if (arg0.isEnabled(EffectType.field_681)) {
            var1 += 'vec4 _iv=fract(gl_FragCoord.z*_wr);\n';
            var1 += '_iv-=_iv.xxyz*_ws;\n';
        }

        if (arg0.isEnabled(EffectType.field_662)) {
            var1 += 'float _ln=max(dot(_lg,_o),0.0);\n';
            var1 += 'vec3 _pr=_m+_p*_ln-_q*_ln;\n';
        } else if (arg0.isEnabled(EffectType.field_661)) {
            var1 += 'vec3 _pr=vec3(1.0,1.0,1.0);\n';
        }

        if (arg0.isEnabled(EffectType.field_668)) {
            var1 += '_pr*=_kr(_li,_bl,_bi,_bm,vViewSpaceDepth);\n';
        }
        if (arg0.isEnabled(EffectType.field_644)) {
            var1 += '_pr*=texture2D(_xb,gl_FragCoord.xy*_xd).x;\n';
        }
        if (arg0.isEnabled(EffectType.field_662) || arg0.isEnabled(EffectType.field_661)) {
            var1 += '_iv=vec4(_lg.xzy*0.5+0.5,_iv.a);\n';
        }
        if (arg0.isEnabled(EffectType.field_672)) {
            var1 += '_iv=_bai(_iv,_ch,_cj,_ci);\n';
        }
        if (arg0.isEnabled(EffectType.field_673)) {
            var1 += '_iv=_iv*(1.0-_qe.w)+vec4(_qe.rgb,1.0)*_qe.w;\n';
        }
        var1 += 'gl_FragColor=_iv;\n';
        var1 += '}\n';
        return var1;
    }

    // 831 obf: bootstrap.lt._oa
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_662)) {
            var1.push(ShaderElement.field_715);
            var1.push(ShaderElement.field_716);
            var1.push(ShaderElement.field_717);
            var1.push(ShaderElement.field_718);
        }
        if (arg0.isEnabled(EffectType.field_666)) {
            var1.push(ShaderElement.field_721);
            var1.push(ShaderElement.field_722);
            if (arg0.isEnabled(EffectType.field_667)) {
                var1.push(ShaderElement.field_723);
                var1.push(ShaderElement.field_724);
            }
        }
        if (arg0.isEnabled(EffectType.field_668)) {
            var1.push(ShaderElement.field_732);
            var1.push(ShaderElement.field_730);
            var1.push(ShaderElement.field_733);
        }
        if (arg0.isEnabled(EffectType.field_672)) {
            var1.push(ShaderElement.field_745);
            var1.push(ShaderElement.field_746);
            var1.push(ShaderElement.field_747);
        }
        if (arg0.isEnabled(EffectType.field_654)) {
            var1.push(ShaderElement.field_782);
        }
        return var1;
    }
}
