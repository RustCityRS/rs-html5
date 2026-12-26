import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 783 obf: bootstrap.ka.a
// 783 obf: bootstrap.ka
export class ParticleVS {
    private constructor() {}

    // 783 obf: bootstrap.ka._mw
    static method_201(): string {
        return '';
    }

    // 783 obf: bootstrap.ka._mz
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec3 _gz;\n';
        var1 += 'attribute vec4 _hc;\n';
        if (arg0.isEnabled(EffectType.field_400)) {
            var1 += 'attribute vec4 _hl;\n';
            var1 += 'attribute vec4 _hz;\n';
        }
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'const float _pj=3.14159265358979323846264;\n';
        var1 += 'varying vec4 _ku;\n';
        if (arg0.isEnabled(EffectType.field_400)) {
            var1 += 'varying vec4 _kv;\n';
            var1 += 'varying float _lu;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'vec4 _po=_e*vec4(_gz.xyz,1.0);\n';
        if (arg0.isEnabled(EffectType.field_400)) {
            var1 += 'float _rc=(_hz.y*2.0*_pj)/256.0;\n';
            var1 += 'float _re=_hl.x*cos(_rc);\n';
            var1 += 'float _rf=_hl.y*sin(_rc);\n';
            var1 += '_po.x-=_re;\n';
            var1 += '_po.y-=_rf;\n';
            var1 += '_kv=_hl;\n';
            var1 += '_kv.x=_hz.z;\n';
            var1 += '_kv.y=_hz.w;\n';
            var1 += '_lu=_hz.x;\n';
        }
        var1 += 'gl_Position=_c*_po;\n';
        var1 += '_ku=_hc;\n';
        var1 += '}';
        return var1;
    }

    // 783 obf: bootstrap.ka._nf
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_348);
        var1.push(ShaderElement.field_350);
        if (arg0.isEnabled(EffectType.field_400)) {
            var1.push(ShaderElement.field_355);
            var1.push(ShaderElement.field_364);
        }
        var1.push(ShaderElement.field_230);
        var1.push(ShaderElement.field_229);
        return var1;
    }
}
