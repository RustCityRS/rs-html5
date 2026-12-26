import type { EffectList } from '../graphics/runetek7/effects/EffectList';
// 854 obf: bootstrap.but.a
// 854 obf: bootstrap.but
export class class_61 {
    private constructor() {}

    // 854 obf: bootstrap.but._no
    static getSource(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'vec4 _wq(float _wp) {\n';
        var1 += 'const vec4 _ws=vec4(256*256*256,256*256,256,1.0);\n';
        var1 += 'const vec4 _wu=vec4(0,1.0/256.0,1.0/256.0,1.0/256.0);\n';
        var1 += 'vec4 _ik=fract(_wp*_ws);\n';
        var1 += 'return _ik-(_ik.xxyz*_wu);\n';
        var1 += '}\n';
        return var1;
    }
}
