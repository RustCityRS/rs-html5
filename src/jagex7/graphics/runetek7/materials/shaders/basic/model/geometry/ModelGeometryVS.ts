import type { EffectList } from '../../../../../effects/EffectList';
import { class_151 } from '../../../../../../../unidentified/class_151';
import { AnimationConstants } from '../../../../../animation/AnimationConstants';
import { EffectType } from '../../../../../effects/EffectType';
import { ShaderElement } from '../../../ShaderElement';

// 783 obf: bootstrap.bfc.a
// 783 obf: bootstrap.bfc
export class ModelGeometryVS {
    private constructor() {}

    // 783 obf: bootstrap.bfc._mw
    static method_201(): string {
        {
            return '';
        }
    }

    // 783 obf: bootstrap.bfc._mz
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'attribute vec3 _gz;\n';
        if (arg0.isEnabled(EffectType.field_413)) {
            var1 += 'attribute vec4 _hc;\n';
        }
        if (arg0.isEnabled(EffectType.field_369) || (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && (arg0.isEnabled(EffectType.field_395) || arg0.isEnabled(EffectType.field_396) || arg0.isEnabled(EffectType.field_407)))) {
            var1 += 'attribute vec2 _hb;\n';
        }
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && arg0.isEnabled(EffectType.field_396) && arg0.isEnabled(EffectType.field_397)) {
            var1 += 'attribute float _id;\n';
        }
        if (arg0.isEnabled(EffectType.field_400)) {
            var1 += 'attribute vec2 _hk;\n';
            var1 += 'attribute vec4 _hl;\n';
            var1 += 'attribute vec4 _ib;\n';
        }
        if (arg0.isEnabled(EffectType.field_401) || arg0.isEnabled(EffectType.field_408)) {
            var1 += 'attribute vec4 _he;\n';
        }
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369)) {
            var1 += 'uniform vec3 _fe;\n';
        }
        var1 += 'uniform mat4 _g;\n';
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat4 _c;\n';
        if (arg0.isEnabled(EffectType.field_369) || (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && (arg0.isEnabled(EffectType.field_395) || arg0.isEnabled(EffectType.field_396) || arg0.isEnabled(EffectType.field_407)))) {
            var1 += 'uniform mat3 _h;\n';
        }
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369)) {
            if (arg0.isEnabled(EffectType.field_382) || arg0.isEnabled(EffectType.field_395)) {
                var1 += 'uniform vec3 _q;\n';
            }
            if (arg0.isEnabled(EffectType.field_395) && !arg0.isEnabled(EffectType.field_407)) {
                var1 += 'uniform vec3 _p;\n';
                var1 += 'uniform vec3 _s;\n';
                var1 += 'uniform vec3 _u;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_413)) {
            var1 += 'uniform vec4 _fg;\n';
        }
        if (arg0.isEnabled(EffectType.field_400)) {
            var1 += 'uniform float _bg;\n';
        }
        if (arg0.isEnabled(EffectType.field_408)) {
            var1 += 'uniform vec4 _bi[' + 3 * AnimationConstants.field_854 + '];\n';
            if (arg0.isEnabled(EffectType.field_413)) {
                var1 += 'uniform vec4 _bj[' + AnimationConstants.field_855 + '];\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && arg0.isEnabled(EffectType.field_151)) {
            var1 += 'uniform mat4 _bo;\n';
            var1 += 'const mat4 _ot=mat4(0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.0,0.0,0.0,0.5,0.0,0.5,0.5,0.5,1.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_410)) {
            var1 += 'uniform float _ek;\n';
        }
        if (arg0.isEnabled(EffectType.field_382)) {
            var1 += class_151.method_669(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && (arg0.isEnabled(EffectType.field_398) || arg0.isEnabled(EffectType.field_406))) {
            var1 += 'varying vec4 _kt;\n';
        }
        if (arg0.isEnabled(EffectType.field_413)) {
            var1 += 'varying vec4 _ku;\n';
        }
        let var2 = false;
        if (arg0.isEnabled(EffectType.field_400)) {
            var1 += 'varying vec4 _kv;\n';
            var1 += 'varying vec4 _ou;\n';
            if (arg0.isEnabled(EffectType.field_401)) {
                var2 = true;
            }
        }
        if (arg0.isEnabled(EffectType.field_369)) {
            var1 += 'varying vec4 _kw;\n';
        } else if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && (arg0.isEnabled(EffectType.field_396) || arg0.isEnabled(EffectType.field_407))) {
            var1 += 'varying vec3 _kw;\n';
        }

        let var3 = false;
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && arg0.isEnabled(EffectType.field_396) && arg0.isEnabled(EffectType.field_397)) {
            var3 = true;
        }
        let var4 = false;
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && arg0.isEnabled(EffectType.field_151)) {
            var1 += 'varying vec4 _ky;\n';
            var4 = true;
        }
        if (var2 || var3 || var4) {
            var1 += 'varying vec3 _la;\n';
        }
        if (arg0.isEnabled(EffectType.field_382)) {
            var1 += class_151.method_670(arg0);
        }
        if (arg0.isEnabled(EffectType.field_382)) {
            var1 += class_151.method_671(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_408)) {
            var1 += 'int _ov=int(_he.y*3.0);\n';
            var1 += 'mat4 _ow=mat4(';
            var1 += 'vec4(_bi[_ov].xyz,0.0),';
            var1 += 'vec4(_bi[_ov].w,_bi[_ov+1].xy,0.0),';
            var1 += 'vec4(_bi[_ov+1].zw,_bi[_ov+2].x,0.0),';
            var1 += 'vec4(_bi[_ov+2].yzw,1.0));\n';
            if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && (arg0.isEnabled(EffectType.field_398) || arg0.isEnabled(EffectType.field_406))) {
                var1 += 'vec4 _oy=_g*_ow*vec4(_gz,1.0);\n';
                if (arg0.isEnabled(EffectType.field_410)) {
                    var1 += '_oy.y=clamp(_oy.y,_ek,999999.99);\n';
                }
                var1 += '_kt=_oy;\n';
                var1 += 'gl_Position=_c*_e*_oy;\n';
                if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && arg0.isEnabled(EffectType.field_151)) {
                    var1 += '_ky=_ot*_bo*_oy;\n';
                }
            } else {
                var1 += 'vec4 _oy=_g*_ow*vec4(_gz,1.0);\n';
                if (arg0.isEnabled(EffectType.field_410)) {
                    var1 += '_oy.y=clamp(_oy.y,_ek,999999.99);\n';
                }
                var1 += 'gl_Position=_c*_e*_oy;\n';
                if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && arg0.isEnabled(EffectType.field_151)) {
                    var1 += '_ky=_ot*_bo*_oy;\n';
                }
            }
        } else if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && (arg0.isEnabled(EffectType.field_398) || arg0.isEnabled(EffectType.field_406))) {
            var1 += 'vec4 _oy=_g*vec4(_gz,1.0);\n';
            if (arg0.isEnabled(EffectType.field_410)) {
                var1 += '_oy.y=clamp(_oy.y,_ek,999999.99);\n';
            }
            var1 += '_kt=_oy;\n';
            var1 += 'gl_Position=_c*_e*_oy;\n';
            if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && arg0.isEnabled(EffectType.field_151)) {
                var1 += '_ky=_ot*_bo*_oy;\n';
            }
        } else {
            var1 += 'vec4 _oy=_g*vec4(_gz,1.0);\n';
            if (arg0.isEnabled(EffectType.field_410)) {
                var1 += '_oy.y=clamp(_oy.y,_ek,999999.99);\n';
            }
            var1 += 'gl_Position=_c*_e*_oy;\n';
            if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && arg0.isEnabled(EffectType.field_151)) {
                var1 += '_ky=_ot*_bo*_oy;\n';
            }
        }

        if (arg0.isEnabled(EffectType.field_413)) {
            var1 += '_ku=_hc;\n';
            if (arg0.isEnabled(EffectType.field_408)) {
                var1 += '_ku.a+=_bj[int(_he.z)].a;\n';
            }
            var1 += '_ku+=_fg;\n';
        }
        if (arg0.isEnabled(EffectType.field_369) || (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && (arg0.isEnabled(EffectType.field_396) || arg0.isEnabled(EffectType.field_395) || arg0.isEnabled(EffectType.field_407)))) {
            var1 += 'vec2 _oz=vec2(_hb.x,_hb.y)/16384.0-2.0;\n';
            var1 += 'float _pa=dot(_oz,_oz);\n';
            var1 += 'float _pb=sqrt(1.0-_pa/4.0);\n';
            var1 += 'vec3 _pd=vec3(_oz.xy*_pb,1.0-_pa/2.0);\n';
        }
        if (arg0.isEnabled(EffectType.field_369)) {
            if (arg0.isEnabled(EffectType.field_408)) {
                var1 += '_kw.xyz=_h*mat3(_ow)*_pd;\n';
            } else {
                var1 += '_kw.xyz=_h*_pd;\n';
            }
        } else if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414)) {
            if (arg0.isEnabled(EffectType.field_396) || arg0.isEnabled(EffectType.field_407)) {
                if (arg0.isEnabled(EffectType.field_408)) {
                    var1 += '_kw.xyz=_h*mat3(_ow)*_pd;\n';
                } else {
                    var1 += '_kw.xyz=_h*_pd;\n';
                }
            } else if (arg0.isEnabled(EffectType.field_395)) {
                if (arg0.isEnabled(EffectType.field_408)) {
                    var1 += 'vec3 _pe=_h*mat3(_ow)*_pd;\n';
                } else {
                    var1 += 'vec3 _pe=_h*_pd;\n';
                }
                var1 += 'float _lh=dot(_pe,_q);\n';
                var1 += 'vec3 _pg=_p+_s*clamp(_lh,0.0,1.0)+_u*clamp(_lh,-1.0,0.0);\n';
                var1 += '_ku=vec4(_ku.rgb*_pg,_ku.a);\n';
            }
        }

        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && arg0.isEnabled(EffectType.field_396) && arg0.isEnabled(EffectType.field_397)) {
            var1 += '_la.y=_id;\n';
        }
        if (arg0.isEnabled(EffectType.field_400)) {
            var1 += '_kv.pq=_hl.st;\n';
            var1 += '_kv.st=_hk.st+((_hl.pq-32768.0)/8192.0*_bg);\n';
            var1 += '_ou=_ib;\n';
            if (arg0.isEnabled(EffectType.field_401)) {
                var1 += '_la.x=_he.x;\n';
            }
        }
        if (arg0.isEnabled(EffectType.field_369)) {
            var1 += '_kw=_e*_kw;\n';
            var1 += '_oy=_c*_e*_oy;\n';
            var1 += '_kw.w=_oy.z/_oy.w;\n';
        } else if (arg0.isEnabled(EffectType.field_381) || arg0.isEnabled(EffectType.field_414)) {
            var1 += 'const float _pi=-1.0;\n';
            var1 += 'gl_Position.z=max(_pi, gl_Position.z);\n';
        } else {
            if (arg0.isEnabled(EffectType.field_398) || arg0.isEnabled(EffectType.field_406)) {
                var1 += 'vec3 _ip=_kt.xyz-_fe;\n';
            } else {
                var1 += 'vec3 _ip=_oy.xyz-_fe;\n';
            }
            if (arg0.isEnabled(EffectType.field_151)) {
                var1 += '_la.z=length(_ip.xyz);\n';
            }
            if (arg0.isEnabled(EffectType.field_382)) {
                var1 += 'ComputeInOutScattering(_ip, length(_ip), _q, _rh, _ri);\n';
            }
        }

        var1 += '}\n';
        return var1;
    }

    // 783 obf: bootstrap.bfc._nf
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_348);
        if (arg0.isEnabled(EffectType.field_413)) {
            var1.push(ShaderElement.field_350);
        }
        if (arg0.isEnabled(EffectType.field_369) || (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && (arg0.isEnabled(EffectType.field_395) || arg0.isEnabled(EffectType.field_396) || arg0.isEnabled(EffectType.field_407)))) {
            var1.push(ShaderElement.field_349);
        }
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && arg0.isEnabled(EffectType.field_396) && arg0.isEnabled(EffectType.field_397)) {
            var1.push(ShaderElement.field_366);
        }
        if (arg0.isEnabled(EffectType.field_400)) {
            var1.push(ShaderElement.field_354);
            var1.push(ShaderElement.field_355);
        }
        if (arg0.isEnabled(EffectType.field_401) || arg0.isEnabled(EffectType.field_408)) {
            var1.push(ShaderElement.field_351);
        }
        if (arg0.isEnabled(EffectType.field_400)) {
            var1.push(ShaderElement.field_365);
        }
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369)) {
            var1.push(ShaderElement.field_315);
        }
        var1.push(ShaderElement.field_230);
        var1.push(ShaderElement.field_231);
        var1.push(ShaderElement.field_229);
        if (arg0.isEnabled(EffectType.field_369) || (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && (arg0.isEnabled(EffectType.field_395) || arg0.isEnabled(EffectType.field_396)))) {
            var1.push(ShaderElement.field_232);
        }
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369)) {
            if (arg0.isEnabled(EffectType.field_382) || arg0.isEnabled(EffectType.field_395)) {
                var1.push(ShaderElement.field_237);
            }
            if (arg0.isEnabled(EffectType.field_395) && !arg0.isEnabled(EffectType.field_407)) {
                var1.push(ShaderElement.field_236);
                var1.push(ShaderElement.field_238);
                var1.push(ShaderElement.field_239);
            }
        }
        if (arg0.isEnabled(EffectType.field_413)) {
            var1.push(ShaderElement.field_316);
        }
        if (arg0.isEnabled(EffectType.field_400)) {
            var1.push(ShaderElement.field_247);
        }
        if (arg0.isEnabled(EffectType.field_408)) {
            var1.push(ShaderElement.field_248);
            if (arg0.isEnabled(EffectType.field_413)) {
                var1.push(ShaderElement.field_249);
            }
        }
        if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && !arg0.isEnabled(EffectType.field_369) && arg0.isEnabled(EffectType.field_151)) {
            var1.push(ShaderElement.field_252);
        }
        if (arg0.isEnabled(EffectType.field_410)) {
            var1.push(ShaderElement.field_301);
        }
        if (arg0.isEnabled(EffectType.field_382)) {
            var1.push(ShaderElement.field_269);
            var1.push(ShaderElement.field_270);
            var1.push(ShaderElement.field_271);
            var1.push(ShaderElement.field_272);
            var1.push(ShaderElement.field_273);
        }
        return var1;
    }
}
