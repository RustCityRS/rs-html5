import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 789 obf: bootstrap.bnu.a
// 789 obf: bootstrap.bnu
export class ColourCorrection3FS {
    private constructor() {}

    // 789 obf: bootstrap.bnu._mz
    static method_461(): string {
        return '';
    }

    // 789 obf: bootstrap.bnu._nf
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _is;\n\nuniform sampler2D _cx;\nuniform sampler2D _dk;\nuniform sampler2D _dm;\nuniform sampler2D _do;\nuniform vec4 _di;\n\nvec3 _nm(sampler2D _np, vec3 _nn) {\n	vec2 _jl=vec2(0.5/256.0, 0.5/16.0);\n	float _nq=15.0/16.0;\n	float _ns=floor(_nn.b*14.9999)/16.0;\n	float _nu=(_nn.b*15.0)-(_ns*16.0);\n	float _nv=_ns+(_nn.r*_nq/16.0);\n	float _nx=_nn.g*_nq;\n	vec3 _nz=texture2D(_np,_jl+vec2(_nv,_nx) ).rgb;\n	vec3 _ob=texture2D(_np,_jl+vec2(_nv+(1.0/16.0),_nx) ).rgb;\n	return mix(_nz,_ob,_nu);\n}\n\nvoid main(void) {\n	vec3 _od=clamp(texture2D(_cx,_is).rgb,0.0,1.0);\n	vec3 _of=_od*_di.x;\n	_of+=_nm(_dk,_od)*_di.y;\n	_of+=_nm(_dm,_od)*_di.z;\n	_of+=_nm(_do,_od)*_di.w;\n	gl_FragColor=vec4(_of,1.0);\n}';
    }

    // 789 obf: bootstrap.bnu._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_387);
        var1.push(ShaderElement.field_395);
        var1.push(ShaderElement.field_396);
        var1.push(ShaderElement.field_397);
        var1.push(ShaderElement.uColourRemapWeightings);
        return var1;
    }
}
