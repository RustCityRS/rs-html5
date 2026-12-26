import { Packet } from '../../bytepacking/Packet';
import { PublicKeys } from '../../game/runetek5/network/PublicKeys';
import { HTTPRequest } from '../../hal/http/HTTPRequest';
import { MathProvider } from '../../math/MathProvider';
import { WebPage } from '../network/packethandlers/WebPage';

// 855 obf: bootstrap.bfj.o
let method_5329: (arg0: {
    // 855 obf: bootstrap.status
    status: number;
    // 855 obf: bootstrap.response
    response: ArrayBuffer;
}) => void;

// Candidate method: _bg = init

// 855 obf: bootstrap.bfj.m
const field_6828 = 2;
// 855 obf: bootstrap.bfj.k
let field_6829: unknown;

// 855 obf: bootstrap.bfj.j
// 855 obf: bootstrap.bfj
export class AccountAppealLogin {
    private constructor() {}

    // 855 obf: bootstrap.bfj._wyv
    static readonly field_4091: number = 0;

    // 855 obf: bootstrap.bfj._wyx
    static readonly field_4092: number = 1;

    // 855 obf: bootstrap.bfj._wyy
    static readonly field_4093: number = 2;

    // 855 obf: bootstrap.bfj._wza
    static readonly field_4094: number = 3;

    // 855 obf: bootstrap.bfj._wzb
    static readonly field_4095: number = 4;

    // 855 obf: bootstrap.bfj._wzc
    static readonly field_4096: number = 5;

    // 855 obf: bootstrap.bfj._wzd
    static readonly field_4097: number = 6;

    // 855 obf: bootstrap.bfj._wze
    static readonly field_4098: number = 7;

    // 855 obf: bootstrap.bfj._bg
    static method_1(): void {
        if (location.protocol === 'https:') {
            field_6838 = WebPage.method_2289(field_6840, true) + field_6839;
        } else {
            field_6838 = WebPage.method_2289(field_6841, false) + field_6839;
        }
    }

    // 855 obf: bootstrap.bfj._wzi
    static method_3845(arg0: unknown): number {
        if (arg0 !== field_6829) {
            field_6829 = arg0;
            field_6831 = AccountAppealLogin.field_4091;
        } else if (field_6831 !== AccountAppealLogin.field_4092) {
            field_6831 = AccountAppealLogin.field_4091;
        }

        if (field_6829 === undefined) {
            throw new Error('1705 ');
        }
        if (field_6831 === AccountAppealLogin.field_4091) {
            const var1 = { field_4099: 'req' };
            field_6831 = AccountAppealLogin.field_4092;
            const var2 = (
                HTTPRequest.get as ((
                    arg0: string,
                    arg1: typeof var1,
                    arg2: boolean,
                    arg3: number,
                    arg4: string
                ) => (arg0: unknown) => void) &
                    typeof HTTPRequest.get
            )(field_6838, var1, true, field_6832, field_6833);
            var2(method_5329);
        }
        return field_6831;
    }
}

// 855 obf: bootstrap.bfj.e
let field_6831 = AccountAppealLogin.field_4091;
// 855 obf: bootstrap.bfj.h
const field_6832 = 5e3;
// 855 obf: bootstrap.bfj.q
const field_6833 = 'arraybuffer';
// 855 obf: bootstrap.bfj.b
const field_6834 = 'WRONG';
// 855 obf: bootstrap.bfj.c
const field_6835 = 'RELOAD';
// 855 obf: bootstrap.bfj.r
const field_6836 = 'OFFLINE';
// 855 obf: bootstrap.bfj.a
const field_6837 = 'Not permitted for social network accounts.';
// 855 obf: bootstrap.bfj.d
let field_6838: string;
// 855 obf: bootstrap.bfj.g
const field_6839 = 'm=accountappeal/login.ws';
// 855 obf: bootstrap.bfj.s
const field_6840 = 'secure';
// 855 obf: bootstrap.bfj.i
const field_6841 = 'services';
// 855 obf: bootstrap.bfj.n
const field_6842 = 'passwordchoice.ws';

// 855 obf: bootstrap.bfj.o
method_5329 = (arg0) => {
    if (arg0.status === 0) {
        field_6831 = AccountAppealLogin.field_4095;
        return;
    }
    if (arg0.status !== 200) {
        field_6831 = AccountAppealLogin.field_4096;
        return;
    }
    if (arg0.response.byteLength !== 8) {
        field_6831 = AccountAppealLogin.field_4096;
        return;
    }
    const var1 = Packet(undefined, arg0.response);
    const var2 = var1.method_651();
    const var3 = Packet(128);
    const var4 = Packet(128);
    const var5 = new Array<number>(4);
    var5[0] = Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32));
    var5[1] = Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32));
    var5[2] = Math.floor(var2.high);
    var5[3] = Math.floor(var2.low);
    var3.method_179(10);
    for (let var6 = 0; var6 < 4; var6++) {
        var3.method_188(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    for (let var7 = 0; var7 < 4; var7++) {
        var3.method_188(var5[var7]);
    }
    var3.method_188(0);
    var3.method_188(0);
    for (let var8 = 0; var8 < 4; var8++) {
        var3.method_188(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    var3.rsaEncrypt(PublicKeys.field_3188, PublicKeys.ACCOUNT_APPEAL_RSAM);
    var4.method_179(10);
    for (let var9 = 0; var9 < 3; var9++) {
        var4.method_188(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    for (let var10 = 0; var10 < 3; var10++) {
        var4.method_188(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    var4.method_178(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    for (let var11 = 0; var11 < 24; var11 += 4) {
        var4.method_188(-1);
    }
    for (let var12 = 0; var12 < 2; var12++) {
        var4.method_188(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    var4.rsaEncrypt(PublicKeys.field_3188, PublicKeys.ACCOUNT_APPEAL_RSAM);
    let var13 = (Packet.method_630 as ((arg0: typeof field_6829) => number) & typeof Packet.method_630)(field_6829);
    if (var13 % 8 !== 0) {
        var13 += 8 - (var13 % 8);
    }
    const var14 = Packet(var13);
    (var14.method_643 as ((arg0: typeof field_6829) => void) & typeof var14.method_643)(field_6829);
    var14.method_672(var5, 0, var13);
    const var15 = var3.getPos();
    const var16 = var4.getPos();
    const var17 = Packet(5 + var15 + var16 + var13);
    var17.method_179(field_6828);
    var17.method_179(var15);
    var17.pArrayBuffer(var3.getData(), 0, var15);
    var17.method_179(var16);
    var17.pArrayBuffer(var4.getData(), 0, var16);
    var17.method_178(var13);
    var17.pArrayBuffer(var14.getData(), 0, var13);
    let var18 = (
        String.fromCharCode.apply as ((arg0: undefined, arg1: Uint8Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
    )(undefined, new Uint8Array(var17.getData()));
    var18 = window.btoa(var18);
    const var19 = {
        field_4100: var18,
        field_4101: field_6842
    };
    const var20 = (
        HTTPRequest.get as ((arg0: string, arg1: typeof var19, arg2: boolean, arg3: number, arg4: string) => (arg0: unknown) => void) &
            typeof HTTPRequest.get
    )(field_6838, var19, true, field_6832, field_6833);
    var20(
        (arg0: {
            // 855 obf: bootstrap.status
            status: number;
            // 855 obf: bootstrap.response
            response: ArrayBuffer;
        }) => {
            if (arg0.status === 0) {
                field_6831 = AccountAppealLogin.field_4095;
                return;
            }
            if (arg0.status !== 200) {
                field_6831 = AccountAppealLogin.field_4096;
                return;
            }
            const var1 = arg0.response;
            const var2 = (
                String.fromCharCode.apply as ((arg0: undefined, arg1: Uint8Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
            )(undefined, new Uint8Array(var1, 0, var1.byteLength - 1));
            if (var2 === field_6836) {
                field_6831 = AccountAppealLogin.field_4095;
                return;
            }
            if (var2 === field_6835) {
                field_6831 = AccountAppealLogin.field_4094;
                return;
            }
            if (var2 === field_6834) {
                field_6831 = AccountAppealLogin.field_4098;
                return;
            }
            if (var2 === field_6837) {
                field_6831 = AccountAppealLogin.field_4097;
                return;
            }
            const var3 = Packet(undefined, var1);
            var3.method_673(var5, 0, var1.byteLength);
            const var4 = var3.method_661();
            WebPage.method_3591(var4, true);
            field_6831 = AccountAppealLogin.field_4093;
        }
    );
};
