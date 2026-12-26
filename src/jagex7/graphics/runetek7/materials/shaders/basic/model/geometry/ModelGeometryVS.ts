import type { EffectList } from '../../../../../effects/EffectList';
import { class_89 } from '../../../../../../../unidentified/class_89';
import { AnimationConstants } from '../../../../../animation/AnimationConstants';
import { EffectType } from '../../../../../effects/EffectType';
import { ShaderElement } from '../../../ShaderElement';

// 854 obf: bootstrap.ze.a
// 854 obf: bootstrap.ze
export class ModelGeometryVS {
    private constructor() {}

    // 854 obf: bootstrap.ze._nk
    static method_241(): string {
        {
            return '';
        }
    }

    // 854 obf: bootstrap.ze._no
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'attribute vec3 _ha;\n';
        if (arg0.isEnabled(EffectType.field_322)) {
            var1 += 'attribute vec4 _he;\n';
        }
        if (arg0.isEnabled(EffectType.field_86) || (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && (arg0.isEnabled(EffectType.field_304) || arg0.isEnabled(EffectType.field_305) || arg0.isEnabled(EffectType.field_316)))) {
            var1 += 'attribute vec2 _hc;\n';
        }
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && arg0.isEnabled(EffectType.field_305) && arg0.isEnabled(EffectType.field_306)) {
            var1 += 'attribute float _hy;\n';
        }
        if (arg0.isEnabled(EffectType.field_309)) {
            var1 += 'attribute vec2 _hj;\n';
            var1 += 'attribute vec4 _hl;\n';
            var1 += 'attribute vec4 _hx;\n';
        }
        if (arg0.isEnabled(EffectType.field_310) || arg0.isEnabled(EffectType.field_317)) {
            var1 += 'attribute vec4 _hg;\n';
        }
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86)) {
            var1 += 'uniform vec3 _fb;\n';
        }
        var1 += 'uniform mat4 _g;\n';
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat4 _c;\n';
        if (arg0.isEnabled(EffectType.field_86) || (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && (arg0.isEnabled(EffectType.field_304) || arg0.isEnabled(EffectType.field_305) || arg0.isEnabled(EffectType.field_316)))) {
            var1 += 'uniform mat3 _h;\n';
        }
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86)) {
            if (arg0.isEnabled(EffectType.field_100) || arg0.isEnabled(EffectType.field_304)) {
                var1 += 'uniform vec3 _n;\n';
            }
            if (arg0.isEnabled(EffectType.field_304) && !arg0.isEnabled(EffectType.field_316)) {
                var1 += 'uniform vec3 _l;\n';
                var1 += 'uniform vec3 _o;\n';
                var1 += 'uniform vec3 _q;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_322)) {
            var1 += 'uniform vec4 _fc;\n';
        }
        if (arg0.isEnabled(EffectType.field_309)) {
            var1 += 'uniform float _bb;\n';
        }
        if (arg0.isEnabled(EffectType.field_317)) {
            var1 += 'uniform vec4 _bc[' + 3 * AnimationConstants.field_346 + '];\n';
            if (arg0.isEnabled(EffectType.field_322)) {
                var1 += 'uniform vec4 _bd[' + AnimationConstants.field_347 + '];\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && arg0.isEnabled(EffectType.field_253)) {
            var1 += 'uniform mat4 _bi;\n';
            var1 += 'const mat4 _op=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_319)) {
            var1 += 'uniform float _ef;\n';
        }
        if (arg0.isEnabled(EffectType.field_100)) {
            var1 += class_89.method_237(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && (arg0.isEnabled(EffectType.field_307) || arg0.isEnabled(EffectType.field_315))) {
            var1 += 'varying vec4 _kq;\n';
        }
        if (arg0.isEnabled(EffectType.field_322)) {
            var1 += 'varying vec4 _kr;\n';
        }
        let var2 = false;
        if (arg0.isEnabled(EffectType.field_309)) {
            var1 += 'varying vec4 _kt;\n';
            var1 += 'varying vec4 _oq;\n';
            if (arg0.isEnabled(EffectType.field_310)) {
                var2 = true;
            }
        }
        if (arg0.isEnabled(EffectType.field_86)) {
            var1 += 'varying vec4 _kv;\n';
        } else if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && (arg0.isEnabled(EffectType.field_305) || arg0.isEnabled(EffectType.field_316))) {
            var1 += 'varying vec3 _kv;\n';
        }

        let var3 = false;
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && arg0.isEnabled(EffectType.field_305) && arg0.isEnabled(EffectType.field_306)) {
            var3 = true;
        }
        let var4 = false;
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && arg0.isEnabled(EffectType.field_253)) {
            var1 += 'varying vec4 _kw;\n';
            var4 = true;
        }
        if (var2 || var3 || var4) {
            var1 += 'varying vec3 _ky;\n';
        }
        if (arg0.isEnabled(EffectType.field_100)) {
            var1 += class_89.method_238(arg0);
        }
        if (arg0.isEnabled(EffectType.field_100)) {
            var1 += class_89.method_239(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_317)) {
            var1 += 'int _or=int(_hg.y*3.0);\n';
            var1 += 'mat4 _ot=mat4(';
            var1 += 'vec4(_bc[_or].xyz,0.0),';
            var1 += 'vec4(_bc[_or].w,_bc[_or+1].xy,0.0),';
            var1 += 'vec4(_bc[_or+1].zw,_bc[_or+2].x,0.0),';
            var1 += 'vec4(_bc[_or+2].yzw,1.0));\n';
            if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && (arg0.isEnabled(EffectType.field_307) || arg0.isEnabled(EffectType.field_315))) {
                var1 += 'vec4 _ov=_g*_ot*vec4(_ha,1.0);\n';
                if (arg0.isEnabled(EffectType.field_319)) {
                    var1 += '_ov.y=clamp(_ov.y,_ef,999999.99);\n';
                }
                var1 += '_kq=_ov;\n';
                var1 += 'gl_Position=_c*_e*_ov;\n';
                if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && arg0.isEnabled(EffectType.field_253)) {
                    var1 += '_kw=_op*_bi*_ov;\n';
                }
            } else {
                var1 += 'vec4 _ov=_g*_ot*vec4(_ha,1.0);\n';
                if (arg0.isEnabled(EffectType.field_319)) {
                    var1 += '_ov.y=clamp(_ov.y,_ef,999999.99);\n';
                }
                var1 += 'gl_Position=_c*_e*_ov;\n';
                if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && arg0.isEnabled(EffectType.field_253)) {
                    var1 += '_kw=_op*_bi*_ov;\n';
                }
            }
        } else if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && (arg0.isEnabled(EffectType.field_307) || arg0.isEnabled(EffectType.field_315))) {
            var1 += 'vec4 _ov=_g*vec4(_ha,1.0);\n';
            if (arg0.isEnabled(EffectType.field_319)) {
                var1 += '_ov.y=clamp(_ov.y,_ef,999999.99);\n';
            }
            var1 += '_kq=_ov;\n';
            var1 += 'gl_Position=_c*_e*_ov;\n';
            if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && arg0.isEnabled(EffectType.field_253)) {
                var1 += '_kw=_op*_bi*_ov;\n';
            }
        } else {
            var1 += 'vec4 _ov=_g*vec4(_ha,1.0);\n';
            if (arg0.isEnabled(EffectType.field_319)) {
                var1 += '_ov.y=clamp(_ov.y,_ef,999999.99);\n';
            }
            var1 += 'gl_Position=_c*_e*_ov;\n';
            if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && arg0.isEnabled(EffectType.field_253)) {
                var1 += '_kw=_op*_bi*_ov;\n';
            }
        }

        if (arg0.isEnabled(EffectType.field_322)) {
            var1 += '_kr=_he;\n';
            if (arg0.isEnabled(EffectType.field_317)) {
                var1 += '_kr.a+=_bd[int(_hg.z)].a;\n';
            }
            var1 += '_kr+=_fc;\n';
        }
        if (arg0.isEnabled(EffectType.field_86) || (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && (arg0.isEnabled(EffectType.field_305) || arg0.isEnabled(EffectType.field_304) || arg0.isEnabled(EffectType.field_316)))) {
            var1 += 'vec2 _ox=vec2(_hc.x,_hc.y)/16384.0-2.0;\n';
            var1 += 'float _oz=dot(_ox,_ox);\n';
            var1 += 'float _pb=sqrt(1.0-_oz/4.0);\n';
            var1 += 'vec3 _pd=vec3(_ox.xy*_pb,1.0-_oz/2.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_86)) {
            if (arg0.isEnabled(EffectType.field_317)) {
                var1 += '_kv.xyz=_h*mat3(_ot)*_pd;\n';
            } else {
                var1 += '_kv.xyz=_h*_pd;\n';
            }
        } else if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323)) {
            if (arg0.isEnabled(EffectType.field_305) || arg0.isEnabled(EffectType.field_316)) {
                if (arg0.isEnabled(EffectType.field_317)) {
                    var1 += '_kv.xyz=_h*mat3(_ot)*_pd;\n';
                } else {
                    var1 += '_kv.xyz=_h*_pd;\n';
                }
            } else if (arg0.isEnabled(EffectType.field_304)) {
                if (arg0.isEnabled(EffectType.field_317)) {
                    var1 += 'vec3 _pe=_h*mat3(_ot)*_pd;\n';
                } else {
                    var1 += 'vec3 _pe=_h*_pd;\n';
                }
                var1 += 'float _le=dot(_pe,_n);\n';
                var1 += 'vec3 _pf=_l+_o*clamp(_le,0.0,1.0)+_q*clamp(_le,-1.0,0.0);\n';
                var1 += '_kr=vec4(_kr.rgb*_pf,_kr.a);\n';
            }
        }

        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && arg0.isEnabled(EffectType.field_305) && arg0.isEnabled(EffectType.field_306)) {
            var1 += '_ky.y=_hy;\n';
        }
        if (arg0.isEnabled(EffectType.field_309)) {
            var1 += '_kt.pq=_hl.st;\n';
            var1 += '_kt.st=_hj.st+((_hl.pq-32768.0)/8192.0*_bb);\n';
            var1 += '_oq=_hx;\n';
            if (arg0.isEnabled(EffectType.field_310)) {
                var1 += '_ky.x=_hg.x;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_86)) {
            var1 += '_kv=_e*_kv;\n';
            var1 += '_ov=_c*_e*_ov;\n';
            var1 += '_kv.w=_ov.z/_ov.w;\n';
        } else if (arg0.isEnabled(EffectType.field_99) || arg0.isEnabled(EffectType.field_323)) {
            var1 += 'const float _pg=-1.0;\n';
            var1 += 'gl_Position.z=max(_pg, gl_Position.z);\n';
        } else {
            if (arg0.isEnabled(EffectType.field_307) || arg0.isEnabled(EffectType.field_315)) {
                var1 += 'vec3 _io=_kq.xyz-_fb;\n';
            } else {
                var1 += 'vec3 _io=_ov.xyz-_fb;\n';
            }
            if (arg0.isEnabled(EffectType.field_253)) {
                var1 += '_ky.z=length(_io.xyz);\n';
            }
            if (arg0.isEnabled(EffectType.field_100)) {
                var1 += 'ComputeInOutScattering(_io, length(_io), _n, _rl, _rn);\n';
            }
        }

        var1 += '}\n';
        return var1;
    }

    // 854 obf: bootstrap.ze._nq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_220);
        if (arg0.isEnabled(EffectType.field_322)) {
            var1.push(ShaderElement.field_222);
        }
        if (arg0.isEnabled(EffectType.field_86) || (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && (arg0.isEnabled(EffectType.field_304) || arg0.isEnabled(EffectType.field_305) || arg0.isEnabled(EffectType.field_316)))) {
            var1.push(ShaderElement.field_221);
        }
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && arg0.isEnabled(EffectType.field_305) && arg0.isEnabled(EffectType.field_306)) {
            var1.push(ShaderElement.field_238);
        }
        if (arg0.isEnabled(EffectType.field_309)) {
            var1.push(ShaderElement.field_226);
            var1.push(ShaderElement.field_227);
        }
        if (arg0.isEnabled(EffectType.field_310) || arg0.isEnabled(EffectType.field_317)) {
            var1.push(ShaderElement.field_223);
        }
        if (arg0.isEnabled(EffectType.field_309)) {
            var1.push(ShaderElement.field_237);
        }
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86)) {
            var1.push(ShaderElement.field_187);
        }
        var1.push(ShaderElement.field_102);
        var1.push(ShaderElement.field_103);
        var1.push(ShaderElement.field_101);
        if (arg0.isEnabled(EffectType.field_86) || (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && (arg0.isEnabled(EffectType.field_304) || arg0.isEnabled(EffectType.field_305)))) {
            var1.push(ShaderElement.field_104);
        }
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86)) {
            if (arg0.isEnabled(EffectType.field_100) || arg0.isEnabled(EffectType.field_304)) {
                var1.push(ShaderElement.field_109);
            }
            if (arg0.isEnabled(EffectType.field_304) && !arg0.isEnabled(EffectType.field_316)) {
                var1.push(ShaderElement.field_108);
                var1.push(ShaderElement.field_110);
                var1.push(ShaderElement.field_111);
            }
        }
        if (arg0.isEnabled(EffectType.field_322)) {
            var1.push(ShaderElement.field_188);
        }
        if (arg0.isEnabled(EffectType.field_309)) {
            var1.push(ShaderElement.field_119);
        }
        if (arg0.isEnabled(EffectType.field_317)) {
            var1.push(ShaderElement.field_120);
            if (arg0.isEnabled(EffectType.field_322)) {
                var1.push(ShaderElement.field_121);
            }
        }
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && arg0.isEnabled(EffectType.field_253)) {
            var1.push(ShaderElement.field_124);
        }
        if (arg0.isEnabled(EffectType.field_319)) {
            var1.push(ShaderElement.field_173);
        }
        if (arg0.isEnabled(EffectType.field_100)) {
            var1.push(ShaderElement.field_141);
            var1.push(ShaderElement.field_142);
            var1.push(ShaderElement.field_143);
            var1.push(ShaderElement.field_144);
            var1.push(ShaderElement.field_145);
        }
        return var1;
    }
}
