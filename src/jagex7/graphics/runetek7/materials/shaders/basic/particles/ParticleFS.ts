import type { EffectList } from '../../../../effects/EffectList';
import { class_41 } from '../../../../../../unidentified/class_41';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';

// 780 obf: bootstrap.ou.a
// 780 obf: bootstrap.ou
export class ParticleFS {
    private constructor() {}

    // 780 obf: bootstrap.ou._mp
    static method_135(): string {
        {
            return '';
        }
    }

    // 780 obf: bootstrap.ou._mq
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _kl;\n';
        if (arg0.isEnabled(EffectType.field_288)) {
            var1 += 'varying vec4 _kn;\n';
            var1 += 'varying float _lk;\n';
        }
        if (arg0.isEnabled(EffectType.field_288)) {
            var1 += 'uniform sampler2D _w;\n';
            var1 += 'uniform vec3 _x;\n';
            if (arg0.isEnabled(EffectType.field_289)) {
                var1 += 'uniform sampler2D _y;\n';
                var1 += 'uniform vec3 _z;\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_312) && arg0.isEnabled(EffectType.field_295)) {
            var1 += 'uniform vec4 _cd;\n';
            var1 += 'uniform float _cf;\n';
            var1 += 'uniform float _cg;\n';
        }
        if (arg0.isEnabled(EffectType.field_316)) {
            var1 += 'uniform float _ej;\n';
        }
        if (arg0.isEnabled(EffectType.field_288)) {
            var1 += TextureAtlasLookup.getSource(arg0, TextureAtlasLookupMode.field_321);
        }
        if (arg0.isEnabled(EffectType.field_295)) {
            var1 += class_41.getSource(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_288)) {
            if (arg0.isEnabled(EffectType.field_289)) {
                var1 += 'vec4 _lm=_vr(_kn,_w,_y,_lk,_x,_z);\n';
            } else {
                var1 += 'vec4 _lm=_vr(_kn,_w,_x);\n';
            }
            var1 += 'vec4 _id=_kl*clamp(_lm,0.0,1.0);\n';
        } else {
            var1 += 'vec4 _id=_kl;\n';
        }
        if (arg0.isEnabled(EffectType.field_316)) {
            var1 += 'if (_id.a<=_ej) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }
        if (!arg0.isEnabled(EffectType.field_312) && arg0.isEnabled(EffectType.field_295)) {
            var1 += '_id=_zi(_id,_cd,_cg,_cf);\n';
        }
        if (arg0.isEnabled(EffectType.field_312)) {
            var1 += '_id.rgb=vec3(1.0, 1.0, 1.0);\n';
        }
        var1 += 'gl_FragColor=_id;\n';
        var1 += '}';
        return var1;
    }

    // 780 obf: bootstrap.ou._mu
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_288)) {
            var1.push(ShaderElement.field_76);
            var1.push(ShaderElement.field_77);
            if (arg0.isEnabled(EffectType.field_289)) {
                var1.push(ShaderElement.field_78);
                var1.push(ShaderElement.field_79);
            }
        }
        if (!arg0.isEnabled(EffectType.field_312) && arg0.isEnabled(EffectType.field_295)) {
            var1.push(ShaderElement.field_100);
            var1.push(ShaderElement.field_101);
            var1.push(ShaderElement.field_102);
        }
        if (arg0.isEnabled(EffectType.field_316)) {
            var1.push(ShaderElement.field_139);
        }
        return var1;
    }
}
