import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 855 obf: bootstrap.mq.a
// 855 obf: bootstrap.mq
export class class_93 {
    private constructor() {}

    // 855 obf: bootstrap.mq._ni
    static method_357(): string {
        return '';
    }

    // 855 obf: bootstrap.mq._nk
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _ix;\n\nuniform sampler2D _cx;\nuniform vec2 _ez;\nuniform vec2 _fa;\nuniform vec4 _fc;\n\nvoid main(void) {\n   vec4 _oo=texture2D(_cx,_ix);\n   float _st=_oo.a;\n   if (_st==0.0) {\n       _st+=texture2D(_cx,_ix+(1.0*_ez)).a;\n       _st+=texture2D(_cx,_ix+(-1.0*_ez)).a;\n       _st+=texture2D(_cx,_ix+(1.0*_fa)).a;\n       _st+=texture2D(_cx,_ix+(-1.0*_fa)).a;\n       if (_st!=0.0) {\n           _oo=_fc;\n       }\n   }\n   gl_FragColor=_oo;\n}';
    }

    // 855 obf: bootstrap.mq._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_218);
        var1.push(ShaderElement.field_251);
        var1.push(ShaderElement.field_252);
        var1.push(ShaderElement.field_253);
        return var1;
    }
}
