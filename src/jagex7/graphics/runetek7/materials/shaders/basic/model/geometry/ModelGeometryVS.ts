import type { EffectList } from '../../../../../effects/EffectList';
import { class_75 } from '../../../../../../../unidentified/class_75';
import { AnimationConstants } from '../../../../../animation/AnimationConstants';
import { EffectType } from '../../../../../effects/EffectType';
import { ShaderElement } from '../../../ShaderElement';

// 822 obf: bootstrap.bjt.a
// 822 obf: bootstrap.bjt
export class ModelGeometryVS {
    private constructor() {}

    // 822 obf: bootstrap.bjt._nc
    static method_214(): string {
        {
            return '';
        }
    }

    // 822 obf: bootstrap.bjt._ng
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'attribute vec3 _gs;\n';
        if (arg0.isEnabled(EffectType.field_140)) {
            var1 += 'attribute vec4 _gu;\n';
        }
        if (arg0.isEnabled(EffectType.field_127) || (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && (arg0.isEnabled(EffectType.field_119) || arg0.isEnabled(EffectType.field_120) || arg0.isEnabled(EffectType.field_134)))) {
            var1 += 'attribute vec2 _gt;\n';
        }
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && arg0.isEnabled(EffectType.field_120) && arg0.isEnabled(EffectType.field_121)) {
            var1 += 'attribute float _hr;\n';
        }
        if (arg0.isEnabled(EffectType.field_124)) {
            var1 += 'attribute vec2 _gz;\n';
            var1 += 'attribute vec4 _hb;\n';
            var1 += 'attribute vec4 _hq;\n';
        }
        if (arg0.isEnabled(EffectType.field_125) || arg0.isEnabled(EffectType.field_135)) {
            var1 += 'attribute vec4 _gw;\n';
        }
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127)) {
            var1 += 'uniform vec3 _ex;\n';
        }
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat4 _d;\n';
        var1 += 'uniform mat4 _c;\n';
        if (arg0.isEnabled(EffectType.field_127) || (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && (arg0.isEnabled(EffectType.field_119) || arg0.isEnabled(EffectType.field_120) || arg0.isEnabled(EffectType.field_134)))) {
            var1 += 'uniform mat3 _g;\n';
        }
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127)) {
            if (arg0.isEnabled(EffectType.field_149) || arg0.isEnabled(EffectType.field_119)) {
                var1 += 'uniform vec3 _m;\n';
            }
            if (arg0.isEnabled(EffectType.field_119) && !arg0.isEnabled(EffectType.field_134)) {
                var1 += 'uniform vec3 _k;\n';
                var1 += 'uniform vec3 _n;\n';
                var1 += 'uniform vec3 _p;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_140)) {
            var1 += 'uniform vec4 _ez;\n';
        }
        if (arg0.isEnabled(EffectType.field_124)) {
            var1 += 'uniform float _bb;\n';
        }
        if (arg0.isEnabled(EffectType.field_135)) {
            var1 += 'uniform vec4 _bc[' + 3 * AnimationConstants.field_416 + '];\n';
            if (arg0.isEnabled(EffectType.field_140)) {
                var1 += 'uniform vec4 _be[' + AnimationConstants.field_417 + '];\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && arg0.isEnabled(EffectType.field_126)) {
            var1 += 'uniform mat4 _bi;\n';
            var1 += 'const mat4 _oj=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_137)) {
            var1 += 'uniform float _ea;\n';
        }
        if (arg0.isEnabled(EffectType.field_149)) {
            var1 += class_75.method_220(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && (arg0.isEnabled(EffectType.field_122) || arg0.isEnabled(EffectType.field_132))) {
            var1 += 'varying vec4 _ki;\n';
        }
        if (arg0.isEnabled(EffectType.field_140)) {
            var1 += 'varying vec4 _kk;\n';
        }
        let var2 = false;
        if (arg0.isEnabled(EffectType.field_124)) {
            var1 += 'varying vec4 _kl;\n';
            var1 += 'varying vec4 _ol;\n';
            if (arg0.isEnabled(EffectType.field_125)) {
                var2 = true;
            }
        }
        if (arg0.isEnabled(EffectType.field_127)) {
            var1 += 'varying vec4 _kn;\n';
        } else if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && (arg0.isEnabled(EffectType.field_120) || arg0.isEnabled(EffectType.field_134))) {
            var1 += 'varying vec3 _kn;\n';
        }

        let var3 = false;
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && arg0.isEnabled(EffectType.field_120) && arg0.isEnabled(EffectType.field_121)) {
            var3 = true;
        }
        let var4 = false;
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && arg0.isEnabled(EffectType.field_126)) {
            var1 += 'varying vec4 _ko;\n';
            var4 = true;
        }
        if (var2 || var3 || var4) {
            var1 += 'varying vec3 _kq;\n';
        }
        if (arg0.isEnabled(EffectType.field_149)) {
            var1 += class_75.method_221(arg0);
        }
        if (arg0.isEnabled(EffectType.field_149)) {
            var1 += class_75.method_222(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_135)) {
            var1 += 'int _on=int(_gw.y*3.0);\n';
            var1 += 'mat4 _oo=mat4(';
            var1 += 'vec4(_bc[_on].xyz,0.0),';
            var1 += 'vec4(_bc[_on].w,_bc[_on+1].xy,0.0),';
            var1 += 'vec4(_bc[_on+1].zw,_bc[_on+2].x,0.0),';
            var1 += 'vec4(_bc[_on+2].yzw,1.0));\n';
            if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && (arg0.isEnabled(EffectType.field_122) || arg0.isEnabled(EffectType.field_132))) {
                var1 += 'vec4 _op=_e*_oo*vec4(_gs,1.0);\n';
                if (arg0.isEnabled(EffectType.field_137)) {
                    var1 += '_op.y=clamp(_op.y,_ea,999999.99);\n';
                }
                var1 += '_ki=_op;\n';
                var1 += 'gl_Position=_c*_d*_op;\n';
                if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && arg0.isEnabled(EffectType.field_126)) {
                    var1 += '_ko=_oj*_bi*_op;\n';
                }
            } else {
                var1 += 'vec4 _op=_e*_oo*vec4(_gs,1.0);\n';
                if (arg0.isEnabled(EffectType.field_137)) {
                    var1 += '_op.y=clamp(_op.y,_ea,999999.99);\n';
                }
                var1 += 'gl_Position=_c*_d*_op;\n';
                if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && arg0.isEnabled(EffectType.field_126)) {
                    var1 += '_ko=_oj*_bi*_op;\n';
                }
            }
        } else if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && (arg0.isEnabled(EffectType.field_122) || arg0.isEnabled(EffectType.field_132))) {
            var1 += 'vec4 _op=_e*vec4(_gs,1.0);\n';
            if (arg0.isEnabled(EffectType.field_137)) {
                var1 += '_op.y=clamp(_op.y,_ea,999999.99);\n';
            }
            var1 += '_ki=_op;\n';
            var1 += 'gl_Position=_c*_d*_op;\n';
            if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && arg0.isEnabled(EffectType.field_126)) {
                var1 += '_ko=_oj*_bi*_op;\n';
            }
        } else {
            var1 += 'vec4 _op=_e*vec4(_gs,1.0);\n';
            if (arg0.isEnabled(EffectType.field_137)) {
                var1 += '_op.y=clamp(_op.y,_ea,999999.99);\n';
            }
            var1 += 'gl_Position=_c*_d*_op;\n';
            if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && arg0.isEnabled(EffectType.field_126)) {
                var1 += '_ko=_oj*_bi*_op;\n';
            }
        }

        if (arg0.isEnabled(EffectType.field_140)) {
            var1 += '_kk=_gu;\n';
            if (arg0.isEnabled(EffectType.field_135)) {
                var1 += '_kk.a+=_be[int(_gw.z)].a;\n';
            }
            var1 += '_kk+=_ez;\n';
        }
        if (arg0.isEnabled(EffectType.field_127) || (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && (arg0.isEnabled(EffectType.field_120) || arg0.isEnabled(EffectType.field_119) || arg0.isEnabled(EffectType.field_134)))) {
            var1 += 'vec2 _oq=vec2(_gt.x,_gt.y)/16384.0-2.0;\n';
            var1 += 'float _os=dot(_oq,_oq);\n';
            var1 += 'float _ou=sqrt(1.0-_os/4.0);\n';
            var1 += 'vec3 _ow=vec3(_oq.xy*_ou,1.0-_os/2.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_127)) {
            if (arg0.isEnabled(EffectType.field_135)) {
                var1 += '_kn.xyz=_g*mat3(_oo)*_ow;\n';
            } else {
                var1 += '_kn.xyz=_g*_ow;\n';
            }
        } else if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141)) {
            if (arg0.isEnabled(EffectType.field_120) || arg0.isEnabled(EffectType.field_134)) {
                if (arg0.isEnabled(EffectType.field_135)) {
                    var1 += '_kn.xyz=_g*mat3(_oo)*_ow;\n';
                } else {
                    var1 += '_kn.xyz=_g*_ow;\n';
                }
            } else if (arg0.isEnabled(EffectType.field_119)) {
                if (arg0.isEnabled(EffectType.field_135)) {
                    var1 += 'vec3 _ox=_g*mat3(_oo)*_ow;\n';
                } else {
                    var1 += 'vec3 _ox=_g*_ow;\n';
                }
                var1 += 'float _kw=dot(_ox,_m);\n';
                var1 += 'vec3 _oy=_k+_n*clamp(_kw,0.0,1.0)+_p*clamp(_kw,-1.0,0.0);\n';
                var1 += '_kk=vec4(_kk.rgb*_oy,_kk.a);\n';
            }
        }

        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && arg0.isEnabled(EffectType.field_120) && arg0.isEnabled(EffectType.field_121)) {
            var1 += '_kq.y=_hr;\n';
        }
        if (arg0.isEnabled(EffectType.field_124)) {
            var1 += '_kl.pq=_hb.st;\n';
            var1 += '_kl.st=_gz.st+((_hb.pq-32768.0)/8192.0*_bb);\n';
            var1 += '_ol=_hq;\n';
            if (arg0.isEnabled(EffectType.field_125)) {
                var1 += '_kq.x=_gw.x;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_127)) {
            var1 += '_kn=_d*_kn;\n';
            var1 += '_op=_c*_d*_op;\n';
            var1 += '_kn.w=_op.z/_op.w;\n';
        } else if (arg0.isEnabled(EffectType.field_148) || arg0.isEnabled(EffectType.field_141)) {
            var1 += 'const float _pa=-1.0;\n';
            var1 += 'gl_Position.z=max(_pa, gl_Position.z);\n';
        } else {
            if (arg0.isEnabled(EffectType.field_122) || arg0.isEnabled(EffectType.field_132)) {
                var1 += 'vec3 _ie=_ki.xyz-_ex;\n';
            } else {
                var1 += 'vec3 _ie=_op.xyz-_ex;\n';
            }
            if (arg0.isEnabled(EffectType.field_126)) {
                var1 += '_kq.z=length(_ie.xyz);\n';
            }
            if (arg0.isEnabled(EffectType.field_149)) {
                var1 += 'ComputeInOutScattering(_ie, length(_ie), _m, _rb, _rc);\n';
            }
        }

        var1 += '}\n';
        return var1;
    }

    // 822 obf: bootstrap.bjt._ni
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_362);
        if (arg0.isEnabled(EffectType.field_140)) {
            var1.push(ShaderElement.field_364);
        }
        if (arg0.isEnabled(EffectType.field_127) || (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && (arg0.isEnabled(EffectType.field_119) || arg0.isEnabled(EffectType.field_120) || arg0.isEnabled(EffectType.field_134)))) {
            var1.push(ShaderElement.field_363);
        }
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && arg0.isEnabled(EffectType.field_120) && arg0.isEnabled(EffectType.field_121)) {
            var1.push(ShaderElement.field_380);
        }
        if (arg0.isEnabled(EffectType.field_124)) {
            var1.push(ShaderElement.field_368);
            var1.push(ShaderElement.field_369);
        }
        if (arg0.isEnabled(EffectType.field_125) || arg0.isEnabled(EffectType.field_135)) {
            var1.push(ShaderElement.field_365);
        }
        if (arg0.isEnabled(EffectType.field_124)) {
            var1.push(ShaderElement.field_379);
        }
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127)) {
            var1.push(ShaderElement.field_329);
        }
        var1.push(ShaderElement.field_244);
        var1.push(ShaderElement.field_245);
        var1.push(ShaderElement.field_243);
        if (arg0.isEnabled(EffectType.field_127) || (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && (arg0.isEnabled(EffectType.field_119) || arg0.isEnabled(EffectType.field_120)))) {
            var1.push(ShaderElement.field_246);
        }
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127)) {
            if (arg0.isEnabled(EffectType.field_149) || arg0.isEnabled(EffectType.field_119)) {
                var1.push(ShaderElement.field_251);
            }
            if (arg0.isEnabled(EffectType.field_119) && !arg0.isEnabled(EffectType.field_134)) {
                var1.push(ShaderElement.field_250);
                var1.push(ShaderElement.field_252);
                var1.push(ShaderElement.field_253);
            }
        }
        if (arg0.isEnabled(EffectType.field_140)) {
            var1.push(ShaderElement.field_330);
        }
        if (arg0.isEnabled(EffectType.field_124)) {
            var1.push(ShaderElement.field_261);
        }
        if (arg0.isEnabled(EffectType.field_135)) {
            var1.push(ShaderElement.field_262);
            if (arg0.isEnabled(EffectType.field_140)) {
                var1.push(ShaderElement.field_263);
            }
        }
        if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && !arg0.isEnabled(EffectType.field_127) && arg0.isEnabled(EffectType.field_126)) {
            var1.push(ShaderElement.field_266);
        }
        if (arg0.isEnabled(EffectType.field_137)) {
            var1.push(ShaderElement.field_315);
        }
        if (arg0.isEnabled(EffectType.field_149)) {
            var1.push(ShaderElement.field_283);
            var1.push(ShaderElement.field_284);
            var1.push(ShaderElement.field_285);
            var1.push(ShaderElement.field_286);
            var1.push(ShaderElement.field_287);
        }
        return var1;
    }
}
