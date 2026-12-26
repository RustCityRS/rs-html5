import { Packet } from '../../bytepacking/Packet';
import { PublicKeys } from '../../game/runetek5/network/PublicKeys';
import { HTTPRequest } from '../../hal/http/HTTPRequest';
import { MathProvider } from '../../math/MathProvider';
import { WebPage } from '../network/packethandlers/WebPage';

// 789 obf: bootstrap.yh.m
let method_5190: (arg0: {
    // 789 obf: bootstrap.status
    status: number;
    // 789 obf: bootstrap.response
    response: ArrayBuffer;
}) => void;

// Candidate method: _bi = init

// 789 obf: bootstrap.yh.j
const field_6612 = 2;
// 789 obf: bootstrap.yh.h
let field_6613: unknown;

// 789 obf: bootstrap.yh.g
// 789 obf: bootstrap.yh
export class AccountAppealLogin {
    private constructor() {}

    // 789 obf: bootstrap.yh._vvf
    static readonly field_4159: number = 0;

    // 789 obf: bootstrap.yh._vvh
    static readonly field_4160: number = 1;

    // 789 obf: bootstrap.yh._vvi
    static readonly field_4161: number = 2;

    // 789 obf: bootstrap.yh._vvj
    static readonly field_4162: number = 3;

    // 789 obf: bootstrap.yh._vvk
    static readonly field_4163: number = 4;

    // 789 obf: bootstrap.yh._vvm
    static readonly field_4164: number = 5;

    // 789 obf: bootstrap.yh._vvo
    static readonly field_4165: number = 6;

    // 789 obf: bootstrap.yh._vvq
    static readonly field_4166: number = 7;

    // 789 obf: bootstrap.yh._bi
    static method_27(): void {
        if (location.protocol === 'https:') {
            field_6622 = WebPage.method_2210(field_6624, true) + field_6623;
        } else {
            field_6622 = WebPage.method_2210(field_6625, false) + field_6623;
        }
    }

    // 789 obf: bootstrap.yh._vvt
    static method_3874(arg0: unknown): number {
        if (arg0 !== field_6613) {
            field_6613 = arg0;
            field_6615 = AccountAppealLogin.field_4159;
        } else if (field_6615 !== AccountAppealLogin.field_4160) {
            field_6615 = AccountAppealLogin.field_4159;
        }

        if (field_6613 === undefined) {
            throw new Error('1314 ');
        }
        if (field_6615 === AccountAppealLogin.field_4159) {
            const var1 = { field_4167: 'req' };
            field_6615 = AccountAppealLogin.field_4160;
            const var2 = (
                HTTPRequest.get as ((
                    arg0: string,
                    arg1: typeof var1,
                    arg2: boolean,
                    arg3: number,
                    arg4: string
                ) => (arg0: unknown) => void) &
                    typeof HTTPRequest.get
            )(field_6622, var1, true, field_6616, field_6617);
            var2(method_5190);
        }
        return field_6615;
    }
}

// 789 obf: bootstrap.yh.e
let field_6615 = AccountAppealLogin.field_4159;
// 789 obf: bootstrap.yh.i
const field_6616 = 5e3;
// 789 obf: bootstrap.yh.n
const field_6617 = 'arraybuffer';
// 789 obf: bootstrap.yh.b
const field_6618 = 'WRONG';
// 789 obf: bootstrap.yh.c
const field_6619 = 'RELOAD';
// 789 obf: bootstrap.yh.q
const field_6620 = 'OFFLINE';
// 789 obf: bootstrap.yh.a
const field_6621 = 'Not permitted for social network accounts.';
// 789 obf: bootstrap.yh.d
let field_6622: string;
// 789 obf: bootstrap.yh.o
const field_6623 = 'm=accountappeal/login.ws';
// 789 obf: bootstrap.yh.r
const field_6624 = 'secure';
// 789 obf: bootstrap.yh.f
const field_6625 = 'services';
// 789 obf: bootstrap.yh.k
const field_6626 = 'passwordchoice.ws';

// 789 obf: bootstrap.yh.m
method_5190 = (arg0) => {
    if (arg0.status === 0) {
        field_6615 = AccountAppealLogin.field_4163;
        return;
    }
    if (arg0.status !== 200) {
        field_6615 = AccountAppealLogin.field_4164;
        return;
    }
    if (arg0.response.byteLength !== 8) {
        field_6615 = AccountAppealLogin.field_4164;
        return;
    }
    const var1 = new Packet(undefined, arg0.response);
    const var2 = var1.method_295();
    const var3 = new Packet(128);
    const var4 = new Packet(128);
    const var5 = new Array<number>(4);
    var5[0] = Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32));
    var5[1] = Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32));
    var5[2] = Math.floor(var2.high);
    var5[3] = Math.floor(var2.low);
    var3.method_187(10);
    for (let var6 = 0; var6 < 4; var6++) {
        var3.method_196(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    for (let var7 = 0; var7 < 4; var7++) {
        var3.method_196(var5[var7]);
    }
    var3.method_196(0);
    var3.method_196(0);
    for (let var8 = 0; var8 < 4; var8++) {
        var3.method_196(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    var3.rsaEncrypt(PublicKeys.ACCOUNT_APPEAL_RSAE, PublicKeys.ACCOUNT_APPEAL_RSAM);
    var4.method_187(10);
    for (let var9 = 0; var9 < 3; var9++) {
        var4.method_196(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    for (let var10 = 0; var10 < 3; var10++) {
        var4.method_196(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    var4.method_186(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    for (let var11 = 0; var11 < 24; var11 += 4) {
        var4.method_196(-1);
    }
    for (let var12 = 0; var12 < 2; var12++) {
        var4.method_196(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    var4.rsaEncrypt(PublicKeys.ACCOUNT_APPEAL_RSAE, PublicKeys.ACCOUNT_APPEAL_RSAM);
    let var13 = (Packet.method_273 as ((arg0: typeof field_6613) => number) & typeof Packet.method_273)(field_6613);
    if (var13 % 8 !== 0) {
        var13 += 8 - (var13 % 8);
    }
    const var14 = new Packet(var13);
    (var14.method_287 as ((arg0: typeof field_6613) => void) & typeof var14.method_287)(field_6613);
    var14.method_316(var5, 0, var13);
    const var15 = var3.getPos();
    const var16 = var4.getPos();
    const var17 = new Packet(5 + var15 + var16 + var13);
    var17.method_187(field_6612);
    var17.method_187(var15);
    var17.method_289(var3.getData(), 0, var15);
    var17.method_187(var16);
    var17.method_289(var4.getData(), 0, var16);
    var17.method_186(var13);
    var17.method_289(var14.getData(), 0, var13);
    let var18 = (
        String.fromCharCode.apply as ((arg0: undefined, arg1: Uint8Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
    )(undefined, new Uint8Array(var17.getData()));
    var18 = window.btoa(var18);
    const var19 = {
        field_4168: var18,
        field_4169: field_6626
    };
    const var20 = (
        HTTPRequest.get as ((arg0: string, arg1: typeof var19, arg2: boolean, arg3: number, arg4: string) => (arg0: unknown) => void) &
            typeof HTTPRequest.get
    )(field_6622, var19, true, field_6616, field_6617);
    var20(
        (arg0: {
            // 789 obf: bootstrap.status
            status: number;
            // 789 obf: bootstrap.response
            response: ArrayBuffer;
        }) => {
            if (arg0.status === 0) {
                field_6615 = AccountAppealLogin.field_4163;
                return;
            }
            if (arg0.status !== 200) {
                field_6615 = AccountAppealLogin.field_4164;
                return;
            }
            const var1 = arg0.response;
            const var2 = (
                String.fromCharCode.apply as ((arg0: undefined, arg1: Uint8Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
            )(undefined, new Uint8Array(var1, 0, var1.byteLength - 1));
            if (var2 === field_6620) {
                field_6615 = AccountAppealLogin.field_4163;
                return;
            }
            if (var2 === field_6619) {
                field_6615 = AccountAppealLogin.field_4162;
                return;
            }
            if (var2 === field_6618) {
                field_6615 = AccountAppealLogin.field_4166;
                return;
            }
            if (var2 === field_6621) {
                field_6615 = AccountAppealLogin.field_4165;
                return;
            }
            const var3 = new Packet(undefined, var1);
            var3.method_317(var5, 0, var1.byteLength);
            const var4 = var3.method_305();
            WebPage.method_3130(var4, true);
            field_6615 = AccountAppealLogin.field_4161;
        }
    );
};
