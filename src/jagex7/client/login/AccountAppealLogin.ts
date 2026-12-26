import { Packet } from '../../bytepacking/Packet';
import { PublicKeys } from '../../game/runetek5/network/PublicKeys';
import { HTTPRequest } from '../../hal/http/HTTPRequest';
import { MathProvider } from '../../math/MathProvider';
import { WebPage } from '../network/packethandlers/WebPage';

// 854 obf: bootstrap.bcw.n
let method_4814: (arg0: {
    // 854 obf: bootstrap.status
    status: number;
    // 854 obf: bootstrap.response
    response: ArrayBuffer;
}) => void;

// Candidate method: _bg = init

// 854 obf: bootstrap.bcw.k
const field_6074 = 2;
// 854 obf: bootstrap.bcw.j
let field_6075: unknown;

// 854 obf: bootstrap.bcw.i
// 854 obf: bootstrap.bcw
export class AccountAppealLogin {
    private constructor() {}

    // 854 obf: bootstrap.bcw._wyz
    static readonly field_3382: number = 0;

    // 854 obf: bootstrap.bcw._wzb
    static readonly field_3383: number = 1;

    // 854 obf: bootstrap.bcw._wzd
    static readonly field_3384: number = 2;

    // 854 obf: bootstrap.bcw._wze
    static readonly field_3385: number = 3;

    // 854 obf: bootstrap.bcw._wzg
    static readonly field_3386: number = 4;

    // 854 obf: bootstrap.bcw._wzi
    static readonly field_3387: number = 5;

    // 854 obf: bootstrap.bcw._wzj
    static readonly field_3388: number = 6;

    // 854 obf: bootstrap.bcw._wzk
    static readonly field_3389: number = 7;

    // 854 obf: bootstrap.bcw._bg
    static method_1(): void {
        if (location.protocol === 'https:') {
            field_6084 = WebPage.method_2297(field_6086, true) + field_6085;
        } else {
            field_6084 = WebPage.method_2297(field_6087, false) + field_6085;
        }
    }

    // 854 obf: bootstrap.bcw._wzm
    static method_2881(arg0: unknown): number {
        if (arg0 !== field_6075) {
            field_6075 = arg0;
            field_6077 = AccountAppealLogin.field_3382;
        } else if (field_6077 !== AccountAppealLogin.field_3383) {
            field_6077 = AccountAppealLogin.field_3382;
        }

        if (field_6075 === undefined) {
            throw new Error('1914 ');
        }
        if (field_6077 === AccountAppealLogin.field_3382) {
            const var1 = { field_3390: 'req' };
            field_6077 = AccountAppealLogin.field_3383;
            const var2 = (
                HTTPRequest.get as ((
                    arg0: string,
                    arg1: typeof var1,
                    arg2: boolean,
                    arg3: number,
                    arg4: string
                ) => (arg0: unknown) => void) &
                    typeof HTTPRequest.get
            )(field_6084, var1, true, field_6078, field_6079);
            var2(method_4814);
        }
        return field_6077;
    }
}

// 854 obf: bootstrap.bcw.e
let field_6077 = AccountAppealLogin.field_3382;
// 854 obf: bootstrap.bcw.g
const field_6078 = 5e3;
// 854 obf: bootstrap.bcw.o
const field_6079 = 'arraybuffer';
// 854 obf: bootstrap.bcw.b
const field_6080 = 'WRONG';
// 854 obf: bootstrap.bcw.c
const field_6081 = 'RELOAD';
// 854 obf: bootstrap.bcw.q
const field_6082 = 'OFFLINE';
// 854 obf: bootstrap.bcw.a
const field_6083 = 'Not permitted for social network accounts.';
// 854 obf: bootstrap.bcw.d
let field_6084: string;
// 854 obf: bootstrap.bcw.r
const field_6085 = 'm=accountappeal/login.ws';
// 854 obf: bootstrap.bcw.s
const field_6086 = 'secure';
// 854 obf: bootstrap.bcw.h
const field_6087 = 'services';
// 854 obf: bootstrap.bcw.m
const field_6088 = 'passwordchoice.ws';

// 854 obf: bootstrap.bcw.n
method_4814 = (arg0) => {
    if (arg0.status === 0) {
        field_6077 = AccountAppealLogin.field_3386;
        return;
    }
    if (arg0.status !== 200) {
        field_6077 = AccountAppealLogin.field_3387;
        return;
    }
    if (arg0.response.byteLength !== 8) {
        field_6077 = AccountAppealLogin.field_3387;
        return;
    }
    const var1 = Packet(undefined, arg0.response);
    const var2 = var1.method_114();
    const var3 = Packet(128);
    const var4 = Packet(128);
    const var5 = new Array<number>(4);
    var5[0] = Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32));
    var5[1] = Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32));
    var5[2] = Math.floor(var2.high);
    var5[3] = Math.floor(var2.low);
    var3.method_149(10);
    for (let var6 = 0; var6 < 4; var6++) {
        var3.method_153(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    for (let var7 = 0; var7 < 4; var7++) {
        var3.method_153(var5[var7]);
    }
    var3.method_153(0);
    var3.method_153(0);
    for (let var8 = 0; var8 < 4; var8++) {
        var3.method_153(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    var3.rsaEncrypt(PublicKeys.ACCOUNT_APPEAL_RSAE, PublicKeys.ACCOUNT_APPEAL_RSAM);
    var4.method_149(10);
    for (let var9 = 0; var9 < 3; var9++) {
        var4.method_153(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    for (let var10 = 0; var10 < 3; var10++) {
        var4.method_153(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    var4.method_151(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    for (let var11 = 0; var11 < 24; var11 += 4) {
        var4.method_153(-1);
    }
    for (let var12 = 0; var12 < 2; var12++) {
        var4.method_153(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    var4.rsaEncrypt(PublicKeys.ACCOUNT_APPEAL_RSAE, PublicKeys.ACCOUNT_APPEAL_RSAM);
    let var13 = (Packet.method_144 as ((arg0: typeof field_6075) => number) & typeof Packet.method_144)(field_6075);
    if (var13 % 8 !== 0) {
        var13 += 8 - (var13 % 8);
    }
    const var14 = Packet(var13);
    (var14.method_159 as ((arg0: typeof field_6075) => void) & typeof var14.method_159)(field_6075);
    var14.method_185(var5, 0, var13);
    const var15 = var3.getPos();
    const var16 = var4.getPos();
    const var17 = Packet(5 + var15 + var16 + var13);
    var17.method_149(field_6074);
    var17.method_149(var15);
    var17.pArrayBuffer(var3.getData(), 0, var15);
    var17.method_149(var16);
    var17.pArrayBuffer(var4.getData(), 0, var16);
    var17.method_151(var13);
    var17.pArrayBuffer(var14.getData(), 0, var13);
    let var18 = (
        String.fromCharCode.apply as ((arg0: undefined, arg1: Uint8Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
    )(undefined, new Uint8Array(var17.getData()));
    var18 = window.btoa(var18);
    const var19 = {
        field_3391: var18,
        field_3392: field_6088
    };
    const var20 = (
        HTTPRequest.get as ((arg0: string, arg1: typeof var19, arg2: boolean, arg3: number, arg4: string) => (arg0: unknown) => void) &
            typeof HTTPRequest.get
    )(field_6084, var19, true, field_6078, field_6079);
    var20(
        (arg0: {
            // 854 obf: bootstrap.status
            status: number;
            // 854 obf: bootstrap.response
            response: ArrayBuffer;
        }) => {
            if (arg0.status === 0) {
                field_6077 = AccountAppealLogin.field_3386;
                return;
            }
            if (arg0.status !== 200) {
                field_6077 = AccountAppealLogin.field_3387;
                return;
            }
            const var1 = arg0.response;
            const var2 = (
                String.fromCharCode.apply as ((arg0: undefined, arg1: Uint8Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
            )(undefined, new Uint8Array(var1, 0, var1.byteLength - 1));
            if (var2 === field_6082) {
                field_6077 = AccountAppealLogin.field_3386;
                return;
            }
            if (var2 === field_6081) {
                field_6077 = AccountAppealLogin.field_3385;
                return;
            }
            if (var2 === field_6080) {
                field_6077 = AccountAppealLogin.field_3389;
                return;
            }
            if (var2 === field_6083) {
                field_6077 = AccountAppealLogin.field_3388;
                return;
            }
            const var3 = Packet(undefined, var1);
            var3.method_186(var5, 0, var1.byteLength);
            const var4 = var3.method_111();
            WebPage.method_2880(var4, true);
            field_6077 = AccountAppealLogin.field_3384;
        }
    );
};
