import type { EffectList } from '../../runetek7/effects/EffectList';
// 858 obf: bootstrap.bxa.a
// 858 obf: bootstrap.bxa
export class UnpackRGBAUtils {
    private constructor() {}

    // 858 obf: bootstrap.bxa._nc
    static getSource(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'vec4 _wf(float _wd) {\n';
        var1 += 'const vec4 _wg=vec4(256*256*256,256*256,256,1.0);\n';
        var1 += 'const vec4 _wh=vec4(0,1.0/256.0,1.0/256.0,1.0/256.0);\n';
        var1 += 'vec4 _ix=fract(_wd*_wg);\n';
        var1 += 'return _ix-(_ix.xxyz*_wh);\n';
        var1 += '}\n';
        return var1;
    }
}
