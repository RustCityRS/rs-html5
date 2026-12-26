import type { EffectList } from '../graphics/runetek7/effects/EffectList';
// 780 obf: bootstrap.cj.a
// 780 obf: bootstrap.cj
export class class_110 {
    private constructor() {}

    // 780 obf: bootstrap.cj._mq
    static getSource(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'vec4 _vv(float _vt) {\n';
        var1 += 'const vec4 _vx=vec4(256*256*256,256*256,256,1.0);\n';
        var1 += 'const vec4 _vz=vec4(0,1.0/256.0,1.0/256.0,1.0/256.0);\n';
        var1 += 'vec4 _id=fract(_vt*_vx);\n';
        var1 += 'return _id-(_id.xxyz*_vz);\n';
        var1 += '}\n';
        return var1;
    }
}
