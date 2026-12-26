import type { EffectList } from '../graphics/runetek7/effects/EffectList';
// 831 obf: bootstrap.qh.a
// 831 obf: bootstrap.qh
export class class_114 {
    private constructor() {}

    // 831 obf: bootstrap.qh._nv
    static getSource(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'vec4 _wp(float _wo) {\n';
        var1 += 'const vec4 _wr=vec4(256*256*256,256*256,256,1.0);\n';
        var1 += 'const vec4 _ws=vec4(0,1.0/256.0,1.0/256.0,1.0/256.0);\n';
        var1 += 'vec4 _iv=fract(_wo*_wr);\n';
        var1 += 'return _iv-(_iv.xxyz*_ws);\n';
        var1 += '}\n';
        return var1;
    }
}
