import type { EffectList } from '../graphics/runetek7/effects/EffectList';
// 783 obf: bootstrap.bhp.a
// 783 obf: bootstrap.bhp
export class class_27 {
    private constructor() {}

    // 783 obf: bootstrap.bhp._mz
    static getSource(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'float _bbe(vec4 _bbg) {\n';
        var1 += '	const vec4 _wr=vec4(1.0/(256.0*256.0*256.0),1.0/(256.0*256.0),1.0/256.0,1.0);\n';
        var1 += '	return dot(_bbg,_wr);\n';
        var1 += '}\n';
        var1 += 'vec3 _bbi(float _me) {\n';
        var1 += '    vec3 _bbj;\n';
        var1 += '    _bbj.r=floor(_me/256.0/256.0);\n';
        var1 += '    _bbj.g=floor((_me-_bbj.r*256.0*256.0)/256.0);\n';
        var1 += '    _bbj.b=floor(_me-_bbj.r*256.0*256.0-_bbj.g*256.0);\n';
        var1 += '    return _bbj/256.0;\n';
        var1 += '}\n';
        return var1;
    }
}
