import type { EffectList } from '../graphics/runetek7/effects/EffectList';
// 855 obf: bootstrap.bsc.a
// 855 obf: bootstrap.bsc
export class class_41 {
    private constructor() {}

    // 855 obf: bootstrap.bsc._nk
    static getSource(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'float _bbb(vec4 _bbc) {\n';
        var1 += '	const vec4 _ww=vec4(1.0/(256.0*256.0*256.0),1.0/(256.0*256.0),1.0/256.0,1.0);\n';
        var1 += '	return dot(_bbc,_ww);\n';
        var1 += '}\n';
        var1 += 'vec3 _bbd(float _ma) {\n';
        var1 += '    vec3 _bbf;\n';
        var1 += '    _bbf.r=floor(_ma/256.0/256.0);\n';
        var1 += '    _bbf.g=floor((_ma-_bbf.r*256.0*256.0)/256.0);\n';
        var1 += '    _bbf.b=floor(_ma-_bbf.r*256.0*256.0-_bbf.g*256.0);\n';
        var1 += '    return _bbf/256.0;\n';
        var1 += '}\n';
        return var1;
    }
}
