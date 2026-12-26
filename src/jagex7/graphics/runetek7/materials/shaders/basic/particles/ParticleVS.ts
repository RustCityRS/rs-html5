import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 858 obf: bootstrap.bun.a
// 858 obf: bootstrap.bun
export class ParticleVS {
    private constructor() {}

    // 858 obf: bootstrap.bun._mz
    static method_86(): string {
        return '';
    }

    // 858 obf: bootstrap.bun._nc
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec3 _hl;\n';
        var1 += 'attribute vec4 _ho;\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'attribute vec4 _hx;\n';
            var1 += 'attribute vec4 _il;\n';
        }
        var1 += 'uniform mat4 _d;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'const float _pp=3.14159265358979323846264;\n';
        var1 += 'varying vec4 _la;\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'varying vec4 _lb;\n';
            var1 += 'varying float _ly;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'vec4 _ps=_d*vec4(_hl.xyz,1.0);\n';
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1 += 'float _rg=(_il.y*2.0*_pp)/256.0;\n';
            var1 += 'float _ri=_hx.x*cos(_rg);\n';
            var1 += 'float _rj=_hx.y*sin(_rg);\n';
            var1 += '_ps.x-=_ri;\n';
            var1 += '_ps.y-=_rj;\n';
            var1 += '_lb=_hx;\n';
            var1 += '_lb.x=_il.z;\n';
            var1 += '_lb.y=_il.w;\n';
            var1 += '_ly=_il.x;\n';
        }
        var1 += 'gl_Position=_c*_ps;\n';
        var1 += '_la=_ho;\n';
        var1 += '}';
        return var1;
    }

    // 858 obf: bootstrap.bun._ng
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.aVertexPosition);
        var1.push(ShaderElement.field_189);
        if (arg0.isEnabled(EffectType.TEXTURE_ATLAS)) {
            var1.push(ShaderElement.uTextureAtlas);
            var1.push(ShaderElement.field_202);
        }
        var1.push(ShaderElement.uViewMatrix);
        var1.push(ShaderElement.uProjectionMatrix);
        return var1;
    }
}
