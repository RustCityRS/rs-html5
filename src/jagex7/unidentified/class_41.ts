import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 789 obf: bootstrap.bhs.a
// 789 obf: bootstrap.bhs
export class class_41 {
    private constructor() {}

    // 789 obf: bootstrap.bhs._mz
    static method_461(): string {
        return '';
    }

    // 789 obf: bootstrap.bhs._nf
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _is;\n\nuniform sampler2D _cx;\nuniform float _da;\n\nconst vec3 _iu=vec3(0.2126,0.7152,0.0722);\n\nvoid main(void) {\n	vec4 _od=texture2D(_cx,_is);\n	gl_FragColor=_od*step(_da,dot(_iu,_od.rgb));\n}';
    }

    // 789 obf: bootstrap.bhs._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_387);
        var1.push(ShaderElement.field_389);
        return var1;
    }
}
