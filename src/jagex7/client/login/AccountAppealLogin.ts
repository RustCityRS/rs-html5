import { Packet } from '../../bytepacking/Packet';
import { PublicKeys } from '../../game/runetek5/network/PublicKeys';
import { HTTPRequest } from '../../hal/http/HTTPRequest';
import { MathProvider } from '../../math/MathProvider';
import { WebPage } from '../network/packethandlers/WebPage';

// 780 obf: bootstrap.ww.k
let method_4751: (arg0: {
    // 780 obf: bootstrap.status
    status: number;
    // 780 obf: bootstrap.response
    response: ArrayBuffer;
}) => void;

// Candidate method: _bi = init

// 780 obf: bootstrap.ww.i
const field_6174 = 2;
// 780 obf: bootstrap.ww.h
let field_6175: unknown;

// 780 obf: bootstrap.ww.g
// 780 obf: bootstrap.ww
export class AccountAppealLogin {
    private constructor() {}

    // 780 obf: bootstrap.ww._vgk
    static readonly field_3818: number = 0;

    // 780 obf: bootstrap.ww._vgm
    static readonly field_3819: number = 1;

    // 780 obf: bootstrap.ww._vgo
    static readonly field_3820: number = 2;

    // 780 obf: bootstrap.ww._vgp
    static readonly field_3821: number = 3;

    // 780 obf: bootstrap.ww._vgr
    static readonly field_3822: number = 4;

    // 780 obf: bootstrap.ww._vgt
    static readonly field_3823: number = 5;

    // 780 obf: bootstrap.ww._vgu
    static readonly field_3824: number = 6;

    // 780 obf: bootstrap.ww._vgv
    static readonly field_3825: number = 7;

    // 780 obf: bootstrap.ww._bi
    static method_7(): void {
        if (location.protocol === 'https:') {
            field_6184 = WebPage.method_1554(field_6186, true) + field_6185;
        } else {
            field_6184 = WebPage.method_1554(field_6187, false) + field_6185;
        }
    }

    // 780 obf: bootstrap.ww._vgy
    static method_3517(arg0: unknown): number {
        if (arg0 !== field_6175) {
            field_6175 = arg0;
            field_6177 = AccountAppealLogin.field_3818;
        } else if (field_6177 !== AccountAppealLogin.field_3819) {
            field_6177 = AccountAppealLogin.field_3818;
        }

        if (field_6175 === undefined) {
            throw new Error('1488 ');
        }
        if (field_6177 === AccountAppealLogin.field_3818) {
            const var1 = { field_3826: 'req' };
            field_6177 = AccountAppealLogin.field_3819;
            const var2 = (
                HTTPRequest.get as ((
                    arg0: string,
                    arg1: typeof var1,
                    arg2: boolean,
                    arg3: number,
                    arg4: string
                ) => (arg0: unknown) => void) &
                    typeof HTTPRequest.get
            )(field_6184, var1, true, field_6178, field_6179);
            var2(method_4751);
        }
        return field_6177;
    }
}

// 780 obf: bootstrap.ww.e
let field_6177 = AccountAppealLogin.field_3818;
// 780 obf: bootstrap.ww.p
const field_6178 = 5e3;
// 780 obf: bootstrap.ww.m
const field_6179 = 'arraybuffer';
// 780 obf: bootstrap.ww.b
const field_6180 = 'WRONG';
// 780 obf: bootstrap.ww.c
const field_6181 = 'RELOAD';
// 780 obf: bootstrap.ww.o
const field_6182 = 'OFFLINE';
// 780 obf: bootstrap.ww.a
const field_6183 = 'Not permitted for social network accounts.';
// 780 obf: bootstrap.ww.d
let field_6184: string;
// 780 obf: bootstrap.ww.n
const field_6185 = 'm=accountappeal/login.ws';
// 780 obf: bootstrap.ww.q
const field_6186 = 'secure';
// 780 obf: bootstrap.ww.f
const field_6187 = 'services';
// 780 obf: bootstrap.ww.j
const field_6188 = 'passwordchoice.ws';

// 780 obf: bootstrap.ww.k
method_4751 = (arg0) => {
    if (arg0.status === 0) {
        field_6177 = AccountAppealLogin.field_3822;
        return;
    }
    if (arg0.status !== 200) {
        field_6177 = AccountAppealLogin.field_3823;
        return;
    }
    if (arg0.response.byteLength !== 8) {
        field_6177 = AccountAppealLogin.field_3823;
        return;
    }
    const var1 = new Packet(undefined, arg0.response);
    const var2 = var1.method_305();
    const var3 = new Packet(128);
    const var4 = new Packet(128);
    const var5 = new Array<number>(4);
    var5[0] = Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32));
    var5[1] = Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32));
    var5[2] = Math.floor(var2.high);
    var5[3] = Math.floor(var2.low);
    var3.method_286(10);
    for (let var6 = 0; var6 < 4; var6++) {
        var3.method_290(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    for (let var7 = 0; var7 < 4; var7++) {
        var3.method_290(var5[var7]);
    }
    var3.method_290(0);
    var3.method_290(0);
    for (let var8 = 0; var8 < 4; var8++) {
        var3.method_290(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    var3.rsaEncrypt(PublicKeys.ACCOUNT_APPEAL_RSAE, PublicKeys.ACCOUNT_APPEAL_RSAM);
    var4.method_286(10);
    for (let var9 = 0; var9 < 3; var9++) {
        var4.method_290(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    for (let var10 = 0; var10 < 3; var10++) {
        var4.method_290(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    var4.method_288(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    for (let var11 = 0; var11 < 24; var11 += 4) {
        var4.method_290(-1);
    }
    for (let var12 = 0; var12 < 2; var12++) {
        var4.method_290(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    var4.rsaEncrypt(PublicKeys.ACCOUNT_APPEAL_RSAE, PublicKeys.ACCOUNT_APPEAL_RSAM);
    let var13 = (Packet.method_280 as ((arg0: typeof field_6175) => number) & typeof Packet.method_280)(field_6175);
    if (var13 % 8 !== 0) {
        var13 += 8 - (var13 % 8);
    }
    const var14 = new Packet(var13);
    (var14.method_297 as ((arg0: typeof field_6175) => void) & typeof var14.method_297)(field_6175);
    var14.method_326(var5, 0, var13);
    const var15 = var3.getPos();
    const var16 = var4.getPos();
    const var17 = new Packet(5 + var15 + var16 + var13);
    var17.method_286(field_6174);
    var17.method_286(var15);
    var17.method_299(var3.getData(), 0, var15);
    var17.method_286(var16);
    var17.method_299(var4.getData(), 0, var16);
    var17.method_288(var13);
    var17.method_299(var14.getData(), 0, var13);
    let var18 = (
        String.fromCharCode.apply as ((arg0: undefined, arg1: Uint8Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
    )(undefined, new Uint8Array(var17.getData()));
    var18 = window.btoa(var18);
    const var19 = {
        field_3827: var18,
        field_3828: field_6188
    };
    const var20 = (
        HTTPRequest.get as ((arg0: string, arg1: typeof var19, arg2: boolean, arg3: number, arg4: string) => (arg0: unknown) => void) &
            typeof HTTPRequest.get
    )(field_6184, var19, true, field_6178, field_6179);
    var20(
        (arg0: {
            // 780 obf: bootstrap.status
            status: number;
            // 780 obf: bootstrap.response
            response: ArrayBuffer;
        }) => {
            if (arg0.status === 0) {
                field_6177 = AccountAppealLogin.field_3822;
                return;
            }
            if (arg0.status !== 200) {
                field_6177 = AccountAppealLogin.field_3823;
                return;
            }
            const var1 = arg0.response;
            const var2 = (
                String.fromCharCode.apply as ((arg0: undefined, arg1: Uint8Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
            )(undefined, new Uint8Array(var1, 0, var1.byteLength - 1));
            if (var2 === field_6182) {
                field_6177 = AccountAppealLogin.field_3822;
                return;
            }
            if (var2 === field_6181) {
                field_6177 = AccountAppealLogin.field_3821;
                return;
            }
            if (var2 === field_6180) {
                field_6177 = AccountAppealLogin.field_3825;
                return;
            }
            if (var2 === field_6183) {
                field_6177 = AccountAppealLogin.field_3824;
                return;
            }
            const var3 = new Packet(undefined, var1);
            var3.method_327(var5, 0, var1.byteLength);
            const var4 = var3.method_315();
            WebPage.method_1553(var4, true);
            field_6177 = AccountAppealLogin.field_3820;
        }
    );
};
