import type { EffectList } from '../../../../../effects/EffectList';
import { class_119 } from '../../../../../../../unidentified/class_119';
import { EffectType } from '../../../../../effects/EffectType';
import { ShaderElement } from '../../../ShaderElement';
import { TextureAtlasLookup } from '../../../shared/TextureAtlasLookup';

// 783 obf: bootstrap.bjh.a
// 783 obf: bootstrap.bjh
export class ModelBillboardFS {
    private constructor() {}

    // 783 obf: bootstrap.bjh._mw
    static method_201(): string {
        {
            return '';
        }
    }

    // 783 obf: bootstrap.bjh._mz
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _ku;\n';
        var1 += 'varying vec4 _kv;\n';
        if (arg0.isEnabled(EffectType.field_401)) {
            var1 += 'varying float _lu;\n';
        }
        var1 += 'uniform sampler2D _y;\n';
        var1 += 'uniform vec3 _z;\n';
        if (arg0.isEnabled(EffectType.field_401)) {
            var1 += 'uniform sampler2D _ba;\n';
            var1 += 'uniform vec3 _bc;\n';
        }
        if (arg0.isEnabled(EffectType.field_405)) {
            var1 += 'uniform vec4 _ci;\n';
            var1 += 'uniform float _cj;\n';
            var1 += 'uniform float _ck;\n';
        }
        if (arg0.isEnabled(EffectType.field_423)) {
            var1 += 'uniform float _ep;\n';
        }
        var1 += TextureAtlasLookup.getSource(arg0);
        if (arg0.isEnabled(EffectType.field_405)) {
            var1 += class_119.getSource(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_401)) {
            var1 += 'vec4 _le=_wf(_kv,_y,_ba,_lu,_z,_bc);\n';
        } else {
            var1 += 'vec4 _le=_wf(_kv,_y,_z);\n';
        }
        var1 += 'vec4 _il=_le*_ku;\n';
        if (arg0.isEnabled(EffectType.field_423)) {
            var1 += 'if (_il.a<=_ep) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
            var1 += 'else _il.a=1.0;\n';
        } else if (arg0.isEnabled(EffectType.field_424)) {
            var1 += 'if (_il.a<=0.0) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }

        if (arg0.isEnabled(EffectType.field_381)) {
            var1 += '_il.rgb=vec3(1.0,1.0,1.0);\n';
        } else if (arg0.isEnabled(EffectType.field_405)) {
            var1 += '_il=_zx(_il,_ci,_ck,_cj);\n';
        }

        var1 += 'gl_FragColor=_il;\n';
        var1 += '}\n';
        return var1;
    }

    // 783 obf: bootstrap.bjh._nf
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_242);
        var1.push(ShaderElement.field_243);
        if (arg0.isEnabled(EffectType.field_401)) {
            var1.push(ShaderElement.field_244);
            var1.push(ShaderElement.field_245);
        }
        if (arg0.isEnabled(EffectType.field_405)) {
            var1.push(ShaderElement.field_266);
            var1.push(ShaderElement.field_267);
            var1.push(ShaderElement.field_268);
        }
        if (arg0.isEnabled(EffectType.field_423)) {
            var1.push(ShaderElement.field_305);
        }
        return var1;
    }
}
