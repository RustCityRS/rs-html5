import { Packet } from '../../bytepacking/Packet';
import { PublicKeys } from '../../game/runetek5/network/PublicKeys';
import { HTTPRequest } from '../../hal/http/HTTPRequest';
import { MathProvider } from '../../math/MathProvider';
import { WebPage } from '../network/packethandlers/WebPage';

// 822 obf: bootstrap.xq.n
let method_4691: (arg0: {
    // 822 obf: bootstrap.status
    status: number;
    // 822 obf: bootstrap.response
    response: ArrayBuffer;
}) => void;

// Candidate method: _bg = init

// 822 obf: bootstrap.xq.k
const field_5731 = 2;
// 822 obf: bootstrap.xq.j
let field_5732: unknown;

// 822 obf: bootstrap.xq.i
// 822 obf: bootstrap.xq
export class AccountAppealLogin {
    private constructor() {}

    // 822 obf: bootstrap.xq._wlm
    static readonly field_2567: number = 0;

    // 822 obf: bootstrap.xq._wlo
    static readonly field_2568: number = 1;

    // 822 obf: bootstrap.xq._wlq
    static readonly field_2569: number = 2;

    // 822 obf: bootstrap.xq._wls
    static readonly field_2570: number = 3;

    // 822 obf: bootstrap.xq._wlu
    static readonly field_2571: number = 4;

    // 822 obf: bootstrap.xq._wlv
    static readonly field_2572: number = 5;

    // 822 obf: bootstrap.xq._wlx
    static readonly field_2573: number = 6;

    // 822 obf: bootstrap.xq._wlz
    static readonly field_2574: number = 7;

    // 822 obf: bootstrap.xq._bg
    static method_1(): void {
        if (location.protocol === 'https:') {
            field_5741 = WebPage.method_2084(field_5743, true) + field_5742;
        } else {
            field_5741 = WebPage.method_2084(field_5744, false) + field_5742;
        }
    }

    // 822 obf: bootstrap.xq._wmc
    static method_2160(arg0: unknown): number {
        if (arg0 !== field_5732) {
            field_5732 = arg0;
            field_5734 = AccountAppealLogin.field_2567;
        } else if (field_5734 !== AccountAppealLogin.field_2568) {
            field_5734 = AccountAppealLogin.field_2567;
        }

        if (field_5732 === undefined) {
            throw new Error('1634 ');
        }
        if (field_5734 === AccountAppealLogin.field_2567) {
            const var1 = { field_2575: 'req' };
            field_5734 = AccountAppealLogin.field_2568;
            const var2 = (
                HTTPRequest.get as ((
                    arg0: string,
                    arg1: typeof var1,
                    arg2: boolean,
                    arg3: number,
                    arg4: string
                ) => (arg0: unknown) => void) &
                    typeof HTTPRequest.get
            )(field_5741, var1, true, field_5735, field_5736);
            var2(method_4691);
        }
        return field_5734;
    }
}

// 822 obf: bootstrap.xq.e
let field_5734 = AccountAppealLogin.field_2567;
// 822 obf: bootstrap.xq.g
const field_5735 = 5e3;
// 822 obf: bootstrap.xq.o
const field_5736 = 'arraybuffer';
// 822 obf: bootstrap.xq.b
const field_5737 = 'WRONG';
// 822 obf: bootstrap.xq.c
const field_5738 = 'RELOAD';
// 822 obf: bootstrap.xq.r
const field_5739 = 'OFFLINE';
// 822 obf: bootstrap.xq.a
const field_5740 = 'Not permitted for social network accounts.';
// 822 obf: bootstrap.xq.d
let field_5741: string;
// 822 obf: bootstrap.xq.q
const field_5742 = 'm=accountappeal/login.ws';
// 822 obf: bootstrap.xq.s
const field_5743 = 'secure';
// 822 obf: bootstrap.xq.h
const field_5744 = 'services';
// 822 obf: bootstrap.xq.m
const field_5745 = 'passwordchoice.ws';

// 822 obf: bootstrap.xq.n
method_4691 = (arg0) => {
    if (arg0.status === 0) {
        field_5734 = AccountAppealLogin.field_2571;
        return;
    }
    if (arg0.status !== 200) {
        field_5734 = AccountAppealLogin.field_2572;
        return;
    }
    if (arg0.response.byteLength !== 8) {
        field_5734 = AccountAppealLogin.field_2572;
        return;
    }
    const var1 = new Packet(undefined, arg0.response);
    const var2 = var1.method_832();
    const var3 = new Packet(128);
    const var4 = new Packet(128);
    const var5 = new Array<number>(4);
    var5[0] = Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32));
    var5[1] = Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32));
    var5[2] = Math.floor(var2.high);
    var5[3] = Math.floor(var2.low);
    var3.method_119(10);
    for (let var6 = 0; var6 < 4; var6++) {
        var3.method_120(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    for (let var7 = 0; var7 < 4; var7++) {
        var3.method_120(var5[var7]);
    }
    var3.method_120(0);
    var3.method_120(0);
    for (let var8 = 0; var8 < 4; var8++) {
        var3.method_120(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    var3.rsaEncrypt(PublicKeys.ACCOUNT_APPEAL_RSAE, PublicKeys.ACCOUNT_APPEAL_RSAM);
    var4.method_119(10);
    for (let var9 = 0; var9 < 3; var9++) {
        var4.method_120(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    for (let var10 = 0; var10 < 3; var10++) {
        var4.method_120(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    var4.method_118(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    for (let var11 = 0; var11 < 24; var11 += 4) {
        var4.method_120(-1);
    }
    for (let var12 = 0; var12 < 2; var12++) {
        var4.method_120(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    var4.rsaEncrypt(PublicKeys.ACCOUNT_APPEAL_RSAE, PublicKeys.ACCOUNT_APPEAL_RSAM);
    let var13 = (Packet.method_813 as ((arg0: typeof field_5732) => number) & typeof Packet.method_813)(field_5732);
    if (var13 % 8 !== 0) {
        var13 += 8 - (var13 % 8);
    }
    const var14 = new Packet(var13);
    (var14.method_825 as ((arg0: typeof field_5732) => void) & typeof var14.method_825)(field_5732);
    var14.method_851(var5, 0, var13);
    const var15 = var3.getPos();
    const var16 = var4.getPos();
    const var17 = new Packet(5 + var15 + var16 + var13);
    var17.method_119(field_5731);
    var17.method_119(var15);
    var17.pArrayBuffer(var3.getData(), 0, var15);
    var17.method_119(var16);
    var17.pArrayBuffer(var4.getData(), 0, var16);
    var17.method_118(var13);
    var17.pArrayBuffer(var14.getData(), 0, var13);
    let var18 = (
        String.fromCharCode.apply as ((arg0: undefined, arg1: Uint8Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
    )(undefined, new Uint8Array(var17.getData()));
    var18 = window.btoa(var18);
    const var19 = {
        field_2576: var18,
        field_2577: field_5745
    };
    const var20 = (
        HTTPRequest.get as ((arg0: string, arg1: typeof var19, arg2: boolean, arg3: number, arg4: string) => (arg0: unknown) => void) &
            typeof HTTPRequest.get
    )(field_5741, var19, true, field_5735, field_5736);
    var20(
        (arg0: {
            // 822 obf: bootstrap.status
            status: number;
            // 822 obf: bootstrap.response
            response: ArrayBuffer;
        }) => {
            if (arg0.status === 0) {
                field_5734 = AccountAppealLogin.field_2571;
                return;
            }
            if (arg0.status !== 200) {
                field_5734 = AccountAppealLogin.field_2572;
                return;
            }
            const var1 = arg0.response;
            const var2 = (
                String.fromCharCode.apply as ((arg0: undefined, arg1: Uint8Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
            )(undefined, new Uint8Array(var1, 0, var1.byteLength - 1));
            if (var2 === field_5739) {
                field_5734 = AccountAppealLogin.field_2571;
                return;
            }
            if (var2 === field_5738) {
                field_5734 = AccountAppealLogin.field_2570;
                return;
            }
            if (var2 === field_5737) {
                field_5734 = AccountAppealLogin.field_2574;
                return;
            }
            if (var2 === field_5740) {
                field_5734 = AccountAppealLogin.field_2573;
                return;
            }
            const var3 = new Packet(undefined, var1);
            var3.method_852(var5, 0, var1.byteLength);
            const var4 = var3.method_841();
            WebPage.method_2158(var4, true);
            field_5734 = AccountAppealLogin.field_2569;
        }
    );
};
