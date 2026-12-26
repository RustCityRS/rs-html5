import type { EffectList } from '../../../../../effects/EffectList';
import { class_79 } from '../../../../../../../unidentified/class_79';
import { class_2 } from '../../../../../../../unidentified/class_2';
import { class_114 } from '../../../../../../../unidentified/class_114';
import { class_19 } from '../../../../../../../unidentified/class_19';
import { class_43 } from '../../../../../../../unidentified/class_43';
import { EffectType } from '../../../../../effects/EffectType';
import { PointLightConstants } from '../../../../../lighting/PointLightConstants';
import { ShaderElement } from '../../../ShaderElement';
import { TextureAtlasLookup } from '../../../shared/TextureAtlasLookup';

// 831 obf: bootstrap.fj.b
// 831 obf: bootstrap.fj
export class ModelGeometryFS {
    // 831 obf: bootstrap.fj.c
    static #field_4616 = '';

    // 831 obf: bootstrap.fj.a
    static #method_4231(arg0: number): void {
        ModelGeometryFS.#field_4616 += 'vec3 _kz;\n';
        ModelGeometryFS.#field_4616 += 'float _lb;\n';
        for (let var1 = 0; var1 < arg0; ++var1) {
            ModelGeometryFS.#field_4616 += '_kz=_bp[' + var1 + '].xyz-_lc.xyz;\n';
            ModelGeometryFS.#field_4616 += '_lb=clamp(dot(_lm,normalize(_kz)),0.0,1.0);\n';
            ModelGeometryFS.#field_4616 += '_lb*=1.0-clamp(length(_kz)*_bp[' + var1 + '].w,0.0,1.0);\n';
            ModelGeometryFS.#field_4616 += '_lb*=clamp(_bn-' + var1 + '.0, 0.0, 1.0);\n';
            ModelGeometryFS.#field_4616 += '_lp=_lp+_bbp(float(_bq[' + var1 + ']))*_lb;\n';
        }
    }

    private constructor() {}

    // 831 obf: bootstrap.fj._nj
    static method_347(): string {
        {
            return '';
        }
    }

    // 831 obf: bootstrap.fj._nv
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && (arg0.isEnabled(EffectType.field_664) || arg0.isEnabled(EffectType.field_673))) {
            var1 += 'varying vec4 _lc;\n';
        }
        if (arg0.isEnabled(EffectType.field_680)) {
            var1 += 'varying vec4 _le;\n';
        }
        let var2 = false;
        if (arg0.isEnabled(EffectType.field_666)) {
            var1 += 'varying vec4 _lf;\n';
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
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && arg0.isEnabled(EffectType.field_662)) {
            var1 += 'uniform vec3 _m;\n';
            var1 += 'uniform vec3 _o;\n';
            var1 += 'uniform vec3 _p;\n';
            var1 += 'uniform vec3 _q;\n';
            if (arg0.isEnabled(EffectType.field_664)) {
                var1 += 'uniform vec4 _bp[' + PointLightConstants.field_931 + '];\n';
                var1 += 'uniform int _bq[' + PointLightConstants.field_931 + '];\n';
                var1 += 'uniform float _bn;\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && (arg0.isEnabled(EffectType.field_663) || arg0.isEnabled(EffectType.field_674))) {
            var1 += 'uniform vec3 _fd;\n';
        }
        if (arg0.isEnabled(EffectType.field_666)) {
            var1 += 'uniform sampler2D _w;\n';
            var1 += 'uniform vec3 _y;\n';
            if (arg0.isEnabled(EffectType.field_667)) {
                var1 += 'uniform sampler2D _z;\n';
                var1 += 'uniform vec3 _ba;\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && arg0.isEnabled(EffectType.field_668)) {
            var1 += 'uniform sampler2D _bl;\n';
            var1 += 'uniform float _bi;\n';
            var1 += 'uniform vec4 _bm;\n';
        }
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && arg0.isEnabled(EffectType.field_672)) {
            var1 += 'uniform vec4 _ch;\n';
            var1 += 'uniform float _ci;\n';
            var1 += 'uniform float _cj;\n';
        }
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && arg0.isEnabled(EffectType.field_673)) {
            var1 += 'uniform vec4 _ec;\n';
            var1 += 'uniform float _ee;\n';
            var1 += 'uniform float _ef;\n';
        }
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && arg0.isEnabled(EffectType.field_674)) {
            var1 += 'uniform samplerCube _ct;\n';
        }
        if (arg0.isEnabled(EffectType.field_654)) {
            var1 += 'uniform vec4 _en;\n';
        }
        if (arg0.isEnabled(EffectType.field_690)) {
            var1 += 'uniform float _eq;\n';
        }
        var1 += class_114.getSource(arg0);
        var1 += class_19.getSource(arg0);
        if (arg0.isEnabled(EffectType.field_666)) {
            var1 += TextureAtlasLookup.getSource(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && arg0.isEnabled(EffectType.field_668)) {
            var1 += class_79.getSource(arg0);
        }
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && arg0.isEnabled(EffectType.field_672)) {
            var1 += class_43.getSource(arg0);
        }
        if (arg0.isEnabled(EffectType.field_658)) {
            var1 += class_2.method_344(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_654)) {
            var1 += 'float _lk=_ry(gl_FragCoord.xy,_en.xy);\n';
            var1 += 'if (_lk<_en.z && (1.0/gl_FragCoord.w)<_en.w) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }
        if (arg0.isEnabled(EffectType.field_666)) {
            if (arg0.isEnabled(EffectType.field_667)) {
                var1 += 'vec4 _ll=_wm(_lf,_w,_z,_lj.x,_y,_ba);\n';
            } else {
                var1 += 'vec4 _ll=_wm(_lf,_w,_y);\n';
            }
            if (arg0.isEnabled(EffectType.field_680)) {
                var1 += 'vec4 _iv=_ll*_le;\n';
            } else {
                var1 += 'vec4 _iv=_ll;\n';
            }
        } else if (arg0.isEnabled(EffectType.field_680)) {
            var1 += 'vec4 _iv=_le;\n';
        } else {
            var1 += 'vec4 _iv=vec4(0.0,0.0,0.0,1.0);\n';
        }

        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644)) {
            if (arg0.isEnabled(EffectType.field_662) || arg0.isEnabled(EffectType.field_674)) {
                var1 += 'vec3 _lm=normalize(_lg.xyz);\n';
            }
            if (arg0.isEnabled(EffectType.field_662)) {
                var1 += 'float _ln=dot(_lm,_o);\n';
                var1 += 'vec3 _lp=_m+_p*clamp(_ln,0.0,1.0)+_q*clamp(_ln,-1.0,0.0);\n';
                if (arg0.isEnabled(EffectType.field_663)) {
                    var1 += 'vec3 _lq=reflect(-_o,_lm);\n';
                    var1 += 'float _ls=pow(max(dot(_lq,-_fd),0.0),_lj.y)*_iv.a;\n';
                    var1 += 'vec3 _lu=_ls*_p;\n';
                    if (arg0.isEnabled(EffectType.field_680)) {
                        var1 += '_iv.a=_le.a;\n';
                    }
                } else {
                    var1 += 'vec3 _lu=vec3(0.0,0.0,0.0);\n';
                }
                if (arg0.isEnabled(EffectType.field_664)) {
                    if (ModelGeometryFS.#field_4616.length === 0) {
                        ModelGeometryFS.#method_4231(PointLightConstants.field_931);
                    }
                    var1 += ModelGeometryFS.#field_4616;
                }
            } else {
                var1 += 'vec3 _lp=vec3(1.0,1.0,1.0);\n';
            }
            if (arg0.isEnabled(EffectType.field_668)) {
                var1 += 'float _kg=_kr(_li,_bl,_bi,_bm,_lj.z);\n';
            } else {
                var1 += 'float _kg=1.0;\n';
            }
            if (arg0.isEnabled(EffectType.field_674)) {
                var1 += 'vec3 _lv=reflect(-_fd,-_lm);\n';
                var1 += '_lv.x=-_lv.x;\n';
                var1 += '_lv.y=-_lv.y;\n';
                var1 += '_iv.rgb=textureCube(_ct,_lv).rgb*_iv.a+_iv.rgb*(1.0-_iv.a);\n';
                if (arg0.isEnabled(EffectType.field_680)) {
                    var1 += '_iv.a=_le.a;\n';
                }
            }
        }
        if (arg0.isEnabled(EffectType.field_680) && arg0.isEnabled(EffectType.field_692)) {
            var1 += '_iv.a=_le.a;\n';
        }
        if (arg0.isEnabled(EffectType.field_690)) {
            var1 += 'if (_iv.a<=_eq) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
            var1 += 'else _iv.a=1.0;\n';
        } else if (arg0.isEnabled(EffectType.field_691)) {
            var1 += 'if (_iv.a<=0.0) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }

        if (arg0.isEnabled(EffectType.field_644)) {
            var1 += 'gl_FragColor=_lg*0.5+0.5;\n';
        } else if (arg0.isEnabled(EffectType.field_657)) {
            var1 += '_iv.xyz=vec3(1.0,1.0,1.0);\n';
            var1 += 'gl_FragColor=_iv;\n';
        } else if (arg0.isEnabled(EffectType.field_681)) {
            if (arg0.isEnabled(EffectType.field_682)) {
                var1 += '_iv=vec4(0.0,0.0,0.0,1.0);\n';
            } else {
                var1 += '_iv=_wp(gl_FragCoord.z);\n';
            }
            var1 += 'gl_FragColor=_iv;\n';
        } else {
            if (arg0.isEnabled(EffectType.field_662)) {
                var1 += '_iv=vec4(_iv.rgb*_lp*_kg+step(1.0,_kg)*_lu,_iv.a);\n';
            } else if (arg0.isEnabled(EffectType.field_661)) {
                var1 += '_iv=vec4(_iv.rgb*_lp,_iv.a);\n';
            }

            if (arg0.isEnabled(EffectType.field_658)) {
                var1 += '_iv.xyz=_tc(_iv.xyz, _rp, _rr);\n';
            }
            if (arg0.isEnabled(EffectType.field_672)) {
                var1 += '_iv=_bai(_iv,_ch,_cj,_ci);\n';
            }
            if (arg0.isEnabled(EffectType.field_673)) {
                var1 += 'float _lx=_ee-_lc.y;\n';
                var1 += 'float _lz=0.0;\n';
                var1 += 'if (_lx>0.0) {\n';
                var1 += '	_lz=_lx/(_ee-_ef);\n';
                var1 += '	_lz=clamp(_lz,0.0,1.0);\n';
                var1 += '	_iv=_iv*(1.0-_lz)+vec4(_ec,1.0)*_lz;\n';
                var1 += '}\n';
            }
            var1 += 'gl_FragColor=_iv;\n';
        }

        var1 += '}\n';
        return var1;
    }

    // 831 obf: bootstrap.fj._oa
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && arg0.isEnabled(EffectType.field_662)) {
            var1.push(ShaderElement.field_715);
            var1.push(ShaderElement.field_716);
            var1.push(ShaderElement.field_717);
            var1.push(ShaderElement.field_718);
            if (arg0.isEnabled(EffectType.field_664)) {
                var1.push(ShaderElement.field_735);
                var1.push(ShaderElement.field_736);
                var1.push(ShaderElement.field_734);
            }
        }
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && (arg0.isEnabled(EffectType.field_663) || arg0.isEnabled(EffectType.field_674))) {
            var1.push(ShaderElement.field_792);
        }
        if (arg0.isEnabled(EffectType.field_666)) {
            var1.push(ShaderElement.field_721);
            var1.push(ShaderElement.field_722);
            if (arg0.isEnabled(EffectType.field_667)) {
                var1.push(ShaderElement.field_723);
                var1.push(ShaderElement.field_724);
            }
        }
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && arg0.isEnabled(EffectType.field_668)) {
            var1.push(ShaderElement.field_732);
            var1.push(ShaderElement.field_730);
            var1.push(ShaderElement.field_733);
        }
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && arg0.isEnabled(EffectType.field_672)) {
            var1.push(ShaderElement.field_745);
            var1.push(ShaderElement.field_746);
            var1.push(ShaderElement.field_747);
        }
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && arg0.isEnabled(EffectType.field_673)) {
            var1.push(ShaderElement.field_775);
            var1.push(ShaderElement.field_776);
            var1.push(ShaderElement.field_777);
        }
        if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && !arg0.isEnabled(EffectType.field_644) && arg0.isEnabled(EffectType.field_674)) {
            var1.push(ShaderElement.field_754);
        }
        if (arg0.isEnabled(EffectType.field_654)) {
            var1.push(ShaderElement.field_782);
        }
        if (arg0.isEnabled(EffectType.field_690)) {
            var1.push(ShaderElement.field_784);
        }
        return var1;
    }
}
