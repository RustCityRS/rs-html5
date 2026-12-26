import type { Packet } from '../../../../bytepacking/Packet';
import { class_156 } from '../../../../unidentified/class_156';
import { DragRenderBehaviour } from './DragRenderBehaviour';
import { HookProperties } from './componentproperties/HookProperties';
import { ServerKeyProperties } from './componentproperties/ServerKeyProperties';

// 783 obf: bootstrap.bkt

// 783 obf: bootstrap.bkt
export interface Component {
    // 783 obf: bootstrap.bkt._haq
    method_192(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 783 obf: bootstrap.bkt._has
    method_193(): void;

    // 783 obf: bootstrap.bkt._hat
    method_194(): unknown;

    // 783 obf: bootstrap.bkt._hav
    method_195(): void;

    // 783 obf: bootstrap.bkt._hcz
    getInterfaceID(): number;

    // 783 obf: bootstrap.bkt._hda
    getParentLayerID(): number;

    // 783 obf: bootstrap.bkt._hdc
    method_196(): number;

    // 783 obf: bootstrap.bkt._hdd
    getStaticID(): number;

    // 783 obf: bootstrap.bkt._hdf
    getLayerID(): number;

    // 783 obf: bootstrap.bkt._hdh
    method_197(): number;

    // 783 obf: bootstrap.bkt._gaj
    method_198(): number;

    // 783 obf: bootstrap.bkt._bfk
    method_199(): unknown;

    // 783 obf: bootstrap.bkt._hdi
    method_200(): number;

    // 783 obf: bootstrap.bkt._mw
    method_201(): unknown;

    // 783 obf: bootstrap.bkt._hdk
    method_202(): number;

    // 783 obf: bootstrap.bkt._hdm
    method_203(): number;

    // 783 obf: bootstrap.bkt._hdn
    method_204(arg0: number): void;

    // 783 obf: bootstrap.bkt._hdo
    method_205(): number;

    // 783 obf: bootstrap.bkt._hdp
    method_206(arg0: number): void;

    // 783 obf: bootstrap.bkt._hdq
    method_207(): number;

    // 783 obf: bootstrap.bkt._hds
    method_208(arg0: number): void;

    // 783 obf: bootstrap.bkt._hdt
    method_209(): number;

    // 783 obf: bootstrap.bkt._hdv
    method_210(arg0: number): void;

    // 783 obf: bootstrap.bkt._hdw
    getDataX(): number;

    // 783 obf: bootstrap.bkt._hdy
    method_211(arg0: number): void;

    // 783 obf: bootstrap.bkt._hdz
    getDataY(): number;

    // 783 obf: bootstrap.bkt._heb
    method_212(arg0: number): void;

    // 783 obf: bootstrap.bkt._hec
    getDataWidth(): number;

    // 783 obf: bootstrap.bkt._hee
    method_213(arg0: number): void;

    // 783 obf: bootstrap.bkt._heg
    getDataHeight(): number;

    // 783 obf: bootstrap.bkt._heh
    method_214(arg0: number): void;

    // 783 obf: bootstrap.bkt._hei
    method_215(): number;

    // 783 obf: bootstrap.bkt._hej
    method_216(arg0: number): void;

    // 783 obf: bootstrap.bkt._hel
    method_217(): number;

    // 783 obf: bootstrap.bkt._hem
    method_218(arg0: number): void;

    // 783 obf: bootstrap.bkt._hen
    getCurrentX(): number;

    // 783 obf: bootstrap.bkt._hep
    setCurrentX(arg0: number): void;

    // 783 obf: bootstrap.bkt._heq
    getCurrentY(): number;

    // 783 obf: bootstrap.bkt._her
    setCurrentY(arg0: number): void;

    // 783 obf: bootstrap.bkt._hes
    getCurrentWidth(): number;

    // 783 obf: bootstrap.bkt._het
    setCurrentWidth(arg0: number): void;

    // 783 obf: bootstrap.bkt._heu
    getCurrentHeight(): number;

    // 783 obf: bootstrap.bkt._hev
    setCurrentHeight(arg0: number): void;

    // 783 obf: bootstrap.bkt._bze
    method_219(): boolean;

    // 783 obf: bootstrap.bkt._hex
    method_220(arg0: boolean): void;

    // 783 obf: bootstrap.bkt._hez
    method_221(): number;

    // 783 obf: bootstrap.bkt._hfb
    method_222(arg0: number): void;

    // 783 obf: bootstrap.bkt._hfc
    method_223(): number;

    // 783 obf: bootstrap.bkt._hfd
    method_224(arg0: number): void;

    // 783 obf: bootstrap.bkt._hff
    method_225(): number;

    // 783 obf: bootstrap.bkt._hfh
    method_226(arg0: number): void;

    // 783 obf: bootstrap.bkt._hfj
    method_227(): boolean;

    // 783 obf: bootstrap.bkt._hfl
    method_228(arg0: boolean): void;

    // 783 obf: bootstrap.bkt._erc
    method_229(): number;

    // 783 obf: bootstrap.bkt._bcc
    getRGBA(): number;

    // 783 obf: bootstrap.bkt._hfn
    method_230(arg0: number): void;

    // 783 obf: bootstrap.bkt._hfp
    method_231(): number;

    // 783 obf: bootstrap.bkt._hfq
    method_232(arg0: number): void;

    // 783 obf: bootstrap.bkt._hfr
    method_233(): class_156 | undefined;

    // 783 obf: bootstrap.bkt._hfs
    opKeyEnabled(): boolean;

    // 783 obf: bootstrap.bkt._hft
    method_234(): ServerKeyProperties | undefined;

    // 783 obf: bootstrap.bkt._hfu
    method_235(arg0: ServerKeyProperties | undefined): void;

    // 783 obf: bootstrap.bkt._hfw
    method_236(): string;

    // 783 obf: bootstrap.bkt._hfx
    method_237(arg0: string): void;

    // 783 obf: bootstrap.bkt._hfy
    method_238(arg0: number): string | null;

    // 783 obf: bootstrap.bkt._hfz
    method_239(arg0: number, arg1: string): void;

    // 783 obf: bootstrap.bkt._hga
    method_240(): void;

    // 783 obf: bootstrap.bkt._hgc
    method_241(): string | null;

    // 783 obf: bootstrap.bkt._hge
    method_242(arg0: string): void;

    // 783 obf: bootstrap.bkt._hgg
    method_243(arg0: number): number;

    // 783 obf: bootstrap.bkt._hgi
    method_244(arg0: number, arg1: number): void;

    // 783 obf: bootstrap.bkt._hgj
    method_245(): number;

    // 783 obf: bootstrap.bkt._hgl
    method_246(arg0: number): void;

    // 783 obf: bootstrap.bkt._hgm
    method_247(): unknown;

    // 783 obf: bootstrap.bkt._hgn
    method_248(arg0: unknown): void;

    // 783 obf: bootstrap.bkt._hgp
    method_249(): number;

    // 783 obf: bootstrap.bkt._hgr
    method_250(arg0: number): void;

    // 783 obf: bootstrap.bkt._hgs
    method_251(): number;

    // 783 obf: bootstrap.bkt._hgt
    method_252(arg0: number): void;

    // 783 obf: bootstrap.bkt._hgv
    method_253(): number;

    // 783 obf: bootstrap.bkt._hgx
    method_254(arg0: number): void;

    // 783 obf: bootstrap.bkt._hgy
    method_255(): string;

    // 783 obf: bootstrap.bkt._hha
    method_256(arg0: string): void;

    // 783 obf: bootstrap.bkt._hhc
    method_257(): boolean;

    // 783 obf: bootstrap.bkt._hhe
    method_258(): HookProperties | undefined;

    // 783 obf: bootstrap.bkt._hhg
    method_259(arg0: HookProperties | undefined): void;

    // 783 obf: bootstrap.bkt._hhh
    method_260(): unknown;

    // 783 obf: bootstrap.bkt._hhi
    method_261(arg0: unknown): void;

    // 783 obf: bootstrap.bkt._hhj
    method_262(arg0: Packet, arg1: number, arg2: (arg0: number) => void, arg3?: number): void;

    // 783 obf: bootstrap.bkt._hhm
    method_263(
        arg0: {
            // 783 obf: bootstrap._itb
            g1: () => number;

            // 783 obf: bootstrap._itj
            g4s: () => number;

            // 783 obf: bootstrap._iuf
            method_190: () => number;
        },
        arg1: (arg0: number) => void,
        arg2: boolean,
        arg3: boolean
    ): { field_168: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null;

    // 783 obf: bootstrap.bkt._hhq
    method_264(arg0: {
        // 783 obf: bootstrap._itb
        g1: () => number;

        // 783 obf: bootstrap._itj
        g4s: () => number;
    }): Int32Array | null;

    // 783 obf: bootstrap.bkt.getParam
    getParam(arg0: number, arg1: string | number): string | number;

    // 783 obf: bootstrap.bkt._hhr
    method_265(arg0: number, arg1: number): void;

    // 783 obf: bootstrap.bkt._hht
    method_266(arg0: number): void;

    // 783 obf: bootstrap.bkt._hhv
    method_267(): void;

    // 783 obf: bootstrap.bkt._hhx
    method_268(arg0?: unknown): void;

    // 783 obf: bootstrap.bkt._hhy
    method_269(): string;

    // 783 obf: bootstrap.bkt._hia
    method_270(): number;

    // 783 obf: bootstrap.bkt._hic
    method_271(): void;

    // 783 obf: bootstrap.bkt._hif
    method_272(): number;

    // 783 obf: bootstrap.bkt._hig
    method_273(): number;

    // 783 obf: bootstrap.bkt._hih
    method_191(
        arg0: {
            // 783 obf: bootstrap._bh
            field_159: { method_191: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown };
        },
        arg1: number,
        arg2: number
    ): unknown;

    // 783 obf: bootstrap.bkt._dwm
    method_274(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown): void;

    // 783 obf: bootstrap.bkt._bu
    method_275(): boolean;

    // 783 obf: bootstrap.bkt._hij
    method_276(
        arg0?: unknown,
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: unknown,
        arg5?: unknown,
        arg6?: unknown,
        arg7?: unknown,
        arg8?: unknown,
        arg9?: unknown,
        arg10?: unknown,
        arg11?: unknown,
        arg12?: unknown
    ): void;

    // 783 obf: bootstrap.bkt._it
    method_68(): void;
    // 783 obf: bootstrap.bkt._hc
    field_169: unknown;
    // 783 obf: bootstrap.bkt._haj
    field_170: number;
    // 783 obf: bootstrap.bkt._hal
    field_171: number;
    // 783 obf: bootstrap.bkt.type
    type: unknown;
    // 783 obf: bootstrap.bkt._fzw
    field_172: unknown;
    // 783 obf: bootstrap.bkt._han
    layerID: number;
    // 783 obf: bootstrap.bkt._hao
    field_173: number;
    // 783 obf: bootstrap.bkt._haw
    field_174: number;
    // 783 obf: bootstrap.bkt.params
    params: Record<number, string | number | undefined> | null;
    // 783 obf: bootstrap.bkt._hay
    field_175: number;
    // 783 obf: bootstrap.bkt._hba
    field_176: number;
    // 783 obf: bootstrap.bkt._hbb
    field_177: number;
    // 783 obf: bootstrap.bkt._hbc
    modeWidth: number;
    // 783 obf: bootstrap.bkt._hbd
    modeHeight: number;
    // 783 obf: bootstrap.bkt._hbe
    field_178: number;
    // 783 obf: bootstrap.bkt._hbf
    field_179: number;
    // 783 obf: bootstrap.bkt._hbg
    field_180: number;
    // 783 obf: bootstrap.bkt._hbi
    field_181: number;
    // 783 obf: bootstrap.bkt._hbk
    field_182: number;
    // 783 obf: bootstrap.bkt._hbl
    field_183: number;
    // 783 obf: bootstrap.bkt._hbn
    field_184: number;
    // 783 obf: bootstrap.bkt._hbp
    field_185: number;
    // 783 obf: bootstrap.bkt._hbq
    field_186: number;
    // 783 obf: bootstrap.bkt._hbr
    field_187: number;
    // 783 obf: bootstrap.bkt._dtg
    hidden: boolean;
    // 783 obf: bootstrap.bkt._hbs
    field_188: number;
    // 783 obf: bootstrap.bkt._hbu
    field_189: number;
    // 783 obf: bootstrap.bkt._hbw
    field_190: number;
    // 783 obf: bootstrap.bkt._hbx
    clickthrough: boolean;
    // 783 obf: bootstrap.bkt._hbz
    field_191: number;
    // 783 obf: bootstrap.bkt.alpha
    alpha: number;
    // 783 obf: bootstrap.bkt._hcb
    field_192: class_156 | undefined;
    // 783 obf: bootstrap.bkt._hcc
    field_193: ServerKeyProperties | undefined;
    // 783 obf: bootstrap.bkt._hce
    field_194: string;
    // 783 obf: bootstrap.bkt._hcf
    field_195: string[] | null;
    // 783 obf: bootstrap.bkt._hch
    field_196: string | null;
    // 783 obf: bootstrap.bkt._hci
    field_197: Int32Array | null;
    // 783 obf: bootstrap.bkt._hcj
    field_198: number;
    // 783 obf: bootstrap.bkt._hck
    field_199: unknown;
    // 783 obf: bootstrap.bkt._hcm
    field_200: number;
    // 783 obf: bootstrap.bkt._hco
    field_201: number;
    // 783 obf: bootstrap.bkt._hcp
    field_202: number;
    // 783 obf: bootstrap.bkt._hcs
    field_203: boolean;
    // 783 obf: bootstrap.bkt._hct
    field_204: string;
    // 783 obf: bootstrap.bkt._hcv
    hooks: HookProperties | undefined;
    // 783 obf: bootstrap.bkt._hcx
    field_205: unknown;
    // 783 obf: bootstrap.bkt._hhk
    field_206: number;
}

// 783 obf: bootstrap.bkt

// Candidate method: _hhm = decodeHook
// Candidate method: _hhq = decodeHookTransmitList
// Candidate method: _hih = isClipped

// 783 obf: bootstrap.bkt.b
let field_4157 = false;
// 783 obf: bootstrap.bkt.a
const field_4158 = new class_156({
    // 783 obf: bootstrap.bkt._eyt
    field_79: 0,
    // 783 obf: bootstrap.bkt._eyv
    field_80: 0
});

// 783 obf: bootstrap.bkt.<init>
// 783 obf: bootstrap.bkt
export const Component = function ComponentInitializer(
    this: Component,
    arg0: unknown,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: unknown,
    arg6: number,
    arg7: Packet,
    arg8: unknown,
    arg9: (arg0: number) => void,
    arg10: number
): void {
    this.method_195();
    this.field_169 = arg0;
    if (arg1 !== undefined && arg2 !== undefined && arg6 !== undefined && arg5 !== undefined && arg7 !== undefined) {
        this.field_170 = arg1;
        this.field_171 = arg2;
        this.type = arg5;
        this.field_172 = arg8;
        this.method_262(arg7, arg6, arg9, arg10);
    } else if (arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg4 !== undefined && arg5 !== undefined) {
        this.field_170 = arg1;
        this.field_171 = arg2;
        this.layerID = arg3;
        this.field_173 = arg4;
        this.type = arg5;
    } else {
        throw new Error('1132 ');
    }
} as {
    // 783 obf: bootstrap.bkt.<init>
    new (
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: number,
        arg7: {
            // 783 obf: bootstrap._itd
            method_171: () => number;

            // 783 obf: bootstrap._ite
            method_188: () => number;

            // 783 obf: bootstrap._itc
            method_189: () => unknown;

            // 783 obf: bootstrap._itb
            g1: () => number;

            // 783 obf: bootstrap.g3
            g3: () => number;

            // 783 obf: bootstrap._iuf
            method_190: (arg0?: boolean) => string | number;

            // 783 obf: bootstrap._itj
            g4s: () => number;
        },
        arg8: unknown,
        arg9: (arg0: number) => void,
        arg10: number
    ): Component;

    // 783 obf: bootstrap.bkt.<init>
    (
        this: Component,
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: number,
        arg7: {
            // 783 obf: bootstrap._itd
            method_171: () => number;

            // 783 obf: bootstrap._ite
            method_188: () => number;

            // 783 obf: bootstrap._itc
            method_189: () => unknown;

            // 783 obf: bootstrap._itb
            g1: () => number;

            // 783 obf: bootstrap.g3
            g3: () => number;

            // 783 obf: bootstrap._iuf
            method_190: (arg0?: boolean) => string | number;

            // 783 obf: bootstrap._itj
            g4s: () => number;
        },
        arg8: unknown,
        arg9: (arg0: number) => void,
        arg10: number
    ): void;
    // 783 obf: bootstrap.bkt.prototype
    prototype: Pick<
        Component,
        | 'method_192'
        | 'method_193'
        | 'method_194'
        | 'method_195'
        | 'getInterfaceID'
        | 'getParentLayerID'
        | 'method_196'
        | 'getStaticID'
        | 'getLayerID'
        | 'method_197'
        | 'method_198'
        | 'method_199'
        | 'method_200'
        | 'method_201'
        | 'method_202'
        | 'method_203'
        | 'method_204'
        | 'method_205'
        | 'method_206'
        | 'method_207'
        | 'method_208'
        | 'method_209'
        | 'method_210'
        | 'getDataX'
        | 'method_211'
        | 'getDataY'
        | 'method_212'
        | 'getDataWidth'
        | 'method_213'
        | 'getDataHeight'
        | 'method_214'
        | 'method_215'
        | 'method_216'
        | 'method_217'
        | 'method_218'
        | 'getCurrentX'
        | 'setCurrentX'
        | 'getCurrentY'
        | 'setCurrentY'
        | 'getCurrentWidth'
        | 'setCurrentWidth'
        | 'getCurrentHeight'
        | 'setCurrentHeight'
        | 'method_219'
        | 'method_220'
        | 'method_221'
        | 'method_222'
        | 'method_223'
        | 'method_224'
        | 'method_225'
        | 'method_226'
        | 'method_227'
        | 'method_228'
        | 'method_229'
        | 'getRGBA'
        | 'method_230'
        | 'method_231'
        | 'method_232'
        | 'method_233'
        | 'opKeyEnabled'
        | 'method_234'
        | 'method_235'
        | 'method_236'
        | 'method_237'
        | 'method_238'
        | 'method_239'
        | 'method_240'
        | 'method_241'
        | 'method_242'
        | 'method_243'
        | 'method_244'
        | 'method_245'
        | 'method_246'
        | 'method_247'
        | 'method_248'
        | 'method_249'
        | 'method_250'
        | 'method_251'
        | 'method_252'
        | 'method_253'
        | 'method_254'
        | 'method_255'
        | 'method_256'
        | 'method_257'
        | 'method_258'
        | 'method_259'
        | 'method_260'
        | 'method_261'
        | 'method_262'
        | 'method_263'
        | 'method_264'
        | 'getParam'
        | 'method_265'
        | 'method_266'
        | 'method_267'
        | 'method_268'
        | 'method_269'
        | 'method_270'
        | 'method_271'
        | 'method_272'
        | 'method_273'
        | 'method_191'
        | 'method_274'
        | 'method_275'
        | 'method_276'
        | 'method_68'
    >;
};
// 783 obf: bootstrap.bkt
class ComponentMethods {
    // 783 obf: bootstrap.bkt._haq
    method_192(this: Component, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.field_169 = arg0;
        this.field_170 = arg1;
        this.field_171 = arg2;
        this.layerID = arg3;
        this.field_173 = arg4;
    }

    // 783 obf: bootstrap.bkt._has
    method_193(this: Component): void {
        this.field_169 = undefined;
        this.field_170 = -1;
        this.field_171 = -1;
        this.layerID = -1;
        this.field_173 = -1;
        this.method_195();
    }

    // 783 obf: bootstrap.bkt._hat
    method_194(this: Component): unknown {
        return this.field_169;
    }

    // 783 obf: bootstrap.bkt._hav
    method_195(this: Component): void {
        this.field_169 = undefined;
        this.field_170 = -1;
        this.field_171 = -1;
        this.field_173 = -1;
        this.layerID = -1;
        this.field_174 = 0;
        this.params = null;
        this.field_172 = null;
        this.field_175 = 0;
        this.field_176 = 0;
        this.field_177 = 0;
        this.modeWidth = 0;
        this.modeHeight = 0;
        this.field_178 = 0;
        this.field_179 = 0;
        this.field_180 = 0;
        this.field_181 = 0;
        this.field_182 = 1;
        this.field_183 = 1;
        this.field_184 = 0;
        this.field_185 = 0;
        this.field_186 = 0;
        this.field_187 = 0;
        this.hidden = false;
        this.field_188 = -1;
        this.field_189 = -1;
        this.field_190 = -1;
        this.clickthrough = false;
        this.field_191 = 0;
        this.alpha = 255;
        this.field_192 = undefined;
        this.field_193 = undefined;
        this.field_194 = '';
        this.field_195 = null;
        this.field_196 = null;
        this.field_197 = null;
        this.field_198 = -1;
        this.field_199 = null;
        this.field_200 = 0;
        this.field_201 = 0;
        this.field_202 = DragRenderBehaviour.field_164;
        this.field_203 = false;
        this.field_204 = '';
        this.hooks = undefined;
        this.field_205 = null;
    }

    // 783 obf: bootstrap.bkt._hcz
    getInterfaceID(this: Component): number {
        return this.field_170;
    }

    // 783 obf: bootstrap.bkt._hda
    getParentLayerID(this: Component): number {
        return this.field_171;
    }

    // 783 obf: bootstrap.bkt._hdc
    method_196(this: Component): number {
        return (this.field_170 << 16) | this.field_171;
    }

    // 783 obf: bootstrap.bkt._hdd
    getStaticID(this: Component): number {
        return this.field_173;
    }

    // 783 obf: bootstrap.bkt._hdf
    getLayerID(this: Component): number {
        return this.layerID;
    }

    // 783 obf: bootstrap.bkt._hdh
    method_197(this: Component): number {
        return (this.field_170 << 16) | this.layerID;
    }

    // 783 obf: bootstrap.bkt._gaj
    method_198(this: Component): number {
        return this.method_196() + (this.field_173 + 1) * Math.pow(2, 32);
    }

    // 783 obf: bootstrap.bkt._bfk
    method_199(this: Component): unknown {
        return this.type;
    }

    // 783 obf: bootstrap.bkt._hdi
    method_200(this: Component): number {
        return this.field_174;
    }

    // 783 obf: bootstrap.bkt._mw
    method_201(this: Component): unknown {
        return this.field_172;
    }

    // 783 obf: bootstrap.bkt._hdk
    method_202(this: Component): number {
        return this.field_175;
    }

    // 783 obf: bootstrap.bkt._hdm
    method_203(this: Component): number {
        return this.field_176;
    }

    // 783 obf: bootstrap.bkt._hdn
    method_204(this: Component, arg0: number): void {
        this.field_176 = arg0;
    }

    // 783 obf: bootstrap.bkt._hdo
    method_205(this: Component): number {
        return this.field_177;
    }

    // 783 obf: bootstrap.bkt._hdp
    method_206(this: Component, arg0: number): void {
        this.field_177 = arg0;
    }

    // 783 obf: bootstrap.bkt._hdq
    method_207(this: Component): number {
        return this.modeWidth;
    }

    // 783 obf: bootstrap.bkt._hds
    method_208(this: Component, arg0: number): void {
        this.modeWidth = arg0;
    }

    // 783 obf: bootstrap.bkt._hdt
    method_209(this: Component): number {
        return this.modeHeight;
    }

    // 783 obf: bootstrap.bkt._hdv
    method_210(this: Component, arg0: number): void {
        this.modeHeight = arg0;
    }

    // 783 obf: bootstrap.bkt._hdw
    getDataX(this: Component): number {
        return this.field_178;
    }

    // 783 obf: bootstrap.bkt._hdy
    method_211(this: Component, arg0: number): void {
        this.field_178 = arg0;
    }

    // 783 obf: bootstrap.bkt._hdz
    getDataY(this: Component): number {
        return this.field_179;
    }

    // 783 obf: bootstrap.bkt._heb
    method_212(this: Component, arg0: number): void {
        this.field_179 = arg0;
    }

    // 783 obf: bootstrap.bkt._hec
    getDataWidth(this: Component): number {
        return this.field_180;
    }

    // 783 obf: bootstrap.bkt._hee
    method_213(this: Component, arg0: number): void {
        this.field_180 = arg0;
    }

    // 783 obf: bootstrap.bkt._heg
    getDataHeight(this: Component): number {
        return this.field_181;
    }

    // 783 obf: bootstrap.bkt._heh
    method_214(this: Component, arg0: number): void {
        this.field_181 = arg0;
    }

    // 783 obf: bootstrap.bkt._hei
    method_215(this: Component): number {
        return this.field_182;
    }

    // 783 obf: bootstrap.bkt._hej
    method_216(this: Component, arg0: number): void {
        this.field_182 = arg0;
    }

    // 783 obf: bootstrap.bkt._hel
    method_217(this: Component): number {
        return this.field_183;
    }

    // 783 obf: bootstrap.bkt._hem
    method_218(this: Component, arg0: number): void {
        this.field_183 = arg0;
    }

    // 783 obf: bootstrap.bkt._hen
    getCurrentX(this: Component): number {
        return this.field_184;
    }

    // 783 obf: bootstrap.bkt._hep
    setCurrentX(this: Component, arg0: number): void {
        this.field_184 = Math.floor(arg0);
    }

    // 783 obf: bootstrap.bkt._heq
    getCurrentY(this: Component): number {
        return this.field_185;
    }

    // 783 obf: bootstrap.bkt._her
    setCurrentY(this: Component, arg0: number): void {
        this.field_185 = Math.floor(arg0);
    }

    // 783 obf: bootstrap.bkt._hes
    getCurrentWidth(this: Component): number {
        return this.field_186;
    }

    // 783 obf: bootstrap.bkt._het
    setCurrentWidth(this: Component, arg0: number): void {
        this.field_186 = Math.floor(arg0);
    }

    // 783 obf: bootstrap.bkt._heu
    getCurrentHeight(this: Component): number {
        return this.field_187;
    }

    // 783 obf: bootstrap.bkt._hev
    setCurrentHeight(this: Component, arg0: number): void {
        this.field_187 = Math.floor(arg0);
    }

    // 783 obf: bootstrap.bkt._bze
    method_219(this: Component): boolean {
        return this.hidden;
    }

    // 783 obf: bootstrap.bkt._hex
    method_220(this: Component, arg0: boolean): void {
        this.hidden = arg0;
    }

    // 783 obf: bootstrap.bkt._hez
    method_221(this: Component): number {
        return this.field_188;
    }

    // 783 obf: bootstrap.bkt._hfb
    method_222(this: Component, arg0: number): void {
        this.field_188 = arg0;
    }

    // 783 obf: bootstrap.bkt._hfc
    method_223(this: Component): number {
        return this.field_189;
    }

    // 783 obf: bootstrap.bkt._hfd
    method_224(this: Component, arg0: number): void {
        this.field_189 = arg0;
    }

    // 783 obf: bootstrap.bkt._hff
    method_225(this: Component): number {
        return this.field_190;
    }

    // 783 obf: bootstrap.bkt._hfh
    method_226(this: Component, arg0: number): void {
        this.field_190 = arg0;
    }

    // 783 obf: bootstrap.bkt._hfj
    method_227(this: Component): boolean {
        return this.clickthrough;
    }

    // 783 obf: bootstrap.bkt._hfl
    method_228(this: Component, arg0: boolean): void {
        this.clickthrough = arg0;
    }

    // 783 obf: bootstrap.bkt._erc
    method_229(this: Component): number {
        return this.field_191;
    }

    // 783 obf: bootstrap.bkt._bcc
    getRGBA(this: Component): number {
        return (this.field_191 << 8) | this.alpha;
    }

    // 783 obf: bootstrap.bkt._hfn
    method_230(this: Component, arg0: number): void {
        this.field_191 = arg0;
    }

    // 783 obf: bootstrap.bkt._hfp
    method_231(this: Component): number {
        return this.alpha;
    }

    // 783 obf: bootstrap.bkt._hfq
    method_232(this: Component, arg0: number): void {
        this.alpha = arg0;
    }

    // 783 obf: bootstrap.bkt._hfr
    method_233(this: Component): class_156 | undefined {
        return this.field_192 ?? field_4158;
    }

    // 783 obf: bootstrap.bkt._hfs
    opKeyEnabled(this: Component): boolean {
        return this.field_193 !== undefined;
    }

    // 783 obf: bootstrap.bkt._hft
    method_234(this: Component): ServerKeyProperties | undefined {
        return this.field_193;
    }

    // 783 obf: bootstrap.bkt._hfu
    method_235(this: Component, arg0: ServerKeyProperties | undefined): void {
        this.field_193 = arg0;
    }

    // 783 obf: bootstrap.bkt._hfw
    method_236(this: Component): string {
        return this.field_194;
    }

    // 783 obf: bootstrap.bkt._hfx
    method_237(this: Component, arg0: string): void {
        this.field_194 = arg0;
    }

    // 783 obf: bootstrap.bkt._hfy
    method_238(this: Component, arg0: number): string | null {
        if (this.field_195 === null || arg0 > this.field_195.length || this.field_195[arg0] === undefined || this.field_195[arg0].trim().length === 0) {
            return null;
        } else {
            return this.field_195[arg0];
        }
    }

    // 783 obf: bootstrap.bkt._hfz
    method_239(this: Component, arg0: number, arg1: string): void {
        if (this.field_195 === null || this.field_195.length <= arg0) {
            const var1 = new Array<string>(arg0 + 1);
            if (this.field_195 !== null) {
                for (let var2 = 0; var2 < this.field_195.length; var2++) {
                    var1[var2] = this.field_195[var2];
                }
            }
            this.field_195 = var1;
        }
        this.field_195[arg0] = arg1;
    }

    // 783 obf: bootstrap.bkt._hga
    method_240(this: Component): void {
        this.field_195 = null;
    }

    // 783 obf: bootstrap.bkt._hgc
    method_241(this: Component): string | null {
        return this.field_196;
    }

    // 783 obf: bootstrap.bkt._hge
    method_242(this: Component, arg0: string): void {
        this.field_196 = arg0;
    }

    // 783 obf: bootstrap.bkt._hgg
    method_243(this: Component, arg0: number): number {
        if (this.field_197 === null || arg0 > this.field_197.length || this.field_197[arg0] === undefined) {
            return -1;
        } else {
            return this.field_197[arg0];
        }
    }

    // 783 obf: bootstrap.bkt._hgi
    method_244(this: Component, arg0: number, arg1: number): void {
        if (this.field_197 === null || this.field_197.length <= arg0) {
            const var1 = new Int32Array(arg0 + 1);
            if (this.field_197 !== null) {
                for (let var2 = 0; var2 < this.field_197.length; var2++) {
                    var1[var2] = this.field_197[var2];
                }
                for (let var3 = this.field_197.length; var3 < arg0; ++var3) {
                    var1[var3] = -1;
                }
            }
            this.field_197 = var1;
        }
        this.field_197[arg0] = arg1;
    }

    // 783 obf: bootstrap.bkt._hgj
    method_245(this: Component): number {
        return this.field_198;
    }

    // 783 obf: bootstrap.bkt._hgl
    method_246(this: Component, arg0: number): void {
        this.field_198 = arg0;
    }

    // 783 obf: bootstrap.bkt._hgm
    method_247(this: Component): unknown {
        return this.field_199;
    }

    // 783 obf: bootstrap.bkt._hgn
    method_248(this: Component, arg0: unknown): void {
        this.field_199 = arg0;
    }

    // 783 obf: bootstrap.bkt._hgp
    method_249(this: Component): number {
        return this.field_200;
    }

    // 783 obf: bootstrap.bkt._hgr
    method_250(this: Component, arg0: number): void {
        this.field_200 = arg0;
    }

    // 783 obf: bootstrap.bkt._hgs
    method_251(this: Component): number {
        return this.field_201;
    }

    // 783 obf: bootstrap.bkt._hgt
    method_252(this: Component, arg0: number): void {
        this.field_201 = arg0;
    }

    // 783 obf: bootstrap.bkt._hgv
    method_253(this: Component): number {
        return this.field_202;
    }

    // 783 obf: bootstrap.bkt._hgx
    method_254(this: Component, arg0: number): void {
        this.field_202 = arg0;
    }

    // 783 obf: bootstrap.bkt._hgy
    method_255(this: Component): string {
        return this.field_204;
    }

    // 783 obf: bootstrap.bkt._hha
    method_256(this: Component, arg0: string): void {
        this.field_204 = arg0;
    }

    // 783 obf: bootstrap.bkt._hhc
    method_257(this: Component): boolean {
        return this.hooks !== undefined;
    }

    // 783 obf: bootstrap.bkt._hhe
    method_258(this: Component): HookProperties | undefined {
        return this.hooks;
    }

    // 783 obf: bootstrap.bkt._hhg
    method_259(this: Component, arg0: HookProperties | undefined): void {
        this.hooks = arg0;
    }

    // 783 obf: bootstrap.bkt._hhh
    method_260(this: Component): unknown {
        return this.field_205;
    }

    // 783 obf: bootstrap.bkt._hhi
    method_261(this: Component, arg0: unknown): void {
        this.field_205 = arg0;
    }

    // 783 obf: bootstrap.bkt._hhj
    method_262(
        this: Component,
        arg0: {
            // 783 obf: bootstrap._itd
            method_171: () => number;

            // 783 obf: bootstrap._ite
            method_188: () => number;

            // 783 obf: bootstrap._itc
            method_189: () => number;

            // 783 obf: bootstrap._itb
            g1: () => number;

            // 783 obf: bootstrap.g3
            g3: () => number;

            // 783 obf: bootstrap._iuf
            method_190: (arg0?: boolean) => string | number;

            // 783 obf: bootstrap._itj
            g4s: () => number;
        },
        arg1: number,
        arg2: (arg0: number) => void,
        arg3?: number
    ): void {
        let var1: number;
        let var2: ReturnType<typeof arg0.method_190>;

        if (arg3 === undefined) {
            this.field_174 = arg0.method_171();
        } else {
            this.field_174 = arg3;
        }
        this.field_178 = arg0.method_188();
        this.field_179 = arg0.method_188();
        this.field_180 = arg0.method_171();
        this.field_181 = arg0.method_171();
        this.modeWidth = arg0.method_189();
        this.modeHeight = arg0.method_189();
        this.field_176 = arg0.method_189();
        this.field_177 = arg0.method_189();
        this.layerID = arg0.method_171();
        if (this.layerID === 65535) {
            this.layerID = -1;
        }
        const var3 = arg0.g1();
        this.hidden = (var3 & 1) !== 0;
        if (arg1 >= 0) {
            this.clickthrough = (var3 & 2) !== 0;
        }
        const var4 = (
            this as Component & {
                method_277: (
                    arg0: {
                        // 783 obf: bootstrap._itd
                        method_171: () => number;

                        // 783 obf: bootstrap._ite
                        method_188: () => number;

                        // 783 obf: bootstrap._itc
                        method_189: () => unknown;

                        // 783 obf: bootstrap._itb
                        g1: () => number;

                        // 783 obf: bootstrap.g3
                        g3: () => number;

                        // 783 obf: bootstrap._iuf
                        method_190: (arg0?: boolean) => string | number;

                        // 783 obf: bootstrap._itj
                        g4s: () => number;
                    },
                    arg1: number,
                    arg2: number,
                    arg3: number
                ) => unknown;
            }
        ).method_277(arg0, arg1, this.modeWidth, this.modeHeight);
        this.field_191 = (var4 as { field_191: number }).field_191;
        this.alpha = (var4 as { alpha: number }).alpha;
        if ((var4 as { clickthrough: unknown }).clickthrough !== undefined) {
            this.clickthrough = (var4 as { clickthrough: boolean }).clickthrough;
        }
        const var5 = arg0.g3();
        let var6 = arg0.g1();
        if (var6 !== 0) {
            let var7 = false;
            const var8 = new ServerKeyProperties();
            const var9 = var8.method_20();
            const var10 = var8.method_22();
            const var11 = var8.method_24();
            const var12 = var8.method_28();
            while (var6 !== 0) {
                const var13 = (var6 >> 4) - 1;
                var6 = (var6 << 8) | arg0.g1();
                var6 &= 4095;
                if (var6 === 4095) {
                    var6 = -1;
                }
                const var14 = arg0.method_189();
                if (var14 !== 0) {
                    var7 = true;
                }
                const var15 = arg0.method_189();
                var11[var13] = var6;
                var9[var13] = [var14];
                var10[var13] = [var15];
                var6 = arg0.g1();
            }
            if (var7) {
                var8.setOpKeyEnabled(true);
                this.field_193 = var8;
            }
        }
        this.field_194 = arg0.method_190() as string;
        const var16 = arg0.g1();
        const var17 = var16 & 15;
        const var18 = var16 >> 4;
        if (var17 > 0) {
            this.field_195 = new Array<string>(var17);
            for (let var19 = 0; var19 < var17; var19++) {
                this.field_195[var19] = arg0.method_190() as string;
            }
        }
        if (var18 > 0) {
            const var20 = arg0.g1();
            this.field_197 = new Int32Array(var20 + 1);
            for (let var21 = 0; var21 < this.field_197.length; var21++) {
                this.field_197[var21] = -1;
            }
            this.field_197[var20] = arg0.method_171();
        }
        if (var18 > 1) {
            const var22 = arg0.g1();
            this.field_197![var22] = arg0.method_171();
        }
        (this.field_196 as string | number | null) = arg0.method_190();
        if (this.field_196 === '') {
            this.field_196 = null;
        }
        this.field_200 = arg0.g1();
        this.field_201 = arg0.g1();
        this.field_202 = arg0.g1();
        this.field_204 = arg0.method_190() as string;
        const var23 = -1;
        if (((var5 >> 11) & 127) !== 0) {
            this.field_206 = arg0.method_171();
            if (this.field_206 === 65535) {
                this.field_206 = -1;
            }
            this.field_189 = arg0.method_171();
            if (this.field_189 === 65535) {
                this.field_189 = -1;
            }
            this.field_190 = arg0.method_171();
            if (this.field_190 === 65535) {
                this.field_190 = -1;
            }
        }
        if (arg1 >= 0) {
            this.field_188 = arg0.method_171();
            if (this.field_188 == 65535) {
                this.field_188 = -1;
            }
        }
        if (var5 !== 0 || var23 !== -1) {
            this.field_192 = new class_156({
                field_79: var5,
                field_80: var23
            });
        }
        if (arg1 >= 0) {
            const var24 = arg0.g1();
            for (let var25 = 0; var25 < var24; var25++) {
                var1 = arg0.g3();
                var2 = arg0.g4s();
                this.params![var1] = var2;
            }
            const var26 = arg0.g1();
            for (let var27 = 0; var27 < var26; var27++) {
                var1 = arg0.g3();
                var2 = arg0.method_190(true);
                this.params![var1] = var2;
            }
        }
        this.hooks = new HookProperties();
        field_4157 = false;
        this.hooks.method_75(
            (
                this.method_263 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_168: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_263
            )(arg0, arg2, false, false)
        );
        this.hooks.method_85(
            (
                this.method_263 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_168: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_263
            )(arg0, arg2, true, false)
        );
        this.hooks.method_89(
            (
                this.method_263 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_168: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_263
            )(arg0, arg2, true, false)
        );
        this.hooks.method_97(
            (
                this.method_263 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_168: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_263
            )(arg0, arg2, true, false)
        );
        this.hooks.method_95(
            (
                this.method_263 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_168: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_263
            )(arg0, arg2, true, false)
        );
        (
            this.hooks.method_99 as ((
                arg0: { field_168: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.method_99
        )(
            (
                this.method_263 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_168: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_263
            )(arg0, arg2, false, true)
        );
        (
            this.hooks.method_103 as ((
                arg0: { field_168: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.method_103
        )(
            (
                this.method_263 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_168: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_263
            )(arg0, arg2, false, true)
        );
        (
            this.hooks.method_107 as ((
                arg0: { field_168: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.method_107
        )(
            (
                this.method_263 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_168: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_263
            )(arg0, arg2, false, true)
        );
        this.hooks.method_122(
            (
                this.method_263 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_168: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_263
            )(arg0, arg2, false, false)
        );
        this.hooks.method_124(
            (
                this.method_263 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_168: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_263
            )(arg0, arg2, false, false)
        );
        if (arg1 >= 0) {
            this.hooks.method_126(
                (
                    this.method_263 as ((
                        arg0_2: typeof arg0,
                        arg1: typeof arg2,
                        arg2_2: boolean,
                        arg3: boolean
                    ) => { field_168: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                        typeof this.method_263
                )(arg0, arg2, false, false)
            );
        }
        this.hooks.method_87(
            (
                this.method_263 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_168: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_263
            )(arg0, arg2, true, false)
        );
        this.hooks.method_77(
            (
                this.method_263 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_168: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_263
            )(arg0, arg2, true, false)
        );
        this.hooks.method_79(
            (
                this.method_263 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_168: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_263
            )(arg0, arg2, true, false)
        );
        this.hooks.method_81(
            (
                this.method_263 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_168: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_263
            )(arg0, arg2, true, false)
        );
        this.hooks.method_83(
            (
                this.method_263 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_168: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_263
            )(arg0, arg2, true, false)
        );
        this.hooks.method_91(
            (
                this.method_263 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_168: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_263
            )(arg0, arg2, true, false)
        );
        this.hooks.method_93(
            (
                this.method_263 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_168: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_263
            )(arg0, arg2, true, false)
        );
        this.hooks.method_128(
            (
                this.method_263 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_168: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_263
            )(arg0, arg2, true, false)
        );
        (
            this.hooks.method_111 as ((
                arg0: { field_168: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.method_111
        )(
            (
                this.method_263 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_168: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_263
            )(arg0, arg2, false, true)
        );
        (
            this.hooks.method_115 as ((
                arg0: { field_168: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.method_115
        )(
            (
                this.method_263 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_168: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_263
            )(arg0, arg2, false, true)
        );
        this.hooks.method_101(this.method_264(arg0));
        this.hooks.method_105(this.method_264(arg0));
        this.hooks.method_109(this.method_264(arg0));
        this.hooks.method_113(this.method_264(arg0));
        this.hooks.method_117(this.method_264(arg0));
        if (!field_4157) {
            this.hooks = undefined;
        }
    }

    // 783 obf: bootstrap.bkt._hhm
    method_263(
        this: Component,
        arg0: {
            // 783 obf: bootstrap._itb
            g1: () => number;

            // 783 obf: bootstrap._itj
            g4s: () => number;

            // 783 obf: bootstrap._iuf
            method_190: () => number;
        },
        arg1: (arg0: number) => void,
        arg2: boolean,
        arg3: boolean
    ): { field_168: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null {
        let var1: number | undefined;

        const var2 = arg0.g1();
        if (var2 === 0) {
            return null;
        }

        const var3 = {
            field_168: new Array<{ isInteger: boolean; isObject: boolean; value: number }>(var2 - 1)
        } as {
            // 783 obf: bootstrap.bkt._hho
            field_168: { isInteger: boolean; isObject: boolean; value: number }[];
            // 783 obf: bootstrap.bkt.scriptID
            scriptID: number;
        };

        for (let var4 = 0; var4 < var2; var4++) {
            const var5 = arg0.g1();

            if (var5 === 0) {
                var1 = arg0.g4s();
            } else if (var5 === 1) {
                var1 = arg0.method_190();
            }

            if (var4 === 0) {
                var3.scriptID = var1!;
                if (arg1 !== undefined) {
                    arg1(var3.scriptID);
                }
            } else {
                (var3.field_168[var4 - 1] as
                    | { isInteger: boolean; isObject: boolean; value: number }
                    | { isInteger: boolean; isObject: boolean; value: number | undefined }) = {
                    isInteger: var5 === 0,
                    isObject: var5 === 1,
                    value: var1
                };
            }
        }
        this.hooks!.method_71(arg2, arg3);
        field_4157 = true;
        return var3;
    }

    // 783 obf: bootstrap.bkt._hhq
    method_264(arg0: {
        // 783 obf: bootstrap._itb
        g1: () => number;

        // 783 obf: bootstrap._itj
        g4s: () => number;
    }): Int32Array | null {
        const var1 = arg0.g1();
        if (var1 === 0) {
            return null;
        }
        const var2 = new Int32Array(var1);
        for (let var3 = 0; var3 < var1; var3++) {
            var2[var3] = arg0.g4s();
        }
        return var2;
    }

    // 783 obf: bootstrap.bkt.getParam
    getParam(this: Component, arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 783 obf: bootstrap.bkt._hhr
    method_265(this: Component, arg0: number, arg1: number): void {
        if (this.params === null) {
            this.params = {};
        }
        this.params[arg0] = arg1;
    }

    // 783 obf: bootstrap.bkt._hht
    method_266(this: Component, arg0: number): void {
        if (this.params !== null) {
            this.params[arg0] = undefined;
        }
    }

    // 783 obf: bootstrap.bkt._hhv
    method_267(this: Component): void {
        this.hooks = undefined;
    }

    // 783 obf: bootstrap.bkt._hhx
    method_268(arg0?: unknown): void {}

    // 783 obf: bootstrap.bkt._hhy
    method_269(): string {
        return '';
    }

    // 783 obf: bootstrap.bkt._hia
    method_270(): number {
        return -1;
    }

    // 783 obf: bootstrap.bkt._hic
    method_271(): void {}

    // 783 obf: bootstrap.bkt._hif
    method_272(): number {
        return 0;
    }

    // 783 obf: bootstrap.bkt._hig
    method_273(): number {
        return 0;
    }

    // 783 obf: bootstrap.bkt._hih
    method_191(
        this: Component,
        arg0: {
            // 783 obf: bootstrap._bh
            field_159: { method_191: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown };
        },
        arg1: number,
        arg2: number
    ): unknown {
        return arg0.field_159.method_191(arg1, arg2, arg1 + this.getCurrentWidth(), arg2 + this.getCurrentHeight());
    }

    // 783 obf: bootstrap.bkt._dwm
    method_274(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown): void {}

    // 783 obf: bootstrap.bkt._bu
    method_275(): boolean {
        return false;
    }

    // 783 obf: bootstrap.bkt._hij
    method_276(
        arg0?: unknown,
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: unknown,
        arg5?: unknown,
        arg6?: unknown,
        arg7?: unknown,
        arg8?: unknown,
        arg9?: unknown,
        arg10?: unknown,
        arg11?: unknown,
        arg12?: unknown
    ): void {}

    // 783 obf: bootstrap.bkt._it
    method_68(): void {}
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Component.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
