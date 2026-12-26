import type { EffectList } from '../../../../../effects/EffectList';
import { class_89 } from '../../../../../../../unidentified/class_89';
import { class_57 } from '../../../../../../../unidentified/class_57';
import { class_7 } from '../../../../../../../unidentified/class_7';
import { class_55 } from '../../../../../../../unidentified/class_55';
import { class_61 } from '../../../../../../../unidentified/class_61';
import { EffectType } from '../../../../../effects/EffectType';
import { PointLightConstants } from '../../../../../lighting/PointLightConstants';
import { ShaderElement } from '../../../ShaderElement';
import { TextureAtlasLookup } from '../../../shared/TextureAtlasLookup';

// 854 obf: bootstrap.btv.b
// 854 obf: bootstrap.btv
export class ModelGeometryFS {
    // 854 obf: bootstrap.btv.c
    static #field_4419 = '';

    // 854 obf: bootstrap.btv.a
    static #method_4184(arg0: number): void {
        ModelGeometryFS.#field_4419 += 'vec3 _ko;\n';
        ModelGeometryFS.#field_4419 += 'float _kp;\n';
        for (let var1 = 0; var1 < arg0; ++var1) {
            ModelGeometryFS.#field_4419 += '_ko=_bo[' + var1 + '].xyz-_kq.xyz;\n';
            ModelGeometryFS.#field_4419 += '_kp=clamp(dot(_ld,normalize(_ko)),0.0,1.0);\n';
            ModelGeometryFS.#field_4419 += '_kp*=1.0-clamp(length(_ko)*_bo[' + var1 + '].w,0.0,1.0);\n';
            ModelGeometryFS.#field_4419 += '_kp*=clamp(_bn-' + var1 + '.0, 0.0, 1.0);\n';
            ModelGeometryFS.#field_4419 += '_lg=_lg+_bbo(float(_bp[' + var1 + ']))*_kp;\n';
        }
    }

    private constructor() {}

    // 854 obf: bootstrap.btv._nk
    static method_241(): string {
        {
            return '';
        }
    }

    // 854 obf: bootstrap.btv._no
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && (arg0.isEnabled(EffectType.field_307) || arg0.isEnabled(EffectType.field_315))) {
            var1 += 'varying vec4 _kq;\n';
        }
        if (arg0.isEnabled(EffectType.field_322)) {
            var1 += 'varying vec4 _kr;\n';
        }
        let var2 = false;
        if (arg0.isEnabled(EffectType.field_309)) {
            var1 += 'varying vec4 _kt;\n';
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
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && arg0.isEnabled(EffectType.field_305)) {
            var1 += 'uniform vec3 _l;\n';
            var1 += 'uniform vec3 _n;\n';
            var1 += 'uniform vec3 _o;\n';
            var1 += 'uniform vec3 _q;\n';
            if (arg0.isEnabled(EffectType.field_307)) {
                var1 += 'uniform vec4 _bo[' + PointLightConstants.field_340 + '];\n';
                var1 += 'uniform int _bp[' + PointLightConstants.field_340 + '];\n';
                var1 += 'uniform float _bn;\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && (arg0.isEnabled(EffectType.field_306) || arg0.isEnabled(EffectType.field_316))) {
            var1 += 'uniform vec3 _ey;\n';
        }
        if (arg0.isEnabled(EffectType.field_309)) {
            var1 += 'uniform sampler2D _v;\n';
            var1 += 'uniform vec3 _w;\n';
            if (arg0.isEnabled(EffectType.field_310)) {
                var1 += 'uniform sampler2D _x;\n';
                var1 += 'uniform vec3 _y;\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && arg0.isEnabled(EffectType.field_253)) {
            var1 += 'uniform sampler2D _bk;\n';
            var1 += 'uniform float _bg;\n';
            var1 += 'uniform vec4 _bl;\n';
        }
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && arg0.isEnabled(EffectType.field_314)) {
            var1 += 'uniform vec4 _cc;\n';
            var1 += 'uniform float _cd;\n';
            var1 += 'uniform float _cf;\n';
        }
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && arg0.isEnabled(EffectType.field_315)) {
            var1 += 'uniform vec4 _dy;\n';
            var1 += 'uniform float _dz;\n';
            var1 += 'uniform float _ea;\n';
        }
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && arg0.isEnabled(EffectType.field_316)) {
            var1 += 'uniform samplerCube _cq;\n';
        }
        if (arg0.isEnabled(EffectType.field_96)) {
            var1 += 'uniform vec4 _ei;\n';
        }
        if (arg0.isEnabled(EffectType.field_332)) {
            var1 += 'uniform float _el;\n';
        }
        var1 += class_61.getSource(arg0);
        var1 += class_57.getSource(arg0);
        if (arg0.isEnabled(EffectType.field_309)) {
            var1 += TextureAtlasLookup.getSource(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && arg0.isEnabled(EffectType.field_253)) {
            var1 += class_7.getSource(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && arg0.isEnabled(EffectType.field_314)) {
            var1 += class_55.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_100)) {
            var1 += class_89.method_240(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_96)) {
            var1 += 'float _la=_rx(gl_FragCoord.xy,_ei.xy);\n';
            var1 += 'if (_la<_ei.z && (1.0/gl_FragCoord.w)<_ei.w) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }
        if (arg0.isEnabled(EffectType.field_309)) {
            if (arg0.isEnabled(EffectType.field_310)) {
                var1 += 'vec4 _lc=_wn(_kt,_v,_x,_ky.x,_w,_y);\n';
            } else {
                var1 += 'vec4 _lc=_wn(_kt,_v,_w);\n';
            }
            if (arg0.isEnabled(EffectType.field_322)) {
                var1 += 'vec4 _ik=_lc*_kr;\n';
            } else {
                var1 += 'vec4 _ik=_lc;\n';
            }
        } else if (arg0.isEnabled(EffectType.field_322)) {
            var1 += 'vec4 _ik=_kr;\n';
        } else {
            var1 += 'vec4 _ik=vec4(0.0,0.0,0.0,1.0);\n';
        }

        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86)) {
            if (arg0.isEnabled(EffectType.field_305) || arg0.isEnabled(EffectType.field_316)) {
                var1 += 'vec3 _ld=normalize(_kv.xyz);\n';
            }
            if (arg0.isEnabled(EffectType.field_305)) {
                var1 += 'float _le=dot(_ld,_n);\n';
                var1 += 'vec3 _lg=_l+_o*clamp(_le,0.0,1.0)+_q*clamp(_le,-1.0,0.0);\n';
                if (arg0.isEnabled(EffectType.field_306)) {
                    var1 += 'vec3 _lh=reflect(-_n,_ld);\n';
                    var1 += 'float _li=pow(max(dot(_lh,-_ey),0.0),_ky.y)*_ik.a;\n';
                    var1 += 'vec3 _lj=_li*_o;\n';
                    if (arg0.isEnabled(EffectType.field_322)) {
                        var1 += '_ik.a=_kr.a;\n';
                    }
                } else {
                    var1 += 'vec3 _lj=vec3(0.0,0.0,0.0);\n';
                }
                if (arg0.isEnabled(EffectType.field_307)) {
                    if (ModelGeometryFS.#field_4419.length === 0) {
                        ModelGeometryFS.#method_4184(PointLightConstants.field_340);
                    }
                    var1 += ModelGeometryFS.#field_4419;
                }
            } else {
                var1 += 'vec3 _lg=vec3(1.0,1.0,1.0);\n';
            }
            if (arg0.isEnabled(EffectType.field_253)) {
                var1 += 'float _jy=_kg(_kw,_bk,_bg,_bl,_ky.z);\n';
            } else {
                var1 += 'float _jy=1.0;\n';
            }
            if (arg0.isEnabled(EffectType.field_316)) {
                var1 += 'vec3 _lk=reflect(-_ey,-_ld);\n';
                var1 += '_lk.x=-_lk.x;\n';
                var1 += '_lk.y=-_lk.y;\n';
                var1 += '_ik.rgb=textureCube(_cq,_lk).rgb*_ik.a+_ik.rgb*(1.0-_ik.a);\n';
                if (arg0.isEnabled(EffectType.field_322)) {
                    var1 += '_ik.a=_kr.a;\n';
                }
            }
        }
        if (arg0.isEnabled(EffectType.field_322) && arg0.isEnabled(EffectType.field_334)) {
            var1 += '_ik.a=_kr.a;\n';
        }
        if (arg0.isEnabled(EffectType.field_332)) {
            var1 += 'if (_ik.a<=_el) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
            var1 += 'else _ik.a=1.0;\n';
        } else if (arg0.isEnabled(EffectType.field_333)) {
            var1 += 'if (_ik.a<=0.0) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }

        if (arg0.isEnabled(EffectType.field_86)) {
            var1 += 'gl_FragColor=_kv*0.5+0.5;\n';
        } else if (arg0.isEnabled(EffectType.field_99)) {
            var1 += '_ik.xyz=vec3(1.0,1.0,1.0);\n';
            var1 += 'gl_FragColor=_ik;\n';
        } else if (arg0.isEnabled(EffectType.field_323)) {
            if (arg0.isEnabled(EffectType.field_324)) {
                var1 += '_ik=vec4(0.0,0.0,0.0,1.0);\n';
            } else {
                var1 += '_ik=_wq(gl_FragCoord.z);\n';
            }
            var1 += 'gl_FragColor=_ik;\n';
        } else {
            if (arg0.isEnabled(EffectType.field_305)) {
                var1 += '_ik=vec4(_ik.rgb*_lg*_jy+step(1.0,_jy)*_lj,_ik.a);\n';
            } else if (arg0.isEnabled(EffectType.field_304)) {
                var1 += '_ik=vec4(_ik.rgb*_lg,_ik.a);\n';
            }

            if (arg0.isEnabled(EffectType.field_100)) {
                var1 += '_ik.xyz=_sv(_ik.xyz, _rl, _rn);\n';
            }
            if (arg0.isEnabled(EffectType.field_314)) {
                var1 += '_ik=_baf(_ik,_cc,_cf,_cd);\n';
            }
            if (arg0.isEnabled(EffectType.field_315)) {
                var1 += 'float _ll=_dz-_kq.y;\n';
                var1 += 'float _lm=0.0;\n';
                var1 += 'if (_ll>0.0) {\n';
                var1 += '	_lm=_ll/(_dz-_ea);\n';
                var1 += '	_lm=clamp(_lm,0.0,1.0);\n';
                var1 += '	_ik=_ik*(1.0-_lm)+vec4(_dy,1.0)*_lm;\n';
                var1 += '}\n';
            }
            var1 += 'gl_FragColor=_ik;\n';
        }

        var1 += '}\n';
        return var1;
    }

    // 854 obf: bootstrap.btv._nq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && arg0.isEnabled(EffectType.field_305)) {
            var1.push(ShaderElement.field_108);
            var1.push(ShaderElement.field_109);
            var1.push(ShaderElement.field_110);
            var1.push(ShaderElement.field_111);
            if (arg0.isEnabled(EffectType.field_307)) {
                var1.push(ShaderElement.field_128);
                var1.push(ShaderElement.field_129);
                var1.push(ShaderElement.field_127);
            }
        }
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && (arg0.isEnabled(EffectType.field_306) || arg0.isEnabled(EffectType.field_316))) {
            var1.push(ShaderElement.field_185);
        }
        if (arg0.isEnabled(EffectType.field_309)) {
            var1.push(ShaderElement.field_114);
            var1.push(ShaderElement.field_115);
            if (arg0.isEnabled(EffectType.field_310)) {
                var1.push(ShaderElement.field_116);
                var1.push(ShaderElement.field_117);
            }
        }
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && arg0.isEnabled(EffectType.field_253)) {
            var1.push(ShaderElement.field_125);
            var1.push(ShaderElement.field_123);
            var1.push(ShaderElement.field_126);
        }
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && arg0.isEnabled(EffectType.field_314)) {
            var1.push(ShaderElement.field_138);
            var1.push(ShaderElement.field_139);
            var1.push(ShaderElement.field_140);
        }
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && arg0.isEnabled(EffectType.field_315)) {
            var1.push(ShaderElement.field_168);
            var1.push(ShaderElement.field_169);
            var1.push(ShaderElement.field_170);
        }
        if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && !arg0.isEnabled(EffectType.field_86) && arg0.isEnabled(EffectType.field_316)) {
            var1.push(ShaderElement.field_147);
        }
        if (arg0.isEnabled(EffectType.field_96)) {
            var1.push(ShaderElement.field_175);
        }
        if (arg0.isEnabled(EffectType.field_332)) {
            var1.push(ShaderElement.field_177);
        }
        return var1;
    }
}
