import type { EffectList } from '../graphics/runetek7/effects/EffectList';
// 780 obf: bootstrap.bvp.a
// 780 obf: bootstrap.bvp
export class class_94 {
    private constructor() {}

    // 780 obf: bootstrap.bvp._mq
    static getSource(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'float _bam(vec4 _bao) {\n';
        var1 += '	const vec4 _wg=vec4(1.0/(256.0*256.0*256.0),1.0/(256.0*256.0),1.0/256.0,1.0);\n';
        var1 += '	return dot(_bao,_wg);\n';
        var1 += '}\n';
        var1 += 'vec3 _bap(float _lr) {\n';
        var1 += '    vec3 _bar;\n';
        var1 += '    _bar.r=floor(_lr/256.0/256.0);\n';
        var1 += '    _bar.g=floor((_lr-_bar.r*256.0*256.0)/256.0);\n';
        var1 += '    _bar.b=floor(_lr-_bar.r*256.0*256.0-_bar.g*256.0);\n';
        var1 += '    return _bar/256.0;\n';
        var1 += '}\n';
        return var1;
    }
}
