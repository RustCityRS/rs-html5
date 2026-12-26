import type { EffectList } from '../../../../effects/EffectList';
// 855 obf: h.fgm.a
// 855 obf: h.fgm
export class LightScatteringEffectShader {
    private constructor() {}

    // 855 obf: h.fgm._ske
    static buildVSUniforms(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'uniform vec4 _cj;\n';
        var1 += 'uniform vec3 _ck;\n';
        var1 += 'uniform vec3 _cm;\n';
        var1 += 'uniform vec3 _cn;\n';
        var1 += 'uniform vec4 _co;\n';
        return var1;
    }

    // 855 obf: h.fgm._skf
    static buildVaryings(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'varying vec3 _zt;\n';
        var1 += 'varying vec3 _zv;\n';
        return var1;
    }

    // 855 obf: h.fgm._skg
    static buildVSFunctions(arg0?: EffectList): string {
        let var1 = '\n';
        var1 += 'float _zx(float _zz) {\n';
        var1 += '	return 1.0 + (_zz * _zz);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'float _bab(float _zz, vec4 _bac) {\n';
        var1 += '	float _bad = inversesqrt(_bac.z - _bac.w * _zz);\n';
        var1 += '	return _bac.y * (_bad * _bad * _bad);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'vec3 _bah(float _baf, vec3 _bai) {\n';
        var1 += '	return vec3(exp(-_bai * _baf).x);\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'vec3 _bak(vec3 _bal, vec3 _ban, vec3 _bao, vec3 _bap, vec3 _baq, vec3 _bas, vec4 _bau) {\n';
        var1 += '	float _zz=dot(_ban, _bao);\n';
        var1 += '	float _bav=_zx(_zz);\n';
        var1 += '	float _bax=_bab(_zz, _bau);\n';
        var1 += '	//Not using _bav will make that scattering look the same in all directions\n';
        var1 += '	vec3 _baz=_bap * (1.0 - _bal.xyz) * (/*_baq * _bav + _bas **/ _bax);\n';
        var1 += '	return _baz;\n';
        var1 += '}\n';
        var1 += '\n';
        var1 += 'void ComputeInOutScattering(vec3 _io, float _yb, vec3 _bba, out vec3 _bbb, out vec3 _baz) {\n';
        var1 += '	vec3 _bbd=normalize(_io);\n';
        var1 += '	\n';
        var1 += '	_bbb=_bah(_yb, _cn);\n';
        var1 += '	_baz=_bak(_bbb, _bbd, _bba, _cj.xyz, _ck, _cm, _co);\n';
        var1 += '}\n\n';
        return var1;
    }

    // 855 obf: h.fgm._ski
    static buildFSFunctions(arg0?: EffectList): string {
        let var1 = '\n';
        var1 += 'vec3 _bbf(vec3 _ik, vec3 _iq, vec3 _baz) {\n';
        var1 += '	return vec3(_ik*_iq+_baz);\n';
        var1 += '}\n\n';
        return var1;
    }
}
