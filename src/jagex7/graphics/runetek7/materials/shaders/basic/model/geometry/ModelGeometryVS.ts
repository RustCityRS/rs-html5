import type { EffectList } from '../../../../../effects/EffectList';
import { class_183 } from '../../../../../../../unidentified/class_183';
import { AnimationConstants } from '../../../../../animation/AnimationConstants';
import { EffectType } from '../../../../../effects/EffectType';
import { ShaderElement } from '../../../ShaderElement';

// 789 obf: bootstrap.cao.a
// 789 obf: bootstrap.cao
export class ModelGeometryVS {
    private constructor() {}

    // 789 obf: bootstrap.cao._mz
    static method_461(): string {
        {
            return '';
        }
    }

    // 789 obf: bootstrap.cao._nf
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'attribute vec3 _hb;\n';
        if (arg0.isEnabled(EffectType.field_610)) {
            var1 += 'attribute vec4 _he;\n';
        }
        if (arg0.isEnabled(EffectType.field_541) || (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && (arg0.isEnabled(EffectType.field_592) || arg0.isEnabled(EffectType.field_593) || arg0.isEnabled(EffectType.field_604)))) {
            var1 += 'attribute vec2 _hd;\n';
        }
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && arg0.isEnabled(EffectType.field_593) && arg0.isEnabled(EffectType.field_594)) {
            var1 += 'attribute float _hz;\n';
        }
        if (arg0.isEnabled(EffectType.field_597)) {
            var1 += 'attribute vec2 _hk;\n';
            var1 += 'attribute vec4 _hl;\n';
            var1 += 'attribute vec4 _hy;\n';
        }
        if (arg0.isEnabled(EffectType.field_598) || arg0.isEnabled(EffectType.field_605)) {
            var1 += 'attribute vec4 _hg;\n';
        }
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541)) {
            var1 += 'uniform vec3 _fi;\n';
        }
        var1 += 'uniform mat4 _g;\n';
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat4 _c;\n';
        if (arg0.isEnabled(EffectType.field_541) || (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && (arg0.isEnabled(EffectType.field_592) || arg0.isEnabled(EffectType.field_593) || arg0.isEnabled(EffectType.field_604)))) {
            var1 += 'uniform mat3 _h;\n';
        }
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541)) {
            if (arg0.isEnabled(EffectType.field_553) || arg0.isEnabled(EffectType.field_592)) {
                var1 += 'uniform vec3 _p;\n';
            }
            if (arg0.isEnabled(EffectType.field_592) && !arg0.isEnabled(EffectType.field_604)) {
                var1 += 'uniform vec3 _o;\n';
                var1 += 'uniform vec3 _q;\n';
                var1 += 'uniform vec3 _s;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_610)) {
            var1 += 'uniform vec4 _fk;\n';
        }
        if (arg0.isEnabled(EffectType.field_597)) {
            var1 += 'uniform float _bd;\n';
        }
        if (arg0.isEnabled(EffectType.field_605)) {
            var1 += 'uniform vec4 _bf[' + 3 * AnimationConstants.field_637 + '];\n';
            if (arg0.isEnabled(EffectType.field_610)) {
                var1 += 'uniform vec4 _bh[' + AnimationConstants.field_638 + '];\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && arg0.isEnabled(EffectType.field_251)) {
            var1 += 'uniform mat4 _bm;\n';
            var1 += 'const mat4 _ot=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_607)) {
            var1 += 'uniform float _el;\n';
        }
        if (arg0.isEnabled(EffectType.field_553)) {
            var1 += class_183.method_462(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && (arg0.isEnabled(EffectType.field_595) || arg0.isEnabled(EffectType.field_603))) {
            var1 += 'varying vec4 _kr;\n';
        }
        if (arg0.isEnabled(EffectType.field_610)) {
            var1 += 'varying vec4 _ks;\n';
        }
        let var2 = false;
        if (arg0.isEnabled(EffectType.field_597)) {
            var1 += 'varying vec4 _ku;\n';
            var1 += 'varying vec4 _ou;\n';
            if (arg0.isEnabled(EffectType.field_598)) {
                var2 = true;
            }
        }
        if (arg0.isEnabled(EffectType.field_541)) {
            var1 += 'varying vec4 _kw;\n';
        } else if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && (arg0.isEnabled(EffectType.field_593) || arg0.isEnabled(EffectType.field_604))) {
            var1 += 'varying vec3 _kw;\n';
        }

        let var3 = false;
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && arg0.isEnabled(EffectType.field_593) && arg0.isEnabled(EffectType.field_594)) {
            var3 = true;
        }
        let var4 = false;
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && arg0.isEnabled(EffectType.field_251)) {
            var1 += 'varying vec4 _kx;\n';
            var4 = true;
        }
        if (var2 || var3 || var4) {
            var1 += 'varying vec3 _ky;\n';
        }
        if (arg0.isEnabled(EffectType.field_553)) {
            var1 += class_183.method_463(arg0);
        }
        if (arg0.isEnabled(EffectType.field_553)) {
            var1 += class_183.method_464(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_605)) {
            var1 += 'int _ov=int(_hg.y*3.0);\n';
            var1 += 'mat4 _ox=mat4(';
            var1 += 'vec4(_bf[_ov].xyz,0.0),';
            var1 += 'vec4(_bf[_ov].w,_bf[_ov+1].xy,0.0),';
            var1 += 'vec4(_bf[_ov+1].zw,_bf[_ov+2].x,0.0),';
            var1 += 'vec4(_bf[_ov+2].yzw,1.0));\n';
            if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && (arg0.isEnabled(EffectType.field_595) || arg0.isEnabled(EffectType.field_603))) {
                var1 += 'vec4 _oz=_g*_ox*vec4(_hb,1.0);\n';
                if (arg0.isEnabled(EffectType.field_607)) {
                    var1 += '_oz.y=clamp(_oz.y,_el,999999.99);\n';
                }
                var1 += '_kr=_oz;\n';
                var1 += 'gl_Position=_c*_e*_oz;\n';
                if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && arg0.isEnabled(EffectType.field_251)) {
                    var1 += '_kx=_ot*_bm*_oz;\n';
                }
            } else {
                var1 += 'vec4 _oz=_g*_ox*vec4(_hb,1.0);\n';
                if (arg0.isEnabled(EffectType.field_607)) {
                    var1 += '_oz.y=clamp(_oz.y,_el,999999.99);\n';
                }
                var1 += 'gl_Position=_c*_e*_oz;\n';
                if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && arg0.isEnabled(EffectType.field_251)) {
                    var1 += '_kx=_ot*_bm*_oz;\n';
                }
            }
        } else if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && (arg0.isEnabled(EffectType.field_595) || arg0.isEnabled(EffectType.field_603))) {
            var1 += 'vec4 _oz=_g*vec4(_hb,1.0);\n';
            if (arg0.isEnabled(EffectType.field_607)) {
                var1 += '_oz.y=clamp(_oz.y,_el,999999.99);\n';
            }
            var1 += '_kr=_oz;\n';
            var1 += 'gl_Position=_c*_e*_oz;\n';
            if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && arg0.isEnabled(EffectType.field_251)) {
                var1 += '_kx=_ot*_bm*_oz;\n';
            }
        } else {
            var1 += 'vec4 _oz=_g*vec4(_hb,1.0);\n';
            if (arg0.isEnabled(EffectType.field_607)) {
                var1 += '_oz.y=clamp(_oz.y,_el,999999.99);\n';
            }
            var1 += 'gl_Position=_c*_e*_oz;\n';
            if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && arg0.isEnabled(EffectType.field_251)) {
                var1 += '_kx=_ot*_bm*_oz;\n';
            }
        }

        if (arg0.isEnabled(EffectType.field_610)) {
            var1 += '_ks=_he;\n';
            if (arg0.isEnabled(EffectType.field_605)) {
                var1 += '_ks.a+=_bh[int(_hg.z)].a;\n';
            }
            var1 += '_ks+=_fk;\n';
        }
        if (arg0.isEnabled(EffectType.field_541) || (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && (arg0.isEnabled(EffectType.field_593) || arg0.isEnabled(EffectType.field_592) || arg0.isEnabled(EffectType.field_604)))) {
            var1 += 'vec2 _pa=vec2(_hd.x,_hd.y)/16384.0-2.0;\n';
            var1 += 'float _pb=dot(_pa,_pa);\n';
            var1 += 'float _pd=sqrt(1.0-_pb/4.0);\n';
            var1 += 'vec3 _pf=vec3(_pa.xy*_pd,1.0-_pb/2.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_541)) {
            if (arg0.isEnabled(EffectType.field_605)) {
                var1 += '_kw.xyz=_h*mat3(_ox)*_pf;\n';
            } else {
                var1 += '_kw.xyz=_h*_pf;\n';
            }
        } else if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611)) {
            if (arg0.isEnabled(EffectType.field_593) || arg0.isEnabled(EffectType.field_604)) {
                if (arg0.isEnabled(EffectType.field_605)) {
                    var1 += '_kw.xyz=_h*mat3(_ox)*_pf;\n';
                } else {
                    var1 += '_kw.xyz=_h*_pf;\n';
                }
            } else if (arg0.isEnabled(EffectType.field_592)) {
                if (arg0.isEnabled(EffectType.field_605)) {
                    var1 += 'vec3 _ph=_h*mat3(_ox)*_pf;\n';
                } else {
                    var1 += 'vec3 _ph=_h*_pf;\n';
                }
                var1 += 'float _le=dot(_ph,_p);\n';
                var1 += 'vec3 _pi=_o+_q*clamp(_le,0.0,1.0)+_s*clamp(_le,-1.0,0.0);\n';
                var1 += '_ks=vec4(_ks.rgb*_pi,_ks.a);\n';
            }
        }

        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && arg0.isEnabled(EffectType.field_593) && arg0.isEnabled(EffectType.field_594)) {
            var1 += '_ky.y=_hz;\n';
        }
        if (arg0.isEnabled(EffectType.field_597)) {
            var1 += '_ku.pq=_hl.st;\n';
            var1 += '_ku.st=_hk.st+((_hl.pq-32768.0)/8192.0*_bd);\n';
            var1 += '_ou=_hy;\n';
            if (arg0.isEnabled(EffectType.field_598)) {
                var1 += '_ky.x=_hg.x;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_541)) {
            var1 += '_kw=_e*_kw;\n';
            var1 += '_oz=_c*_e*_oz;\n';
            var1 += '_kw.w=_oz.z/_oz.w;\n';
        } else if (arg0.isEnabled(EffectType.field_552) || arg0.isEnabled(EffectType.field_611)) {
            var1 += 'const float _pk=-1.0;\n';
            var1 += 'gl_Position.z=max(_pk, gl_Position.z);\n';
        } else {
            if (arg0.isEnabled(EffectType.field_595) || arg0.isEnabled(EffectType.field_603)) {
                var1 += 'vec3 _im=_kr.xyz-_fi;\n';
            } else {
                var1 += 'vec3 _im=_oz.xyz-_fi;\n';
            }
            if (arg0.isEnabled(EffectType.field_251)) {
                var1 += '_ky.z=length(_im.xyz);\n';
            }
            if (arg0.isEnabled(EffectType.field_553)) {
                var1 += 'ComputeInOutScattering(_im, length(_im), _p, _rl, _rn);\n';
            }
        }

        var1 += '}\n';
        return var1;
    }

    // 789 obf: bootstrap.cao._ng
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_459);
        if (arg0.isEnabled(EffectType.field_610)) {
            var1.push(ShaderElement.field_461);
        }
        if (arg0.isEnabled(EffectType.field_541) || (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && (arg0.isEnabled(EffectType.field_592) || arg0.isEnabled(EffectType.field_593) || arg0.isEnabled(EffectType.field_604)))) {
            var1.push(ShaderElement.field_460);
        }
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && arg0.isEnabled(EffectType.field_593) && arg0.isEnabled(EffectType.field_594)) {
            var1.push(ShaderElement.field_477);
        }
        if (arg0.isEnabled(EffectType.field_597)) {
            var1.push(ShaderElement.field_465);
            var1.push(ShaderElement.field_466);
        }
        if (arg0.isEnabled(EffectType.field_598) || arg0.isEnabled(EffectType.field_605)) {
            var1.push(ShaderElement.field_462);
        }
        if (arg0.isEnabled(EffectType.field_597)) {
            var1.push(ShaderElement.field_476);
        }
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541)) {
            var1.push(ShaderElement.field_426);
        }
        var1.push(ShaderElement.field_341);
        var1.push(ShaderElement.field_342);
        var1.push(ShaderElement.field_340);
        if (arg0.isEnabled(EffectType.field_541) || (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && (arg0.isEnabled(EffectType.field_592) || arg0.isEnabled(EffectType.field_593)))) {
            var1.push(ShaderElement.field_343);
        }
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541)) {
            if (arg0.isEnabled(EffectType.field_553) || arg0.isEnabled(EffectType.field_592)) {
                var1.push(ShaderElement.field_348);
            }
            if (arg0.isEnabled(EffectType.field_592) && !arg0.isEnabled(EffectType.field_604)) {
                var1.push(ShaderElement.field_347);
                var1.push(ShaderElement.field_349);
                var1.push(ShaderElement.field_350);
            }
        }
        if (arg0.isEnabled(EffectType.field_610)) {
            var1.push(ShaderElement.field_427);
        }
        if (arg0.isEnabled(EffectType.field_597)) {
            var1.push(ShaderElement.field_358);
        }
        if (arg0.isEnabled(EffectType.field_605)) {
            var1.push(ShaderElement.field_359);
            if (arg0.isEnabled(EffectType.field_610)) {
                var1.push(ShaderElement.field_360);
            }
        }
        if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && !arg0.isEnabled(EffectType.field_541) && arg0.isEnabled(EffectType.field_251)) {
            var1.push(ShaderElement.field_363);
        }
        if (arg0.isEnabled(EffectType.field_607)) {
            var1.push(ShaderElement.field_412);
        }
        if (arg0.isEnabled(EffectType.field_553)) {
            var1.push(ShaderElement.field_380);
            var1.push(ShaderElement.field_381);
            var1.push(ShaderElement.field_382);
            var1.push(ShaderElement.field_383);
            var1.push(ShaderElement.field_384);
        }
        return var1;
    }
}
