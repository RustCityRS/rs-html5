import type { EffectList } from '../graphics/runetek7/effects/EffectList';
// 822 obf: bootstrap.be.a
// 822 obf: bootstrap.be
export class class_13 {
    private constructor() {}

    // 822 obf: bootstrap.be._ng
    static getSource(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'float _bao(vec4 _bap) {\n';
        var1 += '	const vec4 _wh=vec4(1.0/(256.0*256.0*256.0),1.0/(256.0*256.0),1.0/256.0,1.0);\n';
        var1 += '	return dot(_bap,_wh);\n';
        var1 += '}\n';
        var1 += 'vec3 _baq(float _lr) {\n';
        var1 += '    vec3 _bas;\n';
        var1 += '    _bas.r=floor(_lr/256.0/256.0);\n';
        var1 += '    _bas.g=floor((_lr-_bas.r*256.0*256.0)/256.0);\n';
        var1 += '    _bas.b=floor(_lr-_bas.r*256.0*256.0-_bas.g*256.0);\n';
        var1 += '    return _bas/256.0;\n';
        var1 += '}\n';
        return var1;
    }
}
