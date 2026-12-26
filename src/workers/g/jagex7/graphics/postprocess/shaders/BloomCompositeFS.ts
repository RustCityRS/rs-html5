import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 783 obf: g.fob.a
// 783 obf: g.fob
export class BloomCompositeFS {
    private constructor() {}

    // 783 obf: g.fob._oi
    static method_6225(): string {
        return '';
    }

    // 783 obf: g.fob._om
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iw;\n\nuniform sampler2D _cs;\nuniform sampler2D _cu;\nuniform float _cy;\nuniform float _da;\n\nconst vec3 _ix=vec3(0.2126,0.7152,0.0722);\n\nvoid main(void) {\n	vec4 _iy=texture2D(_cs,_iw);\n	vec4 _ja=texture2D(_cu,_iw);\n	float _jb=0.99*dot(_ix,_ja.rgb)+0.01;\n	float _jc=_jb*(1.0+(_jb/_da))/(_jb+1.0);\n	gl_FragColor=_ja*(_jc/_jb)+_iy*_cy;\n}';
    }

    // 783 obf: g.fob._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.uWobbleTexture);
        var1.push(ShaderElement.field_8261);
        var1.push(ShaderElement.field_8262);
        return var1;
    }
}
