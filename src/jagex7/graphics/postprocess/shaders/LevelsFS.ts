import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 858 obf: bootstrap.bei.a
// 858 obf: bootstrap.bei
export class LevelsFS {
    private constructor() {}

    // 858 obf: bootstrap.bei._mz
    static method_86(): string {
        return '';
    }

    // 858 obf: bootstrap.bei._nc
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jf;\n\nuniform sampler2D _dc;\nuniform float _dm;\nuniform vec4 _dn;\n\nvec3 _me(vec3 _mg, float _mc, float _md) {\n	return clamp((_mg - _mc) / (_md - _mc),0.0,1.0);\n}\nvec3 _ml(vec3 _mg, float _mi, float _mj) {\n	return mix(vec3(_mi,_mi,_mi), vec3(_mj,_mj,_mj), _mg);\n}\nvec3 _mn(vec3 _mg, float _mm, float _mc, float _md, float _mi, float _mj) {\n	vec3 _mo = _me(_mg, _mc, _md);\n	vec3 _mp = clamp(pow(_mo, vec3(_mm,_mm,_mm)),0.0,1.0);\n	return _ml(_mp, _mi, _mj);\n}\n\nvoid main(void) {\n	vec3 _mg=clamp(texture2D(_dc,_jf).rgb,0.0,1.0);\n	_mg=_mn(_mg,_dm,_dn.x,_dn.y,_dn.z,_dn.w);\n	gl_FragColor=vec4(_mg,1.0);\n}';
    }

    // 858 obf: bootstrap.bei._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.field_132);
        var1.push(ShaderElement.field_133);
        return var1;
    }
}
