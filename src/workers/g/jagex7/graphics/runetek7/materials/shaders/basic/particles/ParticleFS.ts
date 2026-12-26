import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { DistanceFog } from '../../shared/DistanceFog';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';

// 858 obf: g.fdt.a
// 858 obf: g.fdt
export class ParticleFS {
    private constructor() {}

    // 858 obf: g.fdt._oi
    static method_5265(): string {
        {
            return '';
        }
    }

    // 858 obf: g.fdt._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _jg;\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'varying vec4 _le;\n';
            var1 += 'varying float _md;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'uniform sampler2D _t;\n';
            var1 += 'uniform vec3 _u;\n';
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1 += 'uniform sampler2D _w;\n';
                var1 += 'uniform vec3 _x;\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_6946) && arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += 'uniform vec4 _ce;\n';
            var1 += 'uniform float _cf;\n';
            var1 += 'uniform float _ch;\n';
        }
        if (arg0.isEnabled(EffectType.ALPHA_ENABLED)) {
            var1 += 'uniform float _ek;\n';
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
                var1 += 'vec4 _mf=_oy(_le,_t,_w,_md,_u,_x);\n';
            } else {
                var1 += 'vec4 _mf=_oy(_le,_t,_u);\n';
            }
            var1 += 'vec4 _ik=_jg*clamp(_mf,0.0,1.0);\n';
        } else {
            var1 += 'vec4 _ik=_jg;\n';
        }
        if (arg0.isEnabled(EffectType.ALPHA_ENABLED)) {
            var1 += 'if (_ik.a<=_ek) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }
        if (!arg0.isEnabled(EffectType.field_6946) && arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += '_ik=_ws(_ik,_ce,_ch,_cf);\n';
        }
        if (arg0.isEnabled(EffectType.field_6946)) {
            var1 += '_ik.rgb=vec3(1.0, 1.0, 1.0);\n';
        }
        var1 += 'gl_FragColor=_ik;\n';
        var1 += '}';
        return var1;
    }

    // 858 obf: g.fdt._oq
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
        if (!arg0.isEnabled(EffectType.field_6946) && arg0.isEnabled(EffectType.DISTANCE_FOG)) {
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
