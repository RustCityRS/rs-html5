import type { EffectList } from '../../runetek7/effects/EffectList';
// 854 obf: f.egt.a
// 854 obf: f.egt
export class UnpackUtils {
    private constructor() {}

    // 854 obf: f.egt._om
    static getSource(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'float _ze(vec4 _zf) {\n';
        var1 += '	const vec4 _ri=vec4(1.0/(256.0*256.0*256.0),1.0/(256.0*256.0),1.0/256.0,1.0);\n';
        var1 += '	return dot(_zf,_ri);\n';
        var1 += '}\n';
        var1 += 'vec3 _zg(float _qj) {\n';
        var1 += '    vec3 _zi;\n';
        var1 += '    _zi.r=floor(_qj/256.0/256.0);\n';
        var1 += '    _zi.g=floor((_qj-_zi.r*256.0*256.0)/256.0);\n';
        var1 += '    _zi.b=floor(_qj-_zi.r*256.0*256.0-_zi.g*256.0);\n';
        var1 += '    return _zi/256.0;\n';
        var1 += '}\n';
        return var1;
    }
}
