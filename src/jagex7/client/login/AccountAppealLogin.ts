import { Packet } from '../../bytepacking/Packet';
import { PublicKeys } from '../../game/runetek5/network/PublicKeys';
import { HTTPRequest } from '../../hal/http/HTTPRequest';
import { MathProvider } from '../../math/MathProvider';
import { WebPage } from '../network/packethandlers/WebPage';

// 858 obf: bootstrap.vo.o
let method_4030: (arg0: {
    // 858 obf: bootstrap.status
    status: number;
    // 858 obf: bootstrap.response
    response: ArrayBuffer;
}) => void;

// Candidate method: _bf = init

// 858 obf: bootstrap.vo.k
const field_4770 = 2;
// 858 obf: bootstrap.vo.j
let field_4771: unknown;

// 858 obf: bootstrap.vo.i
// 858 obf: bootstrap.vo
export class AccountAppealLogin {
    private constructor() {}

    // 858 obf: bootstrap.vo._wye
    static readonly field_2184: number = 0;

    // 858 obf: bootstrap.vo._wyf
    static readonly field_2185: number = 1;

    // 858 obf: bootstrap.vo._wyh
    static readonly field_2186: number = 2;

    // 858 obf: bootstrap.vo._wyj
    static readonly field_2187: number = 3;

    // 858 obf: bootstrap.vo._wyk
    static readonly field_2188: number = 4;

    // 858 obf: bootstrap.vo._wyl
    static readonly field_2189: number = 5;

    // 858 obf: bootstrap.vo._wym
    static readonly field_2190: number = 6;

    // 858 obf: bootstrap.vo._wyn
    static readonly field_2191: number = 7;

    // 858 obf: bootstrap.vo._bf
    static method_7(): void {
        if (location.protocol === 'https:') {
            field_4780 = WebPage.getHTTPURL(field_4782, true) + field_4781;
        } else {
            field_4780 = WebPage.getHTTPURL(field_4783, false) + field_4781;
        }
    }

    // 858 obf: bootstrap.vo._wyr
    static method_2592(arg0: unknown): number {
        if (arg0 !== field_4771) {
            field_4771 = arg0;
            field_4773 = AccountAppealLogin.field_2184;
        } else if (field_4773 !== AccountAppealLogin.field_2185) {
            field_4773 = AccountAppealLogin.field_2184;
        }

        if (field_4771 === undefined) {
            throw new Error('1780 ');
        }
        if (field_4773 === AccountAppealLogin.field_2184) {
            const var1 = { field_2192: 'req' };
            field_4773 = AccountAppealLogin.field_2185;
            const var2 = (
                HTTPRequest.get as ((
                    arg0: string,
                    arg1: typeof var1,
                    arg2: boolean,
                    arg3: number,
                    arg4: string
                ) => (arg0: unknown) => void) &
                    typeof HTTPRequest.get
            )(field_4780, var1, true, field_4774, field_4775);
            var2(method_4030);
        }
        return field_4773;
    }
}

// 858 obf: bootstrap.vo.e
let field_4773 = AccountAppealLogin.field_2184;
// 858 obf: bootstrap.vo.n
const field_4774 = 5e3;
// 858 obf: bootstrap.vo.q
const field_4775 = 'arraybuffer';
// 858 obf: bootstrap.vo.b
const field_4776 = 'WRONG';
// 858 obf: bootstrap.vo.c
const field_4777 = 'RELOAD';
// 858 obf: bootstrap.vo.r
const field_4778 = 'OFFLINE';
// 858 obf: bootstrap.vo.a
const field_4779 = 'Not permitted for social network accounts.';
// 858 obf: bootstrap.vo.d
let field_4780: string;
// 858 obf: bootstrap.vo.g
const field_4781 = 'm=accountappeal/login.ws';
// 858 obf: bootstrap.vo.s
const field_4782 = 'secure';
// 858 obf: bootstrap.vo.h
const field_4783 = 'services';
// 858 obf: bootstrap.vo.m
const field_4784 = 'passwordchoice.ws';

// 858 obf: bootstrap.vo.o
method_4030 = (arg0) => {
    if (arg0.status === 0) {
        field_4773 = AccountAppealLogin.field_2188;
        return;
    }
    if (arg0.status !== 200) {
        field_4773 = AccountAppealLogin.field_2189;
        return;
    }
    if (arg0.response.byteLength !== 8) {
        field_4773 = AccountAppealLogin.field_2189;
        return;
    }
    const var1 = new Packet(undefined, arg0.response);
    const var2 = var1.g8();
    const var3 = new Packet(128);
    const var4 = new Packet(128);
    const var5 = new Array<number>(4);
    var5[0] = Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32));
    var5[1] = Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32));
    var5[2] = Math.floor(var2.high);
    var5[3] = Math.floor(var2.low);
    var3.p1(10);
    for (let var6 = 0; var6 < 4; var6++) {
        var3.p4(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    for (let var7 = 0; var7 < 4; var7++) {
        var3.p4(var5[var7]);
    }
    var3.p4(0);
    var3.p4(0);
    for (let var8 = 0; var8 < 4; var8++) {
        var3.p4(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    var3.rsaEncrypt(PublicKeys.ACCOUNT_APPEAL_RSAE, PublicKeys.ACCOUNT_APPEAL_RSAM);
    var4.p1(10);
    for (let var9 = 0; var9 < 3; var9++) {
        var4.p4(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    for (let var10 = 0; var10 < 3; var10++) {
        var4.p4(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    var4.p2(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    for (let var11 = 0; var11 < 24; var11 += 4) {
        var4.p4(-1);
    }
    for (let var12 = 0; var12 < 2; var12++) {
        var4.p4(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    var4.rsaEncrypt(PublicKeys.ACCOUNT_APPEAL_RSAE, PublicKeys.ACCOUNT_APPEAL_RSAM);
    let var13 = (Packet.sizejstr as ((arg0: typeof field_4771) => number) & typeof Packet.sizejstr)(field_4771);
    if (var13 % 8 !== 0) {
        var13 += 8 - (var13 % 8);
    }
    const var14 = new Packet(var13);
    (var14.pjstr as ((arg0: typeof field_4771) => void) & typeof var14.pjstr)(field_4771);
    var14.tinyKeyEncrypt(var5, 0, var13);
    const var15 = var3.getPos();
    const var16 = var4.getPos();
    const var17 = new Packet(5 + var15 + var16 + var13);
    var17.p1(field_4770);
    var17.p1(var15);
    var17.pArrayBuffer(var3.getData(), 0, var15);
    var17.p1(var16);
    var17.pArrayBuffer(var4.getData(), 0, var16);
    var17.p2(var13);
    var17.pArrayBuffer(var14.getData(), 0, var13);
    let var18 = (
        String.fromCharCode.apply as ((arg0: undefined, arg1: Uint8Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
    )(undefined, new Uint8Array(var17.getData()));
    var18 = window.btoa(var18);
    const var19 = {
        field_2193: var18,
        field_2194: field_4784
    };
    const var20 = (
        HTTPRequest.get as ((arg0: string, arg1: typeof var19, arg2: boolean, arg3: number, arg4: string) => (arg0: unknown) => void) &
            typeof HTTPRequest.get
    )(field_4780, var19, true, field_4774, field_4775);
    var20(
        (arg0: {
            // 858 obf: bootstrap.status
            status: number;
            // 858 obf: bootstrap.response
            response: ArrayBuffer;
        }) => {
            if (arg0.status === 0) {
                field_4773 = AccountAppealLogin.field_2188;
                return;
            }
            if (arg0.status !== 200) {
                field_4773 = AccountAppealLogin.field_2189;
                return;
            }
            const var1 = arg0.response;
            const var2 = (
                String.fromCharCode.apply as ((arg0: undefined, arg1: Uint8Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
            )(undefined, new Uint8Array(var1, 0, var1.byteLength - 1));
            if (var2 === field_4778) {
                field_4773 = AccountAppealLogin.field_2188;
                return;
            }
            if (var2 === field_4777) {
                field_4773 = AccountAppealLogin.field_2187;
                return;
            }
            if (var2 === field_4776) {
                field_4773 = AccountAppealLogin.field_2191;
                return;
            }
            if (var2 === field_4779) {
                field_4773 = AccountAppealLogin.field_2190;
                return;
            }
            const var3 = new Packet(undefined, var1);
            var3.method_29(var5, 0, var1.byteLength);
            const var4 = var3.gjstr();
            WebPage.method_2582(var4, true);
            field_4773 = AccountAppealLogin.field_2186;
        }
    );
};
