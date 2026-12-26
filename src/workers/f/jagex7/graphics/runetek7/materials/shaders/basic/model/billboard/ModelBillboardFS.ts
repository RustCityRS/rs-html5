import type { EffectList } from '../../../../../effects/EffectList';
import { EffectType } from '../../../../../effects/EffectType';
import { ShaderElement } from '../../../ShaderElement';
import { DistanceFog } from '../../../shared/DistanceFog';
import { TextureAtlasLookup } from '../../../shared/TextureAtlasLookup';

// 831 obf: f.ewv.a
// 831 obf: f.ewv
export class ModelBillboardFS {
    private constructor() {}

    // 831 obf: f.ewv._oi
    static method_6441(): string {
        {
            return '';
        }
    }

    // 831 obf: f.ewv._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _jg;\n';
        var1 += 'varying vec4 _le;\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += 'varying float _md;\n';
        }
        var1 += 'uniform sampler2D _t;\n';
        var1 += 'uniform vec3 _u;\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += 'uniform sampler2D _w;\n';
            var1 += 'uniform vec3 _x;\n';
        }
        if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += 'uniform vec4 _ce;\n';
            var1 += 'uniform float _cf;\n';
            var1 += 'uniform float _ch;\n';
        }
        if (arg0.isEnabled(EffectType.ALPHA_ENABLED)) {
            var1 += 'uniform float _ek;\n';
        }
        var1 += TextureAtlasLookup.getSource(arg0);
        if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += DistanceFog.getSource(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1 += 'vec4 _lm=_oy(_le,_t,_w,_md,_u,_x);\n';
        } else {
            var1 += 'vec4 _lm=_oy(_le,_t,_u);\n';
        }
        var1 += 'vec4 _ik=_lm*_jg;\n';
        if (arg0.isEnabled(EffectType.ALPHA_ENABLED)) {
            var1 += 'if (_ik.a<=_ek) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
            var1 += 'else _ik.a=1.0;\n';
        } else if (arg0.isEnabled(EffectType.field_8737)) {
            var1 += 'if (_ik.a<=0.0) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }

        if (arg0.isEnabled(EffectType.field_8734)) {
            var1 += '_ik.rgb=vec3(1.0,1.0,1.0);\n';
        } else if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
            var1 += '_ik=_ws(_ik,_ce,_ch,_cf);\n';
        }

        var1 += 'gl_FragColor=_ik;\n';
        var1 += '}\n';
        return var1;
    }

    // 831 obf: f.ewv._oq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.uTextureAtlasPrimary);
        var1.push(ShaderElement.uAtlasMetaPrimary);
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            var1.push(ShaderElement.uTextureAtlasSecondary);
            var1.push(ShaderElement.uAtlasMetaSecondary);
        }
        if (arg0.isEnabled(EffectType.DISTANCE_FOG)) {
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
