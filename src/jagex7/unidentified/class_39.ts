import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 854 obf: bootstrap.bnr.a
// 854 obf: bootstrap.bnr
export class class_39 {
    private constructor() {}

    // 854 obf: bootstrap.bnr._nk
    static method_241(): string {
        return '';
    }

    // 854 obf: bootstrap.bnr._no
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iu;\n\nuniform sampler2D _cs;\nuniform sampler2D _cu;\nuniform float _da;\nuniform float _db;\n\nconst vec3 _iv=vec3(0.2126,0.7152,0.0722);\n\nvoid main(void) {\n	vec4 _iw=texture2D(_cs,_iu);\n	vec4 _ix=texture2D(_cu,_iu);\n	float _iy=0.99*dot(_iv,_ix.rgb)+0.01;\n	float _ja=_iy*(1.0+(_iy/_db))/(_iy+1.0);\n	gl_FragColor=_ix*(_ja/_iy)+_iw*_da;\n}';
    }

    // 854 obf: bootstrap.bnr._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_148);
        var1.push(ShaderElement.field_149);
        var1.push(ShaderElement.field_152);
        var1.push(ShaderElement.field_153);
        return var1;
    }
}
