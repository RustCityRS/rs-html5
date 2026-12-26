import { Packet } from '../../bytepacking/Packet';
import { PublicKeys } from '../../game/runetek5/network/PublicKeys';
import { HTTPRequest } from '../../hal/http/HTTPRequest';
import { MathProvider } from '../../math/MathProvider';
import { WebPage } from '../network/packethandlers/WebPage';

// 831 obf: bootstrap.bkp.o
let method_4908: (arg0: {
    // 831 obf: bootstrap.status
    status: number;
    // 831 obf: bootstrap.response
    response: ArrayBuffer;
}) => void;

// Candidate method: _bg = init

// 831 obf: bootstrap.bkp.m
const field_6357 = 2;
// 831 obf: bootstrap.bkp.k
let field_6358: unknown;

// 831 obf: bootstrap.bkp.j
// 831 obf: bootstrap.bkp
export class AccountAppealLogin {
    private constructor() {}

    // 831 obf: bootstrap.bkp._wve
    static readonly field_3842: number = 0;

    // 831 obf: bootstrap.bkp._wvg
    static readonly field_3843: number = 1;

    // 831 obf: bootstrap.bkp._wvi
    static readonly field_3844: number = 2;

    // 831 obf: bootstrap.bkp._wvk
    static readonly field_3845: number = 3;

    // 831 obf: bootstrap.bkp._wvm
    static readonly field_3846: number = 4;

    // 831 obf: bootstrap.bkp._wvo
    static readonly field_3847: number = 5;

    // 831 obf: bootstrap.bkp._wvp
    static readonly field_3848: number = 6;

    // 831 obf: bootstrap.bkp._wvq
    static readonly field_3849: number = 7;

    // 831 obf: bootstrap.bkp._bg
    static method_21(): void {
        if (location.protocol === 'https:') {
            field_6367 = WebPage.method_2568(field_6369, true) + field_6368;
        } else {
            field_6367 = WebPage.method_2568(field_6370, false) + field_6368;
        }
    }

    // 831 obf: bootstrap.bkp._wvt
    static method_3516(arg0: unknown): number {
        if (arg0 !== field_6358) {
            field_6358 = arg0;
            field_6360 = AccountAppealLogin.field_3842;
        } else if (field_6360 !== AccountAppealLogin.field_3843) {
            field_6360 = AccountAppealLogin.field_3842;
        }

        if (field_6358 === undefined) {
            throw new Error('897 ');
        }
        if (field_6360 === AccountAppealLogin.field_3842) {
            const var1 = { field_3850: 'req' };
            field_6360 = AccountAppealLogin.field_3843;
            const var2 = (
                HTTPRequest.get as ((
                    arg0: string,
                    arg1: typeof var1,
                    arg2: boolean,
                    arg3: number,
                    arg4: string
                ) => (arg0: unknown) => void) &
                    typeof HTTPRequest.get
            )(field_6367, var1, true, field_6361, field_6362);
            var2(method_4908);
        }
        return field_6360;
    }
}

// 831 obf: bootstrap.bkp.g
let field_6360 = AccountAppealLogin.field_3842;
// 831 obf: bootstrap.bkp.h
const field_6361 = 5e3;
// 831 obf: bootstrap.bkp.q
const field_6362 = 'arraybuffer';
// 831 obf: bootstrap.bkp.b
const field_6363 = 'WRONG';
// 831 obf: bootstrap.bkp.c
const field_6364 = 'RELOAD';
// 831 obf: bootstrap.bkp.r
const field_6365 = 'OFFLINE';
// 831 obf: bootstrap.bkp.a
const field_6366 = 'Not permitted for social network accounts.';
// 831 obf: bootstrap.bkp.e
let field_6367: string;
// 831 obf: bootstrap.bkp.d
const field_6368 = 'm=accountappeal/login.ws';
// 831 obf: bootstrap.bkp.s
const field_6369 = 'secure';
// 831 obf: bootstrap.bkp.i
const field_6370 = 'services';
// 831 obf: bootstrap.bkp.n
const field_6371 = 'passwordchoice.ws';

// 831 obf: bootstrap.bkp.o
method_4908 = (arg0) => {
    if (arg0.status === 0) {
        field_6360 = AccountAppealLogin.field_3846;
        return;
    }
    if (arg0.status !== 200) {
        field_6360 = AccountAppealLogin.field_3847;
        return;
    }
    if (arg0.response.byteLength !== 8) {
        field_6360 = AccountAppealLogin.field_3847;
        return;
    }
    const var1 = new Packet(undefined, arg0.response);
    const var2 = var1.method_231();
    const var3 = new Packet(128);
    const var4 = new Packet(128);
    const var5 = new Array<number>(4);
    var5[0] = Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32));
    var5[1] = Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32));
    var5[2] = Math.floor(var2.high);
    var5[3] = Math.floor(var2.low);
    var3.method_210(10);
    for (let var6 = 0; var6 < 4; var6++) {
        var3.method_214(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    for (let var7 = 0; var7 < 4; var7++) {
        var3.method_214(var5[var7]);
    }
    var3.method_214(0);
    var3.method_214(0);
    for (let var8 = 0; var8 < 4; var8++) {
        var3.method_214(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    var3.rsaEncrypt(PublicKeys.ACCOUNT_APPEAL_RSAE, PublicKeys.ACCOUNT_APPEAL_RSAM);
    var4.method_210(10);
    for (let var9 = 0; var9 < 3; var9++) {
        var4.method_214(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    for (let var10 = 0; var10 < 3; var10++) {
        var4.method_214(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    var4.method_212(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    for (let var11 = 0; var11 < 24; var11 += 4) {
        var4.method_214(-1);
    }
    for (let var12 = 0; var12 < 2; var12++) {
        var4.method_214(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    var4.rsaEncrypt(PublicKeys.ACCOUNT_APPEAL_RSAE, PublicKeys.ACCOUNT_APPEAL_RSAM);
    let var13 = (Packet.method_205 as ((arg0: typeof field_6358) => number) & typeof Packet.method_205)(field_6358);
    if (var13 % 8 !== 0) {
        var13 += 8 - (var13 % 8);
    }
    const var14 = new Packet(var13);
    (var14.method_221 as ((arg0: typeof field_6358) => void) & typeof var14.method_221)(field_6358);
    var14.method_252(var5, 0, var13);
    const var15 = var3.getPos();
    const var16 = var4.getPos();
    const var17 = new Packet(5 + var15 + var16 + var13);
    var17.method_210(field_6357);
    var17.method_210(var15);
    var17.pArrayBuffer(var3.getData(), 0, var15);
    var17.method_210(var16);
    var17.pArrayBuffer(var4.getData(), 0, var16);
    var17.method_212(var13);
    var17.pArrayBuffer(var14.getData(), 0, var13);
    let var18 = (
        String.fromCharCode.apply as ((arg0: undefined, arg1: Uint8Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
    )(undefined, new Uint8Array(var17.getData()));
    var18 = window.btoa(var18);
    const var19 = {
        field_3851: var18,
        field_3852: field_6371
    };
    const var20 = (
        HTTPRequest.get as ((arg0: string, arg1: typeof var19, arg2: boolean, arg3: number, arg4: string) => (arg0: unknown) => void) &
            typeof HTTPRequest.get
    )(field_6367, var19, true, field_6361, field_6362);
    var20(
        (arg0: {
            // 831 obf: bootstrap.status
            status: number;
            // 831 obf: bootstrap.response
            response: ArrayBuffer;
        }) => {
            if (arg0.status === 0) {
                field_6360 = AccountAppealLogin.field_3846;
                return;
            }
            if (arg0.status !== 200) {
                field_6360 = AccountAppealLogin.field_3847;
                return;
            }
            const var1 = arg0.response;
            const var2 = (
                String.fromCharCode.apply as ((arg0: undefined, arg1: Uint8Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
            )(undefined, new Uint8Array(var1, 0, var1.byteLength - 1));
            if (var2 === field_6365) {
                field_6360 = AccountAppealLogin.field_3846;
                return;
            }
            if (var2 === field_6364) {
                field_6360 = AccountAppealLogin.field_3845;
                return;
            }
            if (var2 === field_6363) {
                field_6360 = AccountAppealLogin.field_3849;
                return;
            }
            if (var2 === field_6366) {
                field_6360 = AccountAppealLogin.field_3848;
                return;
            }
            const var3 = new Packet(undefined, var1);
            var3.method_253(var5, 0, var1.byteLength);
            const var4 = var3.method_241();
            WebPage.method_3515(var4, true);
            field_6360 = AccountAppealLogin.field_3844;
        }
    );
};
