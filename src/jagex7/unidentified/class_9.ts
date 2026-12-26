import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 855 obf: bootstrap.bd.a
// 855 obf: bootstrap.bd
export class class_9 {
    private constructor() {}

    // 855 obf: bootstrap.bd._ni
    static method_357(): string {
        return '';
    }

    // 855 obf: bootstrap.bd._nk
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _ix;\n\nuniform sampler2D _cx;\nuniform float _da;\n\nconst vec3 _iy=vec3(0.2126,0.7152,0.0722);\n\nvoid main(void) {\n	vec4 _oa=texture2D(_cx,_ix);\n	gl_FragColor=_oa*step(_da,dot(_iy,_oa.rgb));\n}';
    }

    // 855 obf: bootstrap.bd._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_218);
        var1.push(ShaderElement.field_220);
        return var1;
    }
}
