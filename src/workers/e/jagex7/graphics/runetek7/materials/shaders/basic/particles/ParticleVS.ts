import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 822 obf: e.dyq.a
// 822 obf: e.dyq
export class ParticleVS {
    private constructor() {}

    // 822 obf: e.dyq._oi
    static method_5469(): string {
        return '';
    }

    // 822 obf: e.dyq._om
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec3 _he;\n';
        var1 += 'attribute vec4 _hg;\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'attribute vec4 _hp;\n';
            var1 += 'attribute vec4 _ib;\n';
        }
        var1 += 'uniform mat4 _c;\n';
        var1 += 'uniform mat4 _b;\n';
        var1 += 'const float _xa=3.14159265358979323846264;\n';
        var1 += 'varying vec4 _jn;\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'varying vec4 _lo;\n';
            var1 += 'varying float _mn;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'vec4 _xf=_c*vec4(_he.xyz,1.0);\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'float _baf=(_ib.y*2.0*_xa)/256.0;\n';
            var1 += 'float _bah=_hp.x*cos(_baf);\n';
            var1 += 'float _baj=_hp.y*sin(_baf);\n';
            var1 += '_xf.x-=_bah;\n';
            var1 += '_xf.y-=_baj;\n';
            var1 += '_lo=_hp;\n';
            var1 += '_lo.x=_ib.z;\n';
            var1 += '_lo.y=_ib.w;\n';
            var1 += '_mn=_ib.x;\n';
        }
        var1 += 'gl_Position=_b*_xf;\n';
        var1 += '_jn=_hg;\n';
        var1 += '}';
        return var1;
    }

    // 822 obf: e.dyq._oq
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.aVertexPosition);
        var1.push(ShaderElement.field_7326);
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1.push(ShaderElement.uTextureAtlas);
            var1.push(ShaderElement.field_7339);
        }
        var1.push(ShaderElement.uViewMatrix);
        var1.push(ShaderElement.uProjectionMatrix);
        return var1;
    }
}
