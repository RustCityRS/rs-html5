import type { EffectList } from '../../../../../effects/EffectList';
import { class_2 } from '../../../../../../../unidentified/class_2';
import { AnimationConstants } from '../../../../../animation/AnimationConstants';
import { EffectType } from '../../../../../effects/EffectType';
import { ShaderElement } from '../../../ShaderElement';

// 831 obf: bootstrap.qe.a
// 831 obf: bootstrap.qe
export class ModelGeometryVS {
    private constructor() {}

    // 831 obf: bootstrap.qe._nj
    static method_347(): string {
        {
            return '';
        }
    }

    // 831 obf: bootstrap.qe._nv
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'attribute vec3 _hh;\n';
        if (arg0.isEnabled(EffectType.field_680)) {
            var1 += 'attribute vec4 _hl;\n';
        }
        if (arg0.isEnabled(EffectType.field_644) || (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && (arg0.isEnabled(EffectType.field_661) || arg0.isEnabled(EffectType.field_662) || arg0.isEnabled(EffectType.field_674)))) {
            var1 += 'attribute vec2 _hj;\n';
        }
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && arg0.isEnabled(EffectType.field_662) && arg0.isEnabled(EffectType.field_663)) {
            var1 += 'attribute float _il;\n';
        }
        if (arg0.isEnabled(EffectType.field_666)) {
            var1 += 'attribute vec2 _hr;\n';
            var1 += 'attribute vec4 _ht;\n';
            var1 += 'attribute vec4 _ij;\n';
        }
        if (arg0.isEnabled(EffectType.field_667) || arg0.isEnabled(EffectType.field_675)) {
            var1 += 'attribute vec4 _hn;\n';
        }
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644)) {
            var1 += 'uniform vec3 _fg;\n';
        }
        var1 += 'uniform mat4 _f;\n';
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat4 _c;\n';
        if (arg0.isEnabled(EffectType.field_644) || (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && (arg0.isEnabled(EffectType.field_661) || arg0.isEnabled(EffectType.field_662) || arg0.isEnabled(EffectType.field_674)))) {
            var1 += 'uniform mat3 _g;\n';
        }
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644)) {
            if (arg0.isEnabled(EffectType.field_658) || arg0.isEnabled(EffectType.field_661)) {
                var1 += 'uniform vec3 _o;\n';
            }
            if (arg0.isEnabled(EffectType.field_661) && !arg0.isEnabled(EffectType.field_674)) {
                var1 += 'uniform vec3 _m;\n';
                var1 += 'uniform vec3 _p;\n';
                var1 += 'uniform vec3 _q;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_680)) {
            var1 += 'uniform vec4 _fi;\n';
        }
        if (arg0.isEnabled(EffectType.field_666)) {
            var1 += 'uniform float _bd;\n';
        }
        if (arg0.isEnabled(EffectType.field_675)) {
            var1 += 'uniform vec4 _be[' + 3 * AnimationConstants.field_946 + '];\n';
            if (arg0.isEnabled(EffectType.field_680)) {
                var1 += 'uniform vec4 _bf[' + AnimationConstants.field_947 + '];\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && arg0.isEnabled(EffectType.field_668)) {
            var1 += 'uniform mat4 _bk;\n';
            var1 += 'const mat4 _pa=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_677)) {
            var1 += 'uniform float _ej;\n';
        }
        if (arg0.isEnabled(EffectType.field_658)) {
            var1 += class_2.method_341(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && (arg0.isEnabled(EffectType.field_664) || arg0.isEnabled(EffectType.field_673))) {
            var1 += 'varying vec4 _lc;\n';
        }
        if (arg0.isEnabled(EffectType.field_680)) {
            var1 += 'varying vec4 _le;\n';
        }
        let var2 = false;
        if (arg0.isEnabled(EffectType.field_666)) {
            var1 += 'varying vec4 _lf;\n';
            var1 += 'varying vec4 _pb;\n';
            if (arg0.isEnabled(EffectType.field_667)) {
                var2 = true;
            }
        }
        if (arg0.isEnabled(EffectType.field_644)) {
            var1 += 'varying vec4 _lg;\n';
        } else if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && (arg0.isEnabled(EffectType.field_662) || arg0.isEnabled(EffectType.field_674))) {
            var1 += 'varying vec3 _lg;\n';
        }

        let var3 = false;
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && arg0.isEnabled(EffectType.field_662) && arg0.isEnabled(EffectType.field_663)) {
            var3 = true;
        }
        let var4 = false;
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && arg0.isEnabled(EffectType.field_668)) {
            var1 += 'varying vec4 _li;\n';
            var4 = true;
        }
        if (var2 || var3 || var4) {
            var1 += 'varying vec3 _lj;\n';
        }
        if (arg0.isEnabled(EffectType.field_658)) {
            var1 += class_2.method_342(arg0);
        }
        if (arg0.isEnabled(EffectType.field_658)) {
            var1 += class_2.method_343(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_675)) {
            var1 += 'int _pd=int(_hn.y*3.0);\n';
            var1 += 'mat4 _pf=mat4(';
            var1 += 'vec4(_be[_pd].xyz,0.0),';
            var1 += 'vec4(_be[_pd].w,_be[_pd+1].xy,0.0),';
            var1 += 'vec4(_be[_pd+1].zw,_be[_pd+2].x,0.0),';
            var1 += 'vec4(_be[_pd+2].yzw,1.0));\n';
            if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && (arg0.isEnabled(EffectType.field_664) || arg0.isEnabled(EffectType.field_673))) {
                var1 += 'vec4 _ph=_f*_pf*vec4(_hh,1.0);\n';
                if (arg0.isEnabled(EffectType.field_677)) {
                    var1 += '_ph.y=clamp(_ph.y,_ej,999999.99);\n';
                }
                var1 += '_lc=_ph;\n';
                var1 += 'gl_Position=_c*_e*_ph;\n';
                if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && arg0.isEnabled(EffectType.field_668)) {
                    var1 += '_li=_pa*_bk*_ph;\n';
                }
            } else {
                var1 += 'vec4 _ph=_f*_pf*vec4(_hh,1.0);\n';
                if (arg0.isEnabled(EffectType.field_677)) {
                    var1 += '_ph.y=clamp(_ph.y,_ej,999999.99);\n';
                }
                var1 += 'gl_Position=_c*_e*_ph;\n';
                if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && arg0.isEnabled(EffectType.field_668)) {
                    var1 += '_li=_pa*_bk*_ph;\n';
                }
            }
        } else if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && (arg0.isEnabled(EffectType.field_664) || arg0.isEnabled(EffectType.field_673))) {
            var1 += 'vec4 _ph=_f*vec4(_hh,1.0);\n';
            if (arg0.isEnabled(EffectType.field_677)) {
                var1 += '_ph.y=clamp(_ph.y,_ej,999999.99);\n';
            }
            var1 += '_lc=_ph;\n';
            var1 += 'gl_Position=_c*_e*_ph;\n';
            if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && arg0.isEnabled(EffectType.field_668)) {
                var1 += '_li=_pa*_bk*_ph;\n';
            }
        } else {
            var1 += 'vec4 _ph=_f*vec4(_hh,1.0);\n';
            if (arg0.isEnabled(EffectType.field_677)) {
                var1 += '_ph.y=clamp(_ph.y,_ej,999999.99);\n';
            }
            var1 += 'gl_Position=_c*_e*_ph;\n';
            if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && arg0.isEnabled(EffectType.field_668)) {
                var1 += '_li=_pa*_bk*_ph;\n';
            }
        }

        if (arg0.isEnabled(EffectType.field_680)) {
            var1 += '_le=_hl;\n';
            if (arg0.isEnabled(EffectType.field_675)) {
                var1 += '_le.a+=_bf[int(_hn.z)].a;\n';
            }
            var1 += '_le+=_fi;\n';
        }
        if (arg0.isEnabled(EffectType.field_644) || (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && (arg0.isEnabled(EffectType.field_662) || arg0.isEnabled(EffectType.field_661) || arg0.isEnabled(EffectType.field_674)))) {
            var1 += 'vec2 _pi=vec2(_hj.x,_hj.y)/16384.0-2.0;\n';
            var1 += 'float _pj=dot(_pi,_pi);\n';
            var1 += 'float _pl=sqrt(1.0-_pj/4.0);\n';
            var1 += 'vec3 _pn=vec3(_pi.xy*_pl,1.0-_pj/2.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_644)) {
            if (arg0.isEnabled(EffectType.field_675)) {
                var1 += '_lg.xyz=_g*mat3(_pf)*_pn;\n';
            } else {
                var1 += '_lg.xyz=_g*_pn;\n';
            }
        } else if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681)) {
            if (arg0.isEnabled(EffectType.field_662) || arg0.isEnabled(EffectType.field_674)) {
                if (arg0.isEnabled(EffectType.field_675)) {
                    var1 += '_lg.xyz=_g*mat3(_pf)*_pn;\n';
                } else {
                    var1 += '_lg.xyz=_g*_pn;\n';
                }
            } else if (arg0.isEnabled(EffectType.field_661)) {
                if (arg0.isEnabled(EffectType.field_675)) {
                    var1 += 'vec3 _pp=_g*mat3(_pf)*_pn;\n';
                } else {
                    var1 += 'vec3 _pp=_g*_pn;\n';
                }
                var1 += 'float _ln=dot(_pp,_o);\n';
                var1 += 'vec3 _pr=_m+_p*clamp(_ln,0.0,1.0)+_q*clamp(_ln,-1.0,0.0);\n';
                var1 += '_le=vec4(_le.rgb*_pr,_le.a);\n';
            }
        }

        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && arg0.isEnabled(EffectType.field_662) && arg0.isEnabled(EffectType.field_663)) {
            var1 += '_lj.y=_il;\n';
        }
        if (arg0.isEnabled(EffectType.field_666)) {
            var1 += '_lf.pq=_ht.st;\n';
            var1 += '_lf.st=_hr.st+((_ht.pq-32768.0)/8192.0*_bd);\n';
            var1 += '_pb=_ij;\n';
            if (arg0.isEnabled(EffectType.field_667)) {
                var1 += '_lj.x=_hn.x;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_644)) {
            var1 += '_lg=_e*_lg;\n';
            var1 += '_ph=_c*_e*_ph;\n';
            var1 += '_lg.w=_ph.z/_ph.w;\n';
        } else if (arg0.isEnabled(EffectType.field_657) || arg0.isEnabled(EffectType.field_681)) {
            var1 += 'const float _pt=-1.0;\n';
            var1 += 'gl_Position.z=max(_pt, gl_Position.z);\n';
        } else {
            if (arg0.isEnabled(EffectType.field_664) || arg0.isEnabled(EffectType.field_673)) {
                var1 += 'vec3 _iy=_lc.xyz-_fg;\n';
            } else {
                var1 += 'vec3 _iy=_ph.xyz-_fg;\n';
            }
            if (arg0.isEnabled(EffectType.field_668)) {
                var1 += '_lj.z=length(_iy.xyz);\n';
            }
            if (arg0.isEnabled(EffectType.field_658)) {
                var1 += 'ComputeInOutScattering(_iy, length(_iy), _o, _rp, _rr);\n';
            }
        }

        var1 += '}\n';
        return var1;
    }

    // 831 obf: bootstrap.qe._oa
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_827);
        if (arg0.isEnabled(EffectType.field_680)) {
            var1.push(ShaderElement.field_829);
        }
        if (arg0.isEnabled(EffectType.field_644) || (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && (arg0.isEnabled(EffectType.field_661) || arg0.isEnabled(EffectType.field_662) || arg0.isEnabled(EffectType.field_674)))) {
            var1.push(ShaderElement.field_828);
        }
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && arg0.isEnabled(EffectType.field_662) && arg0.isEnabled(EffectType.field_663)) {
            var1.push(ShaderElement.field_845);
        }
        if (arg0.isEnabled(EffectType.field_666)) {
            var1.push(ShaderElement.field_833);
            var1.push(ShaderElement.field_834);
        }
        if (arg0.isEnabled(EffectType.field_667) || arg0.isEnabled(EffectType.field_675)) {
            var1.push(ShaderElement.field_830);
        }
        if (arg0.isEnabled(EffectType.field_666)) {
            var1.push(ShaderElement.field_844);
        }
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644)) {
            var1.push(ShaderElement.field_794);
        }
        var1.push(ShaderElement.field_709);
        var1.push(ShaderElement.field_710);
        var1.push(ShaderElement.field_708);
        if (arg0.isEnabled(EffectType.field_644) || (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && (arg0.isEnabled(EffectType.field_661) || arg0.isEnabled(EffectType.field_662)))) {
            var1.push(ShaderElement.field_711);
        }
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644)) {
            if (arg0.isEnabled(EffectType.field_658) || arg0.isEnabled(EffectType.field_661)) {
                var1.push(ShaderElement.field_716);
            }
            if (arg0.isEnabled(EffectType.field_661) && !arg0.isEnabled(EffectType.field_674)) {
                var1.push(ShaderElement.field_715);
                var1.push(ShaderElement.field_717);
                var1.push(ShaderElement.field_718);
            }
        }
        if (arg0.isEnabled(EffectType.field_680)) {
            var1.push(ShaderElement.field_795);
        }
        if (arg0.isEnabled(EffectType.field_666)) {
            var1.push(ShaderElement.field_726);
        }
        if (arg0.isEnabled(EffectType.field_675)) {
            var1.push(ShaderElement.field_727);
            if (arg0.isEnabled(EffectType.field_680)) {
                var1.push(ShaderElement.field_728);
            }
        }
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && arg0.isEnabled(EffectType.field_668)) {
            var1.push(ShaderElement.field_731);
        }
        if (arg0.isEnabled(EffectType.field_677)) {
            var1.push(ShaderElement.field_780);
        }
        if (arg0.isEnabled(EffectType.field_658)) {
            var1.push(ShaderElement.field_748);
            var1.push(ShaderElement.field_749);
            var1.push(ShaderElement.field_750);
            var1.push(ShaderElement.field_751);
            var1.push(ShaderElement.field_752);
        }
        return var1;
    }
}
