import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { DistanceFog } from '../../shared/DistanceFog';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';

// 855 obf: f.dzg.a
// 855 obf: f.dzg
export class ParticleFS {
    private constructor() {}

    // 855 obf: f.dzg._oi
    static method_5465(): string {
        {
            return '';
        }
    }

    // 855 obf: f.dzg._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _jn;\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'varying vec4 _lo;\n';
            var1 += 'varying float _mn;\n';
        }
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'uniform sampler2D _v;\n';
            var1 += 'uniform vec3 _w;\n';
            if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
                var1 += 'uniform sampler2D _x;\n';
                var1 += 'uniform vec3 _z;\n';
            }
        }
        if (!arg0.isEnabled(EffectType._internal_od) && arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += 'uniform vec4 _ch;\n';
            var1 += 'uniform float _ci;\n';
            var1 += 'uniform float _ck;\n';
        }
        if (arg0.isEnabled(EffectType.ALPHA_ENABLED)) {
            var1 += 'uniform float _eu;\n';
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
                var1 += 'vec4 _mo=_pn(_lo,_v,_x,_mn,_w,_z);\n';
            } else {
                var1 += 'vec4 _mo=_pn(_lo,_v,_w);\n';
            }
            var1 += 'vec4 _ir=_jn*clamp(_mo,0.0,1.0);\n';
        } else {
            var1 += 'vec4 _ir=_jn;\n';
        }
        if (arg0.isEnabled(EffectType.ALPHA_ENABLED)) {
            var1 += 'if (_ir.a<=_eu) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }
        if (!arg0.isEnabled(EffectType._internal_od) && arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += '_ir=_xk(_ir,_ch,_ck,_ci);\n';
        }
        if (arg0.isEnabled(EffectType._internal_od)) {
            var1 += '_ir.rgb=vec3(1.0, 1.0, 1.0);\n';
        }
        var1 += 'gl_FragColor=_ir;\n';
        var1 += '}';
        return var1;
    }

    // 855 obf: f.dzg._oq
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
        if (!arg0.isEnabled(EffectType._internal_od) && arg0.isEnabled(EffectType.DISTANCE_FOG)) {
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
