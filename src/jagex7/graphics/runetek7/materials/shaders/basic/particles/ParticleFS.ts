import type { EffectList } from '../../../../effects/EffectList';
import { class_15 } from '../../../../../../unidentified/class_15';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';

// 789 obf: bootstrap.bhh.a
// 789 obf: bootstrap.bhh
export class ParticleFS {
    private constructor() {}

    // 789 obf: bootstrap.bhh._mz
    static method_461(): string {
        {
            return '';
        }
    }

    // 789 obf: bootstrap.bhh._nf
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _ks;\n';
        if (arg0.isEnabled(EffectType.field_597)) {
            var1 += 'varying vec4 _ku;\n';
            var1 += 'varying float _lq;\n';
        }
        if (arg0.isEnabled(EffectType.field_597)) {
            var1 += 'uniform sampler2D _w;\n';
            var1 += 'uniform vec3 _x;\n';
            if (arg0.isEnabled(EffectType.field_598)) {
                var1 += 'uniform sampler2D _z;\n';
                var1 += 'uniform vec3 _ba;\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_552) && arg0.isEnabled(EffectType.field_602)) {
            var1 += 'uniform vec4 _ch;\n';
            var1 += 'uniform float _cj;\n';
            var1 += 'uniform float _cl;\n';
        }
        if (arg0.isEnabled(EffectType.field_620)) {
            var1 += 'uniform float _er;\n';
        }
        if (arg0.isEnabled(EffectType.field_597)) {
            var1 += TextureAtlasLookup.getSource(arg0, TextureAtlasLookupMode.field_184);
        }
        if (arg0.isEnabled(EffectType.field_602)) {
            var1 += class_15.getSource(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_597)) {
            if (arg0.isEnabled(EffectType.field_598)) {
                var1 += 'vec4 _lr=_wl(_ku,_w,_z,_lq,_x,_ba);\n';
            } else {
                var1 += 'vec4 _lr=_wl(_ku,_w,_x);\n';
            }
            var1 += 'vec4 _ij=_ks*clamp(_lr,0.0,1.0);\n';
        } else {
            var1 += 'vec4 _ij=_ks;\n';
        }
        if (arg0.isEnabled(EffectType.field_620)) {
            var1 += 'if (_ij.a<=_er) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }
        if (!arg0.isEnabled(EffectType.field_552) && arg0.isEnabled(EffectType.field_602)) {
            var1 += '_ij=_zw(_ij,_ch,_cl,_cj);\n';
        }
        if (arg0.isEnabled(EffectType.field_552)) {
            var1 += '_ij.rgb=vec3(1.0, 1.0, 1.0);\n';
        }
        var1 += 'gl_FragColor=_ij;\n';
        var1 += '}';
        return var1;
    }

    // 789 obf: bootstrap.bhh._ng
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_597)) {
            var1.push(ShaderElement.field_353);
            var1.push(ShaderElement.field_354);
            if (arg0.isEnabled(EffectType.field_598)) {
                var1.push(ShaderElement.field_355);
                var1.push(ShaderElement.field_356);
            }
        }
        if (!arg0.isEnabled(EffectType.field_552) && arg0.isEnabled(EffectType.field_602)) {
            var1.push(ShaderElement.field_377);
            var1.push(ShaderElement.field_378);
            var1.push(ShaderElement.field_379);
        }
        if (arg0.isEnabled(EffectType.field_620)) {
            var1.push(ShaderElement.field_416);
        }
        return var1;
    }
}
