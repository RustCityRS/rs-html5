import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 822 obf: bootstrap.bqq.a
// 822 obf: bootstrap.bqq
export class ParticleVS {
    private constructor() {}

    // 822 obf: bootstrap.bqq._nc
    static method_214(): string {
        return '';
    }

    // 822 obf: bootstrap.bqq._ng
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec3 _gs;\n';
        var1 += 'attribute vec4 _gu;\n';
        if (arg0.isEnabled(EffectType.field_124)) {
            var1 += 'attribute vec4 _hb;\n';
            var1 += 'attribute vec4 _hp;\n';
        }
        var1 += 'uniform mat4 _d;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'const float _pc=3.14159265358979323846264;\n';
        var1 += 'varying vec4 _kk;\n';
        if (arg0.isEnabled(EffectType.field_124)) {
            var1 += 'varying vec4 _kl;\n';
            var1 += 'varying float _lj;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'vec4 _ph=_d*vec4(_gs.xyz,1.0);\n';
        if (arg0.isEnabled(EffectType.field_124)) {
            var1 += 'float _qw=(_hp.y*2.0*_pc)/256.0;\n';
            var1 += 'float _qy=_hb.x*cos(_qw);\n';
            var1 += 'float _qz=_hb.y*sin(_qw);\n';
            var1 += '_ph.x-=_qy;\n';
            var1 += '_ph.y-=_qz;\n';
            var1 += '_kl=_hb;\n';
            var1 += '_kl.x=_hp.z;\n';
            var1 += '_kl.y=_hp.w;\n';
            var1 += '_lj=_hp.x;\n';
        }
        var1 += 'gl_Position=_c*_ph;\n';
        var1 += '_kk=_gu;\n';
        var1 += '}';
        return var1;
    }

    // 822 obf: bootstrap.bqq._ni
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_362);
        var1.push(ShaderElement.field_364);
        if (arg0.isEnabled(EffectType.field_124)) {
            var1.push(ShaderElement.field_369);
            var1.push(ShaderElement.field_378);
        }
        var1.push(ShaderElement.field_244);
        var1.push(ShaderElement.field_243);
        return var1;
    }
}
