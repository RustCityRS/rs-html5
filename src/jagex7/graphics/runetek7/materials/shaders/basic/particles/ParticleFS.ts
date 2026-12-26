import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { DistanceFog } from '../../shared/DistanceFog';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';

// 858 obf: bootstrap.bvu.a
// 858 obf: bootstrap.bvu
export class ParticleFS {
    private constructor() {}

    // 858 obf: bootstrap.bvu._mz
    static method_86(): string {
        {
            return '';
        }
    }

    // 858 obf: bootstrap.bvu._nc
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _la;\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'varying vec4 _lb;\n';
            var1 += 'varying float _ly;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'uniform sampler2D _w;\n';
            var1 += 'uniform vec3 _y;\n';
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1 += 'uniform sampler2D _z;\n';
                var1 += 'uniform vec3 _ba;\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_223) && arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += 'uniform vec4 _cj;\n';
            var1 += 'uniform float _cl;\n';
            var1 += 'uniform float _cn;\n';
        }
        if (arg0.isEnabled(EffectType.ALPHA_ENABLED)) {
            var1 += 'uniform float _ex;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += TextureAtlasLookup.getSource(arg0, TextureAtlasLookupMode.CLAMP);
        }
        if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += DistanceFog.getSource(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1 += 'vec4 _ma=_wc(_lb,_w,_z,_ly,_y,_ba);\n';
            } else {
                var1 += 'vec4 _ma=_wc(_lb,_w,_y);\n';
            }
            var1 += 'vec4 _ix=_la*clamp(_ma,0.0,1.0);\n';
        } else {
            var1 += 'vec4 _ix=_la;\n';
        }
        if (arg0.isEnabled(EffectType.ALPHA_ENABLED)) {
            var1 += 'if (_ix.a<=_ex) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }
        if (!arg0.isEnabled(EffectType.field_223) && arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += '_ix=_zs(_ix,_cj,_cn,_cl);\n';
        }
        if (arg0.isEnabled(EffectType.field_223)) {
            var1 += '_ix.rgb=vec3(1.0, 1.0, 1.0);\n';
        }
        var1 += 'gl_FragColor=_ix;\n';
        var1 += '}';
        return var1;
    }

    // 858 obf: bootstrap.bvu._ng
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1.push(ShaderElement.uTextureAtlasPrimary);
            var1.push(ShaderElement.uAtlasMetaPrimary);
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1.push(ShaderElement.uTextureAtlasSecondary);
                var1.push(ShaderElement.uAtlasMetaSecondary);
            }
        }
        if (!arg0.isEnabled(EffectType.field_223) && arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1.push(ShaderElement.uFogColour);
            var1.push(ShaderElement.uFogFar);
            var1.push(ShaderElement.uFogNear);
        }
        if (arg0.isEnabled(EffectType.ALPHA_ENABLED)) {
            var1.push(ShaderElement.uAlphaTestThreshold);
        }
        return var1;
    }
}
