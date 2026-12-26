import type { EffectList } from '../../../../effects/EffectList';
import { class_2 } from '../../../../../../unidentified/class_2';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';

// 831 obf: bootstrap.bqp.a
// 831 obf: bootstrap.bqp
export class TerrainVS {
    private constructor() {}

    // 831 obf: bootstrap.bqp._nj
    static method_347(): string {
        {
            return '';
        }
    }

    // 831 obf: bootstrap.bqp._nv
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_644)) {
            var1 += 'attribute vec3 _hh;\n';
            var1 += 'attribute vec3 _hj;\n';
            var1 += 'uniform mat4 _f;\n';
            var1 += 'uniform mat4 _e;\n';
            var1 += 'uniform mat4 _c;\n';
            if (arg0.isEnabled(EffectType.field_661) || arg0.isEnabled(EffectType.field_662)) {
                var1 += 'uniform mat3 _g;\n';
            }
            if (arg0.isEnabled(EffectType.field_678)) {
                var1 += 'uniform float _eh;\n';
            }
            if (arg0.isEnabled(EffectType.field_679)) {
                var1 += 'uniform float _ei;\n';
            }
            var1 += 'varying vec4 _lg;\n';
            var1 += 'void main(void) {\n';
            var1 += 'vec4 _qc=_f*vec4(_hh,1.0);\n';
            if (arg0.isEnabled(EffectType.field_678)) {
                var1 += '_qc.y=clamp(_qc.y,_eh,999999.99);\n';
            }
            if (arg0.isEnabled(EffectType.field_679)) {
                var1 += '_qc.y=clamp(_qc.y,-999999.99,_ei);\n';
            }
            var1 += '_qc=_c*_e*_qc;\n';
            var1 += '_lg.xyz=_g*_hj;\n';
            var1 += '_lg=_e*_lg;\n';
            var1 += '_lg.w=_qc.z/_qc.w;\n';
            var1 += 'gl_Position=_qc;\n';
            var1 += '}\n';
        } else {
            var1 += 'attribute vec3 _hh;\n';
            if (arg0.isEnabled(EffectType.field_680)) {
                var1 += 'attribute vec4 _hl;\n';
            }
            if (arg0.isEnabled(EffectType.field_661) || arg0.isEnabled(EffectType.field_662)) {
                var1 += 'attribute vec3 _hj;\n';
            }
            if (arg0.isEnabled(EffectType.field_666)) {
                var1 += 'attribute vec4 _ht;\n';
                var1 += 'attribute vec4 _hw;\n';
                var1 += 'attribute vec4 _hz;\n';
                var1 += 'attribute vec3 _hp;\n';
            }
            if (arg0.isEnabled(EffectType.field_673)) {
                var1 += 'attribute vec4 _ig;\n';
            }
            if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && arg0.isEnabled(EffectType.field_658)) {
                var1 += 'uniform vec3 _fg;\n';
                var1 += 'uniform vec3 _o;\n';
            }
            var1 += 'uniform mat4 _f;\n';
            var1 += 'uniform mat4 _e;\n';
            var1 += 'uniform mat4 _c;\n';
            if (arg0.isEnabled(EffectType.field_661) || arg0.isEnabled(EffectType.field_662)) {
                var1 += 'uniform mat3 _g;\n';
            }
            if (arg0.isEnabled(EffectType.field_680)) {
                var1 += 'uniform vec4 _fi;\n';
            }
            if (arg0.isEnabled(EffectType.field_678)) {
                var1 += 'uniform float _eh;\n';
            }
            if (arg0.isEnabled(EffectType.field_679)) {
                var1 += 'uniform float _ei;\n';
            }
            if (arg0.isEnabled(EffectType.field_658)) {
                var1 += class_2.method_341(arg0);
            }
            if (arg0.isEnabled(EffectType.field_680)) {
                var1 += 'varying vec4 _le;\n';
            }
            let var2 = false;
            if (arg0.isEnabled(EffectType.field_662)) {
                var2 = true;
            }
            if (arg0.isEnabled(EffectType.field_666)) {
                var1 += 'varying mat4 _lf;\n';
            }
            if (arg0.isEnabled(EffectType.field_673)) {
                var1 += 'varying vec4 _qe;\n';
            }
            if (arg0.isEnabled(EffectType.field_658)) {
                var1 += class_2.method_342(arg0);
            }
            let var3 = false;
            if (arg0.isEnabled(EffectType.field_668)) {
                var3 = true;
            }
            if (var2 || var3) {
                var1 += 'varying vec3 _lg;\n';
                var1 += 'varying vec4 _qf;\n';
            }
            if (arg0.isEnabled(EffectType.field_658)) {
                var1 += class_2.method_343(arg0);
            }
            var1 += 'void main(void) {\n';
            var1 += 'vec4 _qc=_f*vec4(_hh,1.0);\n';
            if (arg0.isEnabled(EffectType.field_662)) {
                var1 += '_lg=_g*_hj;\n';
                var1 += '_qf.xyz=_qc.xyz;\n';
            }
            if (arg0.isEnabled(EffectType.field_680)) {
                var1 += '_le=_hl;\n';
                var1 += '_le+=_fi;\n';
            }
            if (arg0.isEnabled(EffectType.field_678)) {
                var1 += '_qc.y=clamp(_qc.y,_eh,999999.99);\n';
            }
            if (arg0.isEnabled(EffectType.field_679)) {
                var1 += '_qc.y=clamp(_qc.y,-999999.99,_ei);\n';
            }
            var1 += 'gl_Position=_c*_e*_qc;\n';
            if (arg0.isEnabled(EffectType.field_666)) {
                var1 += '_lf=mat4(_ht,_hw,_hz,vec4(_hp,0));\n';
            }
            if (arg0.isEnabled(EffectType.field_673)) {
                var1 += '_qe=_ig/256.0;\n';
            }
            if (!arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && arg0.isEnabled(EffectType.field_658)) {
                var1 += 'vec3 _iy=_qf.xyz-_fg;\n';
                var1 += 'ComputeInOutScattering(_iy, length(_iy), _o, _rp, _rr);\n';
            }
            if (arg0.isEnabled(EffectType.field_681)) {
                var1 += 'const float _pt=-1.0;\n';
                var1 += 'gl_Position.z=max(_pt, gl_Position.z);\n';
            }
            if (arg0.isEnabled(EffectType.field_668)) {
                var1 += 'float _qg=length(_e*_qc);\n';
                var1 += '_qf.w=_qg;\n';
            }
            var1 += '}\n';
        }
        return var1;
    }

    // 831 obf: bootstrap.bqp._oa
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_827);
        if (!arg0.isEnabled(EffectType.field_644) && arg0.isEnabled(EffectType.field_680)) {
            var1.push(ShaderElement.field_829);
        }
        if (arg0.isEnabled(EffectType.field_644) || arg0.isEnabled(EffectType.field_661) || arg0.isEnabled(EffectType.field_662)) {
            var1.push(ShaderElement.field_828);
        }
        if (!arg0.isEnabled(EffectType.field_644)) {
            if (arg0.isEnabled(EffectType.field_666)) {
                var1.push(ShaderElement.field_834);
                var1.push(ShaderElement.field_836);
                var1.push(ShaderElement.field_838);
                var1.push(ShaderElement.field_832);
            }
            if (arg0.isEnabled(EffectType.field_673)) {
                var1.push(ShaderElement.field_842);
            }
        }
        if (!arg0.isEnabled(EffectType.field_644) && !arg0.isEnabled(EffectType.field_657) && !arg0.isEnabled(EffectType.field_681) && arg0.isEnabled(EffectType.field_658)) {
            var1.push(ShaderElement.field_794);
            var1.push(ShaderElement.field_716);
        }
        var1.push(ShaderElement.field_709);
        var1.push(ShaderElement.field_710);
        var1.push(ShaderElement.field_708);
        if (arg0.isEnabled(EffectType.field_644) || arg0.isEnabled(EffectType.field_661) || arg0.isEnabled(EffectType.field_662)) {
            var1.push(ShaderElement.field_711);
        }
        if (!arg0.isEnabled(EffectType.field_644) && arg0.isEnabled(EffectType.field_680)) {
            var1.push(ShaderElement.field_795);
        }
        if (arg0.isEnabled(EffectType.field_678)) {
            var1.push(ShaderElement.field_778);
        }
        if (arg0.isEnabled(EffectType.field_679)) {
            var1.push(ShaderElement.field_779);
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
