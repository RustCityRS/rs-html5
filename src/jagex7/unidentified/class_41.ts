import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 854 obf: bootstrap.bpd.a
// 854 obf: bootstrap.bpd
export class class_41 {
    private constructor() {}

    // 854 obf: bootstrap.bpd._nk
    static method_241(): string {
        return '';
    }

    // 854 obf: bootstrap.bpd._no
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iu;\n\nuniform sampler2D _cs;\nuniform vec2 _es;\nuniform vec2 _et;\nuniform vec4 _ev;\n\nvoid main(void) {\n   vec4 _on=texture2D(_cs,_iu);\n   float _sx=_on.a;\n   if (_sx==0.0) {\n       _sx+=texture2D(_cs,_iu+(1.0*_es)).a;\n       _sx+=texture2D(_cs,_iu+(-1.0*_es)).a;\n       _sx+=texture2D(_cs,_iu+(1.0*_et)).a;\n       _sx+=texture2D(_cs,_iu+(-1.0*_et)).a;\n       if (_sx!=0.0) {\n           _on=_ev;\n       }\n   }\n   gl_FragColor=_on;\n}';
    }

    // 854 obf: bootstrap.bpd._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_148);
        var1.push(ShaderElement.field_181);
        var1.push(ShaderElement.field_182);
        var1.push(ShaderElement.field_183);
        return var1;
    }
}
