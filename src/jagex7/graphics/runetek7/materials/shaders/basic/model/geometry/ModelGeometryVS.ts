import type { EffectList } from '../../../../../effects/EffectList';
import { class_148 } from '../../../../../../../unidentified/class_148';
import { AnimationConstants } from '../../../../../animation/AnimationConstants';
import { EffectType } from '../../../../../effects/EffectType';
import { ShaderElement } from '../../../ShaderElement';

// 780 obf: bootstrap.et.a
// 780 obf: bootstrap.et
export class ModelGeometryVS {
    private constructor() {}

    // 780 obf: bootstrap.et._mp
    static method_135(): string {
        {
            return '';
        }
    }

    // 780 obf: bootstrap.et._mq
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'attribute vec3 _gu;\n';
        if (arg0.isEnabled(EffectType.field_304)) {
            var1 += 'attribute vec4 _gw;\n';
        }
        if (arg0.isEnabled(EffectType.field_291) || (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && (arg0.isEnabled(EffectType.field_283) || arg0.isEnabled(EffectType.field_284) || arg0.isEnabled(EffectType.field_298)))) {
            var1 += 'attribute vec2 _gv;\n';
        }
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && arg0.isEnabled(EffectType.field_284) && arg0.isEnabled(EffectType.field_285)) {
            var1 += 'attribute float _ht;\n';
        }
        if (arg0.isEnabled(EffectType.field_288)) {
            var1 += 'attribute vec2 _hc;\n';
            var1 += 'attribute vec4 _hd;\n';
            var1 += 'attribute vec4 _hr;\n';
        }
        if (arg0.isEnabled(EffectType.field_289) || arg0.isEnabled(EffectType.field_299)) {
            var1 += 'attribute vec4 _gx;\n';
        }
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291)) {
            var1 += 'uniform vec3 _ez;\n';
        }
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat4 _d;\n';
        var1 += 'uniform mat4 _b;\n';
        if (arg0.isEnabled(EffectType.field_291) || (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && (arg0.isEnabled(EffectType.field_283) || arg0.isEnabled(EffectType.field_284) || arg0.isEnabled(EffectType.field_298)))) {
            var1 += 'uniform mat3 _g;\n';
        }
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291)) {
            if (arg0.isEnabled(EffectType.field_313) || arg0.isEnabled(EffectType.field_283)) {
                var1 += 'uniform vec3 _p;\n';
            }
            if (arg0.isEnabled(EffectType.field_283) && !arg0.isEnabled(EffectType.field_298)) {
                var1 += 'uniform vec3 _n;\n';
                var1 += 'uniform vec3 _q;\n';
                var1 += 'uniform vec3 _s;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_304)) {
            var1 += 'uniform vec4 _fb;\n';
        }
        if (arg0.isEnabled(EffectType.field_288)) {
            var1 += 'uniform float _bb;\n';
        }
        if (arg0.isEnabled(EffectType.field_299)) {
            var1 += 'uniform vec4 _bc[' + 3 * AnimationConstants.field_478 + '];\n';
            if (arg0.isEnabled(EffectType.field_304)) {
                var1 += 'uniform vec4 _bd[' + AnimationConstants.field_479 + '];\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && arg0.isEnabled(EffectType.field_290)) {
            var1 += 'uniform mat4 _bj;\n';
            var1 += 'const mat4 _ok=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_301)) {
            var1 += 'uniform float _ed;\n';
        }
        if (arg0.isEnabled(EffectType.field_313)) {
            var1 += class_148.method_160(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && (arg0.isEnabled(EffectType.field_286) || arg0.isEnabled(EffectType.field_296))) {
            var1 += 'varying vec4 _kj;\n';
        }
        if (arg0.isEnabled(EffectType.field_304)) {
            var1 += 'varying vec4 _kl;\n';
        }
        let var2 = false;
        if (arg0.isEnabled(EffectType.field_288)) {
            var1 += 'varying vec4 _kn;\n';
            var1 += 'varying vec4 _ol;\n';
            if (arg0.isEnabled(EffectType.field_289)) {
                var2 = true;
            }
        }
        if (arg0.isEnabled(EffectType.field_291)) {
            var1 += 'varying vec4 _kp;\n';
        } else if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && (arg0.isEnabled(EffectType.field_284) || arg0.isEnabled(EffectType.field_298))) {
            var1 += 'varying vec3 _kp;\n';
        }

        let var3 = false;
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && arg0.isEnabled(EffectType.field_284) && arg0.isEnabled(EffectType.field_285)) {
            var3 = true;
        }
        let var4 = false;
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && arg0.isEnabled(EffectType.field_290)) {
            var1 += 'varying vec4 _kq;\n';
            var4 = true;
        }
        if (var2 || var3 || var4) {
            var1 += 'varying vec3 _kr;\n';
        }
        if (arg0.isEnabled(EffectType.field_313)) {
            var1 += class_148.method_161(arg0);
        }
        if (arg0.isEnabled(EffectType.field_313)) {
            var1 += class_148.method_162(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_299)) {
            var1 += 'int _om=int(_gx.y*3.0);\n';
            var1 += 'mat4 _oo=mat4(';
            var1 += 'vec4(_bc[_om].xyz,0.0),';
            var1 += 'vec4(_bc[_om].w,_bc[_om+1].xy,0.0),';
            var1 += 'vec4(_bc[_om+1].zw,_bc[_om+2].x,0.0),';
            var1 += 'vec4(_bc[_om+2].yzw,1.0));\n';
            if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && (arg0.isEnabled(EffectType.field_286) || arg0.isEnabled(EffectType.field_296))) {
                var1 += 'vec4 _oq=_e*_oo*vec4(_gu,1.0);\n';
                if (arg0.isEnabled(EffectType.field_301)) {
                    var1 += '_oq.y=clamp(_oq.y,_ed,999999.99);\n';
                }
                var1 += '_kj=_oq;\n';
                var1 += 'gl_Position=_b*_d*_oq;\n';
                if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && arg0.isEnabled(EffectType.field_290)) {
                    var1 += '_kq=_ok*_bj*_oq;\n';
                }
            } else {
                var1 += 'vec4 _oq=_e*_oo*vec4(_gu,1.0);\n';
                if (arg0.isEnabled(EffectType.field_301)) {
                    var1 += '_oq.y=clamp(_oq.y,_ed,999999.99);\n';
                }
                var1 += 'gl_Position=_b*_d*_oq;\n';
                if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && arg0.isEnabled(EffectType.field_290)) {
                    var1 += '_kq=_ok*_bj*_oq;\n';
                }
            }
        } else if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && (arg0.isEnabled(EffectType.field_286) || arg0.isEnabled(EffectType.field_296))) {
            var1 += 'vec4 _oq=_e*vec4(_gu,1.0);\n';
            if (arg0.isEnabled(EffectType.field_301)) {
                var1 += '_oq.y=clamp(_oq.y,_ed,999999.99);\n';
            }
            var1 += '_kj=_oq;\n';
            var1 += 'gl_Position=_b*_d*_oq;\n';
            if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && arg0.isEnabled(EffectType.field_290)) {
                var1 += '_kq=_ok*_bj*_oq;\n';
            }
        } else {
            var1 += 'vec4 _oq=_e*vec4(_gu,1.0);\n';
            if (arg0.isEnabled(EffectType.field_301)) {
                var1 += '_oq.y=clamp(_oq.y,_ed,999999.99);\n';
            }
            var1 += 'gl_Position=_b*_d*_oq;\n';
            if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && arg0.isEnabled(EffectType.field_290)) {
                var1 += '_kq=_ok*_bj*_oq;\n';
            }
        }

        if (arg0.isEnabled(EffectType.field_304)) {
            var1 += '_kl=_gw;\n';
            if (arg0.isEnabled(EffectType.field_299)) {
                var1 += '_kl.a+=_bd[int(_gx.z)].a;\n';
            }
            var1 += '_kl+=_fb;\n';
        }
        if (arg0.isEnabled(EffectType.field_291) || (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && (arg0.isEnabled(EffectType.field_284) || arg0.isEnabled(EffectType.field_283) || arg0.isEnabled(EffectType.field_298)))) {
            var1 += 'vec2 _or=vec2(_gv.x,_gv.y)/16384.0-2.0;\n';
            var1 += 'float _os=dot(_or,_or);\n';
            var1 += 'float _ot=sqrt(1.0-_os/4.0);\n';
            var1 += 'vec3 _ov=vec3(_or.xy*_ot,1.0-_os/2.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_291)) {
            if (arg0.isEnabled(EffectType.field_299)) {
                var1 += '_kp.xyz=_g*mat3(_oo)*_ov;\n';
            } else {
                var1 += '_kp.xyz=_g*_ov;\n';
            }
        } else if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305)) {
            if (arg0.isEnabled(EffectType.field_284) || arg0.isEnabled(EffectType.field_298)) {
                if (arg0.isEnabled(EffectType.field_299)) {
                    var1 += '_kp.xyz=_g*mat3(_oo)*_ov;\n';
                } else {
                    var1 += '_kp.xyz=_g*_ov;\n';
                }
            } else if (arg0.isEnabled(EffectType.field_283)) {
                if (arg0.isEnabled(EffectType.field_299)) {
                    var1 += 'vec3 _ox=_g*mat3(_oo)*_ov;\n';
                } else {
                    var1 += 'vec3 _ox=_g*_ov;\n';
                }
                var1 += 'float _kx=dot(_ox,_p);\n';
                var1 += 'vec3 _oz=_n+_q*clamp(_kx,0.0,1.0)+_s*clamp(_kx,-1.0,0.0);\n';
                var1 += '_kl=vec4(_kl.rgb*_oz,_kl.a);\n';
            }
        }

        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && arg0.isEnabled(EffectType.field_284) && arg0.isEnabled(EffectType.field_285)) {
            var1 += '_kr.y=_ht;\n';
        }
        if (arg0.isEnabled(EffectType.field_288)) {
            var1 += '_kn.pq=_hd.st;\n';
            var1 += '_kn.st=_hc.st+((_hd.pq-32768.0)/8192.0*_bb);\n';
            var1 += '_ol=_hr;\n';
            if (arg0.isEnabled(EffectType.field_289)) {
                var1 += '_kr.x=_gx.x;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_291)) {
            var1 += '_kp=_d*_kp;\n';
            var1 += '_oq=_b*_d*_oq;\n';
            var1 += '_kp.w=_oq.z/_oq.w;\n';
        } else if (arg0.isEnabled(EffectType.field_312) || arg0.isEnabled(EffectType.field_305)) {
            var1 += 'const float _pa=-1.0;\n';
            var1 += 'gl_Position.z=max(_pa, gl_Position.z);\n';
        } else {
            if (arg0.isEnabled(EffectType.field_286) || arg0.isEnabled(EffectType.field_296)) {
                var1 += 'vec3 _ig=_kj.xyz-_ez;\n';
            } else {
                var1 += 'vec3 _ig=_oq.xyz-_ez;\n';
            }
            if (arg0.isEnabled(EffectType.field_290)) {
                var1 += '_kr.z=length(_ig.xyz);\n';
            }
            if (arg0.isEnabled(EffectType.field_313)) {
                var1 += 'ComputeInOutScattering(_ig, length(_ig), _p, _qx, _qy);\n';
            }
        }

        var1 += '}\n';
        return var1;
    }

    // 780 obf: bootstrap.et._mu
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_182);
        if (arg0.isEnabled(EffectType.field_304)) {
            var1.push(ShaderElement.field_184);
        }
        if (arg0.isEnabled(EffectType.field_291) || (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && (arg0.isEnabled(EffectType.field_283) || arg0.isEnabled(EffectType.field_284) || arg0.isEnabled(EffectType.field_298)))) {
            var1.push(ShaderElement.field_183);
        }
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && arg0.isEnabled(EffectType.field_284) && arg0.isEnabled(EffectType.field_285)) {
            var1.push(ShaderElement.field_200);
        }
        if (arg0.isEnabled(EffectType.field_288)) {
            var1.push(ShaderElement.field_188);
            var1.push(ShaderElement.field_189);
        }
        if (arg0.isEnabled(EffectType.field_289) || arg0.isEnabled(EffectType.field_299)) {
            var1.push(ShaderElement.field_185);
        }
        if (arg0.isEnabled(EffectType.field_288)) {
            var1.push(ShaderElement.field_199);
        }
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291)) {
            var1.push(ShaderElement.field_149);
        }
        var1.push(ShaderElement.field_64);
        var1.push(ShaderElement.field_65);
        var1.push(ShaderElement.field_63);
        if (arg0.isEnabled(EffectType.field_291) || (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && (arg0.isEnabled(EffectType.field_283) || arg0.isEnabled(EffectType.field_284)))) {
            var1.push(ShaderElement.field_66);
        }
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291)) {
            if (arg0.isEnabled(EffectType.field_313) || arg0.isEnabled(EffectType.field_283)) {
                var1.push(ShaderElement.field_71);
            }
            if (arg0.isEnabled(EffectType.field_283) && !arg0.isEnabled(EffectType.field_298)) {
                var1.push(ShaderElement.field_70);
                var1.push(ShaderElement.field_72);
                var1.push(ShaderElement.field_73);
            }
        }
        if (arg0.isEnabled(EffectType.field_304)) {
            var1.push(ShaderElement.field_150);
        }
        if (arg0.isEnabled(EffectType.field_288)) {
            var1.push(ShaderElement.field_81);
        }
        if (arg0.isEnabled(EffectType.field_299)) {
            var1.push(ShaderElement.field_82);
            if (arg0.isEnabled(EffectType.field_304)) {
                var1.push(ShaderElement.field_83);
            }
        }
        if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && !arg0.isEnabled(EffectType.field_291) && arg0.isEnabled(EffectType.field_290)) {
            var1.push(ShaderElement.field_86);
        }
        if (arg0.isEnabled(EffectType.field_301)) {
            var1.push(ShaderElement.field_135);
        }
        if (arg0.isEnabled(EffectType.field_313)) {
            var1.push(ShaderElement.field_103);
            var1.push(ShaderElement.field_104);
            var1.push(ShaderElement.field_105);
            var1.push(ShaderElement.field_106);
            var1.push(ShaderElement.field_107);
        }
        return var1;
    }
}
