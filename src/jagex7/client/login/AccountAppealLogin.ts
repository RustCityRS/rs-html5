import { Packet } from '../../bytepacking/Packet';
import { PublicKeys } from '../../game/runetek5/network/PublicKeys';
import { HTTPRequest } from '../../hal/http/HTTPRequest';
import { MathProvider } from '../../math/MathProvider';
import { WebPage } from '../network/packethandlers/WebPage';

// 783 obf: bootstrap.ub.m
let method_4459: (arg0: {
    // 783 obf: bootstrap.status
    status: number;
    // 783 obf: bootstrap.response
    response: ArrayBuffer;
}) => void;

// Candidate method: _bg = init

// 783 obf: bootstrap.ub.j
const field_5378 = 2;
// 783 obf: bootstrap.ub.i
let field_5379: unknown;

// 783 obf: bootstrap.ub.h
// 783 obf: bootstrap.ub
export class AccountAppealLogin {
    private constructor() {}

    // 783 obf: bootstrap.ub._vhr
    static readonly field_2276: number = 0;

    // 783 obf: bootstrap.ub._vhs
    static readonly field_2277: number = 1;

    // 783 obf: bootstrap.ub._vhu
    static readonly field_2278: number = 2;

    // 783 obf: bootstrap.ub._vhv
    static readonly field_2279: number = 3;

    // 783 obf: bootstrap.ub._vhw
    static readonly field_2280: number = 4;

    // 783 obf: bootstrap.ub._vhx
    static readonly field_2281: number = 5;

    // 783 obf: bootstrap.ub._vhy
    static readonly field_2282: number = 6;

    // 783 obf: bootstrap.ub._via
    static readonly field_2283: number = 7;

    // 783 obf: bootstrap.ub._bg
    static method_1(): void {
        if (location.protocol === 'https:') {
            field_5388 = WebPage.method_1760(field_5390, true) + field_5389;
        } else {
            field_5388 = WebPage.method_1760(field_5391, false) + field_5389;
        }
    }

    // 783 obf: bootstrap.ub._vig
    static method_1951(arg0: unknown): number {
        if (arg0 !== field_5379) {
            field_5379 = arg0;
            field_5381 = AccountAppealLogin.field_2276;
        } else if (field_5381 !== AccountAppealLogin.field_2277) {
            field_5381 = AccountAppealLogin.field_2276;
        }

        if (field_5379 === undefined) {
            throw new Error('1773 ');
        }
        if (field_5381 === AccountAppealLogin.field_2276) {
            const var1 = { field_2284: 'req' };
            field_5381 = AccountAppealLogin.field_2277;
            const var2 = (
                HTTPRequest.get as ((
                    arg0: string,
                    arg1: typeof var1,
                    arg2: boolean,
                    arg3: number,
                    arg4: string
                ) => (arg0: unknown) => void) &
                    typeof HTTPRequest.get
            )(field_5388, var1, true, field_5382, field_5383);
            var2(method_4459);
        }
        return field_5381;
    }
}

// 783 obf: bootstrap.ub.e
let field_5381 = AccountAppealLogin.field_2276;
// 783 obf: bootstrap.ub.f
const field_5382 = 5e3;
// 783 obf: bootstrap.ub.n
const field_5383 = 'arraybuffer';
// 783 obf: bootstrap.ub.b
const field_5384 = 'WRONG';
// 783 obf: bootstrap.ub.c
const field_5385 = 'RELOAD';
// 783 obf: bootstrap.ub.o
const field_5386 = 'OFFLINE';
// 783 obf: bootstrap.ub.a
const field_5387 = 'Not permitted for social network accounts.';
// 783 obf: bootstrap.ub.d
let field_5388: string;
// 783 obf: bootstrap.ub.q
const field_5389 = 'm=accountappeal/login.ws';
// 783 obf: bootstrap.ub.r
const field_5390 = 'secure';
// 783 obf: bootstrap.ub.g
const field_5391 = 'services';
// 783 obf: bootstrap.ub.k
const field_5392 = 'passwordchoice.ws';

// 783 obf: bootstrap.ub.m
method_4459 = (arg0) => {
    if (arg0.status === 0) {
        field_5381 = AccountAppealLogin.field_2280;
        return;
    }
    if (arg0.status !== 200) {
        field_5381 = AccountAppealLogin.field_2281;
        return;
    }
    if (arg0.response.byteLength !== 8) {
        field_5381 = AccountAppealLogin.field_2281;
        return;
    }
    const var1 = new Packet(undefined, arg0.response);
    const var2 = var1.method_472();
    const var3 = new Packet(128);
    const var4 = new Packet(128);
    const var5 = new Array<number>(4);
    var5[0] = Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32));
    var5[1] = Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32));
    var5[2] = Math.floor(var2.high);
    var5[3] = Math.floor(var2.low);
    var3.method_454(10);
    for (let var6 = 0; var6 < 4; var6++) {
        var3.method_458(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    for (let var7 = 0; var7 < 4; var7++) {
        var3.method_458(var5[var7]);
    }
    var3.method_458(0);
    var3.method_458(0);
    for (let var8 = 0; var8 < 4; var8++) {
        var3.method_458(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    var3.rsaEncrypt(PublicKeys.ACCOUNT_APPEAL_RSAE, PublicKeys.ACCOUNT_APPEAL_RSAM);
    var4.method_454(10);
    for (let var9 = 0; var9 < 3; var9++) {
        var4.method_458(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    for (let var10 = 0; var10 < 3; var10++) {
        var4.method_458(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    var4.method_456(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    for (let var11 = 0; var11 < 24; var11 += 4) {
        var4.method_458(-1);
    }
    for (let var12 = 0; var12 < 2; var12++) {
        var4.method_458(Math.floor((MathProvider.Math as { random: () => number }).random() * Math.pow(2, 32)));
    }
    var4.rsaEncrypt(PublicKeys.ACCOUNT_APPEAL_RSAE, PublicKeys.ACCOUNT_APPEAL_RSAM);
    let var13 = (Packet.method_449 as ((arg0: typeof field_5379) => number) & typeof Packet.method_449)(field_5379);
    if (var13 % 8 !== 0) {
        var13 += 8 - (var13 % 8);
    }
    const var14 = new Packet(var13);
    (var14.method_465 as ((arg0: typeof field_5379) => void) & typeof var14.method_465)(field_5379);
    var14.method_493(var5, 0, var13);
    const var15 = var3.getPos();
    const var16 = var4.getPos();
    const var17 = new Packet(5 + var15 + var16 + var13);
    var17.method_454(field_5378);
    var17.method_454(var15);
    var17.method_467(var3.getData(), 0, var15);
    var17.method_454(var16);
    var17.method_467(var4.getData(), 0, var16);
    var17.method_456(var13);
    var17.method_467(var14.getData(), 0, var13);
    let var18 = (
        String.fromCharCode.apply as ((arg0: undefined, arg1: Uint8Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
    )(undefined, new Uint8Array(var17.getData()));
    var18 = window.btoa(var18);
    const var19 = {
        field_2285: var18,
        field_2286: field_5392
    };
    const var20 = (
        HTTPRequest.get as ((arg0: string, arg1: typeof var19, arg2: boolean, arg3: number, arg4: string) => (arg0: unknown) => void) &
            typeof HTTPRequest.get
    )(field_5388, var19, true, field_5382, field_5383);
    var20(
        (arg0: {
            // 783 obf: bootstrap.status
            status: number;
            // 783 obf: bootstrap.response
            response: ArrayBuffer;
        }) => {
            if (arg0.status === 0) {
                field_5381 = AccountAppealLogin.field_2280;
                return;
            }
            if (arg0.status !== 200) {
                field_5381 = AccountAppealLogin.field_2281;
                return;
            }
            const var1 = arg0.response;
            const var2 = (
                String.fromCharCode.apply as ((arg0: undefined, arg1: Uint8Array<ArrayBuffer>) => string) & typeof String.fromCharCode.apply
            )(undefined, new Uint8Array(var1, 0, var1.byteLength - 1));
            if (var2 === field_5386) {
                field_5381 = AccountAppealLogin.field_2280;
                return;
            }
            if (var2 === field_5385) {
                field_5381 = AccountAppealLogin.field_2279;
                return;
            }
            if (var2 === field_5384) {
                field_5381 = AccountAppealLogin.field_2283;
                return;
            }
            if (var2 === field_5387) {
                field_5381 = AccountAppealLogin.field_2282;
                return;
            }
            const var3 = new Packet(undefined, var1);
            var3.method_494(var5, 0, var1.byteLength);
            const var4 = var3.method_190();
            WebPage.method_1950(var4, true);
            field_5381 = AccountAppealLogin.field_2278;
        }
    );
};
