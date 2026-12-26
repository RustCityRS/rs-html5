import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 780 obf: bootstrap.eh.a
// 780 obf: bootstrap.eh
export class ParticleVS {
    private constructor() {}

    // 780 obf: bootstrap.eh._mp
    static method_135(): string {
        return '';
    }

    // 780 obf: bootstrap.eh._mq
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec3 _gu;\n';
        var1 += 'attribute vec4 _gw;\n';
        if (arg0.isEnabled(EffectType.field_288)) {
            var1 += 'attribute vec4 _hd;\n';
            var1 += 'attribute vec4 _hp;\n';
        }
        var1 += 'uniform mat4 _d;\n';
        var1 += 'uniform mat4 _b;\n';
        var1 += 'const float _pb=3.14159265358979323846264;\n';
        var1 += 'varying vec4 _kl;\n';
        if (arg0.isEnabled(EffectType.field_288)) {
            var1 += 'varying vec4 _kn;\n';
            var1 += 'varying float _lk;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'vec4 _ph=_d*vec4(_gu.xyz,1.0);\n';
        if (arg0.isEnabled(EffectType.field_288)) {
            var1 += 'float _qt=(_hp.y*2.0*_pb)/256.0;\n';
            var1 += 'float _qu=_hd.x*cos(_qt);\n';
            var1 += 'float _qw=_hd.y*sin(_qt);\n';
            var1 += '_ph.x-=_qu;\n';
            var1 += '_ph.y-=_qw;\n';
            var1 += '_kn=_hd;\n';
            var1 += '_kn.x=_hp.z;\n';
            var1 += '_kn.y=_hp.w;\n';
            var1 += '_lk=_hp.x;\n';
        }
        var1 += 'gl_Position=_b*_ph;\n';
        var1 += '_kl=_gw;\n';
        var1 += '}';
        return var1;
    }

    // 780 obf: bootstrap.eh._mu
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_182);
        var1.push(ShaderElement.field_184);
        if (arg0.isEnabled(EffectType.field_288)) {
            var1.push(ShaderElement.field_189);
            var1.push(ShaderElement.field_198);
        }
        var1.push(ShaderElement.field_64);
        var1.push(ShaderElement.field_63);
        return var1;
    }
}
