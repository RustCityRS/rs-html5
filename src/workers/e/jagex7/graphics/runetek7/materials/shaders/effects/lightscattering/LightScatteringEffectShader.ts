import type { EffectList } from '../../../../effects/EffectList';
// 822 obf: e.dzp.a
// 822 obf: e.dzp
export class LightScatteringEffectShader {
    private constructor() {}

    // 822 obf: e.dzp._ske
    static buildVSUniforms(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'uniform vec4 _cm;\n';
        var1 += 'uniform vec3 _co;\n';
        var1 += 'uniform vec3 _cp;\n';
        var1 += 'uniform vec3 _cq;\n';
        var1 += 'uniform vec4 _cr;\n';
        return var1;
    }

    // 822 obf: e.dzp._skf
    static buildVaryings(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'varying vec3 _bal;\n';
        var1 += 'varying vec3 _bam;\n';
        return var1;
    }

    // 822 obf: e.dzp._skg
    static buildVSFunctions(arg0?: EffectList): string {
        let var1 = '\n';
        var1 += 'float _bao(float _bap) {\n';
        var1 += '	return 1.0 + (_bap * _bap);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'float _bar(float _bap, vec4 _bas) {\n';
        var1 += '	float _bat = inversesqrt(_bas.z - _bas.w * _bap);\n';
        var1 += '	return _bas.y * (_bat * _bat * _bat);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'vec3 _baw(float _bav, vec3 _bay) {\n';
        var1 += '	return vec3(exp(-_bay * _bav).x);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'vec3 _baz(vec3 _bbb, vec3 _bbd, vec3 _bbe, vec3 _bbg, vec3 _bbh, vec3 _bbi, vec4 _bbj) {\n';
        var1 += '	float _bap=dot(_bbd, _bbe);\n';
        var1 += '	float _bbk=_bao(_bap);\n';
        var1 += '	float _bbl=_bar(_bap, _bbj);\n';
        var1 += '	//Not using _bbk will make that scattering look the same in all directions\n';
        var1 += '	vec3 _bbm=_bbg * (1.0 - _bbb.xyz) * (/*_bbh * _bbk + _bbi **/ _bbl);\n';
        var1 += '	return _bbm;\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'void ComputeInOutScattering(vec3 _iv, float _ys, vec3 _bbn, out vec3 _bbo, out vec3 _bbm) {\n';
        var1 += '	vec3 _bbq=normalize(_iv);\n';
        var1 += '	\n';
        var1 += '	_bbo=_baw(_ys, _cq);\n';
        var1 += '	_bbm=_baz(_bbo, _bbq, _bbn, _cm.xyz, _co, _cp, _cr);\n';
        var1 += '}\n\n';
        return var1;
    }

    // 822 obf: e.dzp._ski
    static buildFSFunctions(arg0?: EffectList): string {
        let var1 = '\n';
        var1 += 'vec3 _bbs(vec3 _ir, vec3 _ix, vec3 _bbm) {\n';
        var1 += '	return vec3(_ir*_ix+_bbm);\n';
        var1 += '}\n\n';
        return var1;
    }
}
