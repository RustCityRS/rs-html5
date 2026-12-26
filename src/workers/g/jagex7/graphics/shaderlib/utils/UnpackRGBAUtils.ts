import type { EffectList } from '../../runetek7/effects/EffectList';
// 783 obf: g.exq.a
// 783 obf: g.exq
export class UnpackRGBAUtils {
    private constructor() {}

    // 783 obf: g.exq._om
    static getSource(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'vec4 _ql(float _qj) {\n';
        var1 += 'const vec4 _qn=vec4(256*256*256,256*256,256,1.0);\n';
        var1 += 'const vec4 _qo=vec4(0,1.0/256.0,1.0/256.0,1.0/256.0);\n';
        var1 += 'vec4 _ik=fract(_qj*_qn);\n';
        var1 += 'return _ik-(_ik.xxyz*_qo);\n';
        var1 += '}\n';
        return var1;
    }
}
