import type { EffectList } from '../../../../../effects/EffectList';
import { AnimationConstants } from '../../../../../animation/AnimationConstants';
import { EffectType } from '../../../../../effects/EffectType';
import { ShaderElement } from '../../../ShaderElement';

// 822 obf: bootstrap.bif.a
// 822 obf: bootstrap.bif
export class ModelBillboardVS {
    private constructor() {}

    // 822 obf: bootstrap.bif._nc
    static method_214(): string {
        {
            return '';
        }
    }

    // 822 obf: bootstrap.bif._ng
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'attribute vec4 _gs;\n';
        var1 += 'attribute vec4 _gu;\n';
        var1 += 'attribute vec4 _hb;\n';
        var1 += 'attribute vec4 _hq;\n';
        if (arg0.isEnabled(EffectType.field_136) || arg0.isEnabled(EffectType.field_125)) {
            var1 += 'attribute vec4 _gx;\n';
        }
        var1 += 'attribute vec4 _ht;\n';
        var1 += 'const float _pc=3.14159265358979323846264;\n';
        var1 += 'uniform mat4 _e;\n';
        var1 += 'uniform mat4 _d;\n';
        var1 += 'uniform mat4 _c;\n';
        var1 += 'uniform vec4 _ez;\n';
        if (arg0.isEnabled(EffectType.field_136)) {
            var1 += 'uniform vec4 _bc[' + 3 * AnimationConstants.field_416 + '];\n';
            var1 += 'uniform vec4 _be[' + AnimationConstants.field_417 + '];\n';
            var1 += 'uniform vec4 _bf[' + AnimationConstants.field_418 * 2 + '];\n';
        }
        var1 += 'varying vec4 _kk;\n';
        var1 += 'varying vec4 _kl;\n';
        var1 += 'varying vec4 _ol;\n';
        if (arg0.isEnabled(EffectType.field_125)) {
            var1 += 'varying float _lj;\n';
        }
        var1 += 'void main(void) {\n';
        var1 += 'vec2 _jd=_hb.xy;\n';
        var1 += 'float _pd=_ht.x;\n';
        if (arg0.isEnabled(EffectType.field_136)) {
            var1 += 'int _on=int(_gx.y*3.0);\n';
            var1 += 'mat4 _pf=mat4(';
            var1 += 'vec4(_bc[_on].xyz,0.0),';
            var1 += 'vec4(_bc[_on].w,_bc[_on+1].xy,0.0),';
            var1 += 'vec4(_bc[_on+1].zw,_bc[_on+2].x,0.0),';
            var1 += 'vec4(_bc[_on+2].yzw,1.0));\n';
            var1 += 'vec4 _ph=_d*_e*_pf*vec4(_gs.xyz,1.0);\n';
            var1 += '_ph.xy+=_bf[int(_gx.w)].xy;\n';
            var1 += '_jd.xy*=_bf[int(_gx.w)].zw;\n';
            var1 += '_pd+=_bf[int(_gx.w)+1].x;\n';
        } else {
            var1 += 'vec4 _ph=_d*_e*vec4(_gs.xyz,1.0);\n';
        }
        var1 += '_pd=(_pd*2.0*_pc)/256.0;\n';
        var1 += '_jd.x*=cos(_pd);\n';
        var1 += '_jd.y*=sin(_pd);\n';
        var1 += '_ph.xy+=_jd.xy;\n';
        var1 += '_ph.z+=_gs.w;\n';
        var1 += 'gl_Position=_c*_ph;\n';
        var1 += '_kk=_gu;\n';
        if (arg0.isEnabled(EffectType.field_136)) {
            var1 += '_kk.a+=_be[int(_gx.z)].a;\n';
            var1 += '_kk.a=clamp(_kk.a,0.0,1.0);\n';
        }
        var1 += '_kk+=_ez;\n';
        var1 += '_kl=_hb;\n';
        var1 += '_kl.x=_ht.y;\n';
        var1 += '_kl.y=_ht.z;\n';
        var1 += '_ol=_hq;\n';
        if (arg0.isEnabled(EffectType.field_125)) {
            var1 += '_lj=_gx.x;\n';
        }
        var1 += '}\n';
        return var1;
    }

    // 822 obf: bootstrap.bif._ni
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_362);
        var1.push(ShaderElement.field_364);
        var1.push(ShaderElement.field_369);
        var1.push(ShaderElement.field_379);
        if (arg0.isEnabled(EffectType.field_136) || arg0.isEnabled(EffectType.field_125)) {
            var1.push(ShaderElement.field_366);
        }
        var1.push(ShaderElement.field_381);
        var1.push(ShaderElement.field_244);
        var1.push(ShaderElement.field_245);
        var1.push(ShaderElement.field_243);
        var1.push(ShaderElement.field_330);
        if (arg0.isEnabled(EffectType.field_136)) {
            var1.push(ShaderElement.field_262);
            var1.push(ShaderElement.field_263);
            var1.push(ShaderElement.field_264);
        }
        return var1;
    }
}
