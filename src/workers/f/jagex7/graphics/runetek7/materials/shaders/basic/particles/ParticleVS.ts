import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 789 obf: f.fay.a
// 789 obf: f.fay
export class ParticleVS {
    private constructor() {}

    // 789 obf: f.fay._oi
    static method_6309(): string {
        return '';
    }

    // 789 obf: f.fay._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec3 _gx;\n';
        var1 += 'attribute vec4 _ha;\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'attribute vec4 _hi;\n';
            var1 += 'attribute vec4 _hw;\n';
        }
        var1 += 'uniform mat4 _d;\n';
        var1 += 'uniform mat4 _b;\n';
        var1 += 'const float _wi=3.14159265358979323846264;\n';
        var1 += 'varying vec4 _jg;\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'varying vec4 _le;\n';
            var1 += 'varying float _md;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'vec4 _wn=_d*vec4(_gx.xyz,1.0);\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'float _zp=(_hw.y*2.0*_wi)/256.0;\n';
            var1 += 'float _zr=_hi.x*cos(_zp);\n';
            var1 += 'float _zs=_hi.y*sin(_zp);\n';
            var1 += '_wn.x-=_zr;\n';
            var1 += '_wn.y-=_zs;\n';
            var1 += '_le=_hi;\n';
            var1 += '_le.x=_hw.z;\n';
            var1 += '_le.y=_hw.w;\n';
            var1 += '_md=_hw.x;\n';
        }
        var1 += 'gl_Position=_b*_wn;\n';
        var1 += '_jg=_ha;\n';
        var1 += '}';
        return var1;
    }

    // 789 obf: f.fay._oq
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.aVertexPosition);
        var1.push(ShaderElement.field_8428);
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1.push(ShaderElement.uTextureAtlas);
            var1.push(ShaderElement.field_8441);
        }
        var1.push(ShaderElement.uViewMatrix);
        var1.push(ShaderElement.uProjectionMatrix);
        return var1;
    }
}
