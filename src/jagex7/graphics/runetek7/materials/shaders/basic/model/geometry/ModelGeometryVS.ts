import type { EffectList } from '../../../../../effects/EffectList';
import { class_7 } from '../../../../../../../unidentified/class_7';
import { AnimationConstants } from '../../../../../animation/AnimationConstants';
import { EffectType } from '../../../../../effects/EffectType';
import { ShaderElement } from '../../../ShaderElement';

// 855 obf: bootstrap.bca.a
// 855 obf: bootstrap.bca
export class ModelGeometryVS {
    private constructor() {}

    // 855 obf: bootstrap.bca._ni
    static method_357(): string {
        {
            return '';
        }
    }

    // 855 obf: bootstrap.bca._nk
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'attribute vec3 _hg;\n';
        if (arg0.isEnabled(EffectType.field_641)) {
            var1 += 'attribute vec4 _hi;\n';
        }
        if (arg0.isEnabled(EffectType.field_628) || (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && (arg0.isEnabled(EffectType.field_621) || arg0.isEnabled(EffectType.field_622) || arg0.isEnabled(EffectType.field_635)))) {
            var1 += 'attribute vec2 _hh;\n';
        }
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && arg0.isEnabled(EffectType.field_622) && arg0.isEnabled(EffectType.field_623)) {
            var1 += 'attribute float _if;\n';
        }
        if (arg0.isEnabled(EffectType.field_626)) {
            var1 += 'attribute vec2 _ho;\n';
            var1 += 'attribute vec4 _hq;\n';
            var1 += 'attribute vec4 _id;\n';
        }
        if (arg0.isEnabled(EffectType.field_627) || arg0.isEnabled(EffectType.field_636)) {
            var1 += 'attribute vec4 _hj;\n';
        }
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628)) {
            var1 += 'uniform vec3 _fh;\n';
        }
        var1 += 'uniform mat4 _f;\n';
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat4 _c;\n';
        if (arg0.isEnabled(EffectType.field_628) || (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && (arg0.isEnabled(EffectType.field_621) || arg0.isEnabled(EffectType.field_622) || arg0.isEnabled(EffectType.field_635)))) {
            var1 += 'uniform mat3 _g;\n';
        }
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628)) {
            if (arg0.isEnabled(EffectType.field_650) || arg0.isEnabled(EffectType.field_621)) {
                var1 += 'uniform vec3 _n;\n';
            }
            if (arg0.isEnabled(EffectType.field_621) && !arg0.isEnabled(EffectType.field_635)) {
                var1 += 'uniform vec3 _m;\n';
                var1 += 'uniform vec3 _o;\n';
                var1 += 'uniform vec3 _q;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_641)) {
            var1 += 'uniform vec4 _fj;\n';
        }
        if (arg0.isEnabled(EffectType.field_626)) {
            var1 += 'uniform float _bb;\n';
        }
        if (arg0.isEnabled(EffectType.field_636)) {
            var1 += 'uniform vec4 _bc[' + 3 * AnimationConstants.field_669 + '];\n';
            if (arg0.isEnabled(EffectType.field_641)) {
                var1 += 'uniform vec4 _be[' + AnimationConstants.field_670 + '];\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && arg0.isEnabled(EffectType.field_103)) {
            var1 += 'uniform mat4 _bj;\n';
            var1 += 'const mat4 _os=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_638)) {
            var1 += 'uniform float _em;\n';
        }
        if (arg0.isEnabled(EffectType.field_650)) {
            var1 += class_7.method_364(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && (arg0.isEnabled(EffectType.field_624) || arg0.isEnabled(EffectType.field_633))) {
            var1 += 'varying vec4 _ky;\n';
        }
        if (arg0.isEnabled(EffectType.field_641)) {
            var1 += 'varying vec4 _kz;\n';
        }
        let var2 = false;
        if (arg0.isEnabled(EffectType.field_626)) {
            var1 += 'varying vec4 _la;\n';
            var1 += 'varying vec4 _ou;\n';
            if (arg0.isEnabled(EffectType.field_627)) {
                var2 = true;
            }
        }
        if (arg0.isEnabled(EffectType.field_628)) {
            var1 += 'varying vec4 _lc;\n';
        } else if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && (arg0.isEnabled(EffectType.field_622) || arg0.isEnabled(EffectType.field_635))) {
            var1 += 'varying vec3 _lc;\n';
        }

        let var3 = false;
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && arg0.isEnabled(EffectType.field_622) && arg0.isEnabled(EffectType.field_623)) {
            var3 = true;
        }
        let var4 = false;
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && arg0.isEnabled(EffectType.field_103)) {
            var1 += 'varying vec4 _ld;\n';
            var4 = true;
        }
        if (var2 || var3 || var4) {
            var1 += 'varying vec3 _le;\n';
        }
        if (arg0.isEnabled(EffectType.field_650)) {
            var1 += class_7.method_365(arg0);
        }
        if (arg0.isEnabled(EffectType.field_650)) {
            var1 += class_7.method_366(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_636)) {
            var1 += 'int _ow=int(_hj.y*3.0);\n';
            var1 += 'mat4 _ox=mat4(';
            var1 += 'vec4(_bc[_ow].xyz,0.0),';
            var1 += 'vec4(_bc[_ow].w,_bc[_ow+1].xy,0.0),';
            var1 += 'vec4(_bc[_ow+1].zw,_bc[_ow+2].x,0.0),';
            var1 += 'vec4(_bc[_ow+2].yzw,1.0));\n';
            if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && (arg0.isEnabled(EffectType.field_624) || arg0.isEnabled(EffectType.field_633))) {
                var1 += 'vec4 _oy=_f*_ox*vec4(_hg,1.0);\n';
                if (arg0.isEnabled(EffectType.field_638)) {
                    var1 += '_oy.y=clamp(_oy.y,_em,999999.99);\n';
                }
                var1 += '_ky=_oy;\n';
                var1 += 'gl_Position=_c*_e*_oy;\n';
                if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && arg0.isEnabled(EffectType.field_103)) {
                    var1 += '_ld=_os*_bj*_oy;\n';
                }
            } else {
                var1 += 'vec4 _oy=_f*_ox*vec4(_hg,1.0);\n';
                if (arg0.isEnabled(EffectType.field_638)) {
                    var1 += '_oy.y=clamp(_oy.y,_em,999999.99);\n';
                }
                var1 += 'gl_Position=_c*_e*_oy;\n';
                if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && arg0.isEnabled(EffectType.field_103)) {
                    var1 += '_ld=_os*_bj*_oy;\n';
                }
            }
        } else if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && (arg0.isEnabled(EffectType.field_624) || arg0.isEnabled(EffectType.field_633))) {
            var1 += 'vec4 _oy=_f*vec4(_hg,1.0);\n';
            if (arg0.isEnabled(EffectType.field_638)) {
                var1 += '_oy.y=clamp(_oy.y,_em,999999.99);\n';
            }
            var1 += '_ky=_oy;\n';
            var1 += 'gl_Position=_c*_e*_oy;\n';
            if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && arg0.isEnabled(EffectType.field_103)) {
                var1 += '_ld=_os*_bj*_oy;\n';
            }
        } else {
            var1 += 'vec4 _oy=_f*vec4(_hg,1.0);\n';
            if (arg0.isEnabled(EffectType.field_638)) {
                var1 += '_oy.y=clamp(_oy.y,_em,999999.99);\n';
            }
            var1 += 'gl_Position=_c*_e*_oy;\n';
            if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && arg0.isEnabled(EffectType.field_103)) {
                var1 += '_ld=_os*_bj*_oy;\n';
            }
        }

        if (arg0.isEnabled(EffectType.field_641)) {
            var1 += '_kz=_hi;\n';
            if (arg0.isEnabled(EffectType.field_636)) {
                var1 += '_kz.a+=_be[int(_hj.z)].a;\n';
            }
            var1 += '_kz+=_fj;\n';
        }
        if (arg0.isEnabled(EffectType.field_628) || (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && (arg0.isEnabled(EffectType.field_622) || arg0.isEnabled(EffectType.field_621) || arg0.isEnabled(EffectType.field_635)))) {
            var1 += 'vec2 _pa=vec2(_hh.x,_hh.y)/16384.0-2.0;\n';
            var1 += 'float _pc=dot(_pa,_pa);\n';
            var1 += 'float _pd=sqrt(1.0-_pc/4.0);\n';
            var1 += 'vec3 _pe=vec3(_pa.xy*_pd,1.0-_pc/2.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_628)) {
            if (arg0.isEnabled(EffectType.field_636)) {
                var1 += '_lc.xyz=_g*mat3(_ox)*_pe;\n';
            } else {
                var1 += '_lc.xyz=_g*_pe;\n';
            }
        } else if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642)) {
            if (arg0.isEnabled(EffectType.field_622) || arg0.isEnabled(EffectType.field_635)) {
                if (arg0.isEnabled(EffectType.field_636)) {
                    var1 += '_lc.xyz=_g*mat3(_ox)*_pe;\n';
                } else {
                    var1 += '_lc.xyz=_g*_pe;\n';
                }
            } else if (arg0.isEnabled(EffectType.field_621)) {
                if (arg0.isEnabled(EffectType.field_636)) {
                    var1 += 'vec3 _pf=_g*mat3(_ox)*_pe;\n';
                } else {
                    var1 += 'vec3 _pf=_g*_pe;\n';
                }
                var1 += 'float _li=dot(_pf,_n);\n';
                var1 += 'vec3 _ph=_m+_o*clamp(_li,0.0,1.0)+_q*clamp(_li,-1.0,0.0);\n';
                var1 += '_kz=vec4(_kz.rgb*_ph,_kz.a);\n';
            }
        }

        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && arg0.isEnabled(EffectType.field_622) && arg0.isEnabled(EffectType.field_623)) {
            var1 += '_le.y=_if;\n';
        }
        if (arg0.isEnabled(EffectType.field_626)) {
            var1 += '_la.pq=_hq.st;\n';
            var1 += '_la.st=_ho.st+((_hq.pq-32768.0)/8192.0*_bb);\n';
            var1 += '_ou=_id;\n';
            if (arg0.isEnabled(EffectType.field_627)) {
                var1 += '_le.x=_hj.x;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_628)) {
            var1 += '_lc=_e*_lc;\n';
            var1 += '_oy=_c*_e*_oy;\n';
            var1 += '_lc.w=_oy.z/_oy.w;\n';
        } else if (arg0.isEnabled(EffectType.field_649) || arg0.isEnabled(EffectType.field_642)) {
            var1 += 'const float _pj=-1.0;\n';
            var1 += 'gl_Position.z=max(_pj, gl_Position.z);\n';
        } else {
            if (arg0.isEnabled(EffectType.field_624) || arg0.isEnabled(EffectType.field_633)) {
                var1 += 'vec3 _is=_ky.xyz-_fh;\n';
            } else {
                var1 += 'vec3 _is=_oy.xyz-_fh;\n';
            }
            if (arg0.isEnabled(EffectType.field_103)) {
                var1 += '_le.z=length(_is.xyz);\n';
            }
            if (arg0.isEnabled(EffectType.field_650)) {
                var1 += 'ComputeInOutScattering(_is, length(_is), _n, _re, _rf);\n';
            }
        }

        var1 += '}\n';
        return var1;
    }

    // 855 obf: bootstrap.bca._nq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_290);
        if (arg0.isEnabled(EffectType.field_641)) {
            var1.push(ShaderElement.field_292);
        }
        if (arg0.isEnabled(EffectType.field_628) || (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && (arg0.isEnabled(EffectType.field_621) || arg0.isEnabled(EffectType.field_622) || arg0.isEnabled(EffectType.field_635)))) {
            var1.push(ShaderElement.field_291);
        }
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && arg0.isEnabled(EffectType.field_622) && arg0.isEnabled(EffectType.field_623)) {
            var1.push(ShaderElement.field_308);
        }
        if (arg0.isEnabled(EffectType.field_626)) {
            var1.push(ShaderElement.field_296);
            var1.push(ShaderElement.field_297);
        }
        if (arg0.isEnabled(EffectType.field_627) || arg0.isEnabled(EffectType.field_636)) {
            var1.push(ShaderElement.field_293);
        }
        if (arg0.isEnabled(EffectType.field_626)) {
            var1.push(ShaderElement.field_307);
        }
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628)) {
            var1.push(ShaderElement.field_257);
        }
        var1.push(ShaderElement.field_172);
        var1.push(ShaderElement.field_173);
        var1.push(ShaderElement.field_171);
        if (arg0.isEnabled(EffectType.field_628) || (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && (arg0.isEnabled(EffectType.field_621) || arg0.isEnabled(EffectType.field_622)))) {
            var1.push(ShaderElement.field_174);
        }
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628)) {
            if (arg0.isEnabled(EffectType.field_650) || arg0.isEnabled(EffectType.field_621)) {
                var1.push(ShaderElement.field_179);
            }
            if (arg0.isEnabled(EffectType.field_621) && !arg0.isEnabled(EffectType.field_635)) {
                var1.push(ShaderElement.field_178);
                var1.push(ShaderElement.field_180);
                var1.push(ShaderElement.field_181);
            }
        }
        if (arg0.isEnabled(EffectType.field_641)) {
            var1.push(ShaderElement.field_258);
        }
        if (arg0.isEnabled(EffectType.field_626)) {
            var1.push(ShaderElement.field_189);
        }
        if (arg0.isEnabled(EffectType.field_636)) {
            var1.push(ShaderElement.field_190);
            if (arg0.isEnabled(EffectType.field_641)) {
                var1.push(ShaderElement.field_191);
            }
        }
        if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && !arg0.isEnabled(EffectType.field_628) && arg0.isEnabled(EffectType.field_103)) {
            var1.push(ShaderElement.field_194);
        }
        if (arg0.isEnabled(EffectType.field_638)) {
            var1.push(ShaderElement.field_243);
        }
        if (arg0.isEnabled(EffectType.field_650)) {
            var1.push(ShaderElement.field_211);
            var1.push(ShaderElement.field_212);
            var1.push(ShaderElement.field_213);
            var1.push(ShaderElement.field_214);
            var1.push(ShaderElement.field_215);
        }
        return var1;
    }
}
