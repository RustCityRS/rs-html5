import type { EffectList } from '../../../../effects/EffectList';
import { class_43 } from '../../../../../../unidentified/class_43';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';

// 831 obf: bootstrap.uu.a
// 831 obf: bootstrap.uu
export class ParticleFS {
    private constructor() {}

    // 831 obf: bootstrap.uu._nj
    static method_347(): string {
        {
            return '';
        }
    }

    // 831 obf: bootstrap.uu._nv
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _le;\n';
        if (arg0.isEnabled(EffectType.field_666)) {
            var1 += 'varying vec4 _lf;\n';
            var1 += 'varying float _ma;\n';
        }
        if (arg0.isEnabled(EffectType.field_666)) {
            var1 += 'uniform sampler2D _w;\n';
            var1 += 'uniform vec3 _y;\n';
            if (arg0.isEnabled(EffectType.field_667)) {
                var1 += 'uniform sampler2D _z;\n';
                var1 += 'uniform vec3 _ba;\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_657) && arg0.isEnabled(EffectType.field_672)) {
            var1 += 'uniform vec4 _ch;\n';
            var1 += 'uniform float _ci;\n';
            var1 += 'uniform float _cj;\n';
        }
        if (arg0.isEnabled(EffectType.field_690)) {
            var1 += 'uniform float _eq;\n';
        }
        if (arg0.isEnabled(EffectType.field_666)) {
            var1 += TextureAtlasLookup.getSource(arg0, TextureAtlasLookupMode.field_929);
        }
        if (arg0.isEnabled(EffectType.field_672)) {
            var1 += class_43.getSource(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_666)) {
            if (arg0.isEnabled(EffectType.field_667)) {
                var1 += 'vec4 _mc=_wm(_lf,_w,_z,_ma,_y,_ba);\n';
            } else {
                var1 += 'vec4 _mc=_wm(_lf,_w,_y);\n';
            }
            var1 += 'vec4 _iv=_le*clamp(_mc,0.0,1.0);\n';
        } else {
            var1 += 'vec4 _iv=_le;\n';
        }
        if (arg0.isEnabled(EffectType.field_690)) {
            var1 += 'if (_iv.a<=_eq) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }
        if (!arg0.isEnabled(EffectType.field_657) && arg0.isEnabled(EffectType.field_672)) {
            var1 += '_iv=_bai(_iv,_ch,_cj,_ci);\n';
        }
        if (arg0.isEnabled(EffectType.field_657)) {
            var1 += '_iv.rgb=vec3(1.0, 1.0, 1.0);\n';
        }
        var1 += 'gl_FragColor=_iv;\n';
        var1 += '}';
        return var1;
    }

    // 831 obf: bootstrap.uu._oa
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_666)) {
            var1.push(ShaderElement.field_721);
            var1.push(ShaderElement.field_722);
            if (arg0.isEnabled(EffectType.field_667)) {
                var1.push(ShaderElement.field_723);
                var1.push(ShaderElement.field_724);
            }
        }
        if (!arg0.isEnabled(EffectType.field_657) && arg0.isEnabled(EffectType.field_672)) {
            var1.push(ShaderElement.field_745);
            var1.push(ShaderElement.field_746);
            var1.push(ShaderElement.field_747);
        }
        if (arg0.isEnabled(EffectType.field_690)) {
            var1.push(ShaderElement.field_784);
        }
        return var1;
    }
}
