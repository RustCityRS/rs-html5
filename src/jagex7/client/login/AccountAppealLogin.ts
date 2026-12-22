// 858 bootstrap.vo (module 673)
import { WebPage } from '../network/packethandlers/WebPage';
import { HTTPRequest } from '../../hal/http/HTTPRequest';
import { Packet } from '../../bytepacking/Packet';
import { MathProvider } from '../../math/MathProvider';
import { PublicKeys } from '../../game/runetek5/network/PublicKeys';
export class AccountAppealLogin {
    declare static STAGE_WAITING: number;
    declare static member9768: number;
    declare static member9769: number;
    declare static member9770: number;
    declare static member9771: number;
    declare static member9772: number;
    declare static member9773: number;
    declare static member9774: number;
    static init() {
        if (location.protocol === 'https:') {
            d = WebPage.getHTTPURL(s, true) + g;
        } else {
            d = WebPage.getHTTPURL(h, false) + g;
        }
    }
    static member9615(t) {
        if (t !== j) {
            j = t;
            e = AccountAppealLogin.STAGE_WAITING;
        } else if (e !== AccountAppealLogin.member9768) {
            e = AccountAppealLogin.STAGE_WAITING;
        }
        if (j === undefined) {
            throw new Error('1780 ');
        }
        if (e === AccountAppealLogin.STAGE_WAITING) {
            const v = {
                member9775: 'req'
            };
            e = AccountAppealLogin.member9768;
            const u = HTTPRequest.get(d, v, true, n, q);
            u(o);
        }
        return e;
    }
}
const k = 2;
var j;
AccountAppealLogin.STAGE_WAITING = 0;
AccountAppealLogin.member9768 = 1;
AccountAppealLogin.member9769 = 2;
AccountAppealLogin.member9770 = 3;
AccountAppealLogin.member9771 = 4;
AccountAppealLogin.member9772 = 5;
AccountAppealLogin.member9773 = 6;
AccountAppealLogin.member9774 = 7;
var e = AccountAppealLogin.STAGE_WAITING;
var n = 5000;
var q = 'arraybuffer';
const b = 'WRONG';
const c = 'RELOAD';
const r = 'OFFLINE';
const a = 'Not permitted for social network accounts.';
var d;
var g = 'm=accountappeal/login.ws';
var s = 'secure';
var h = 'services';
const m = 'passwordchoice.ws';
var o = function (z) {
    if (z.status === 0) {
        e = AccountAppealLogin.member9771;
        return;
    }
    if (z.status !== 200) {
        e = AccountAppealLogin.member9772;
        return;
    }
    if (z.response.byteLength !== 8) {
        e = AccountAppealLogin.member9772;
        return;
    }
    const packet = new Packet(undefined, z.response);
    const E = packet.g8();
    const B = new Packet(128);
    const x = new Packet(128);
    const I = new Array(4);
    I[0] = Math.floor(MathProvider.Math.random() * Math.pow(2, 32));
    I[1] = Math.floor(MathProvider.Math.random() * Math.pow(2, 32));
    I[2] = Math.floor(E.high);
    I[3] = Math.floor(E.low);
    B.p1(10);
    for (var C = 0; C < 4; C++) {
        B.p4(Math.floor(MathProvider.Math.random() * Math.pow(2, 32)));
    }
    for (var C = 0; C < 4; C++) {
        B.p4(I[C]);
    }
    B.p4(0);
    B.p4(0);
    for (var C = 0; C < 4; C++) {
        B.p4(Math.floor(MathProvider.Math.random() * Math.pow(2, 32)));
    }
    B.rsaEncrypt(PublicKeys.member7934, PublicKeys.member7935);
    x.p1(10);
    for (var C = 0; C < 3; C++) {
        x.p4(Math.floor(MathProvider.Math.random() * Math.pow(2, 32)));
    }
    for (var C = 0; C < 3; C++) {
        x.p4(Math.floor(MathProvider.Math.random() * Math.pow(2, 32)));
    }
    x.p2(Math.floor(MathProvider.Math.random() * Math.pow(2, 32)));
    for (var C = 0; C < 24; C += 4) {
        x.p4(-1);
    }
    for (var C = 0; C < 2; C++) {
        x.p4(Math.floor(MathProvider.Math.random() * Math.pow(2, 32)));
    }
    x.rsaEncrypt(PublicKeys.member7934, PublicKeys.member7935);
    let G = Packet.sizejstr(j);
    if (G % 8 !== 0) {
        G += 8 - (G % 8);
    }
    const u = new Packet(G);
    u.pjstr(j);
    u.tinyKeyEncrypt(I, 0, G);
    const pos = B.getPos();
    const A = x.getPos();
    const t = new Packet(5 + pos + A + G);
    t.p1(k);
    t.p1(pos);
    t.pArrayBuffer(B.getData(), 0, pos);
    t.p1(A);
    t.pArrayBuffer(x.getData(), 0, A);
    t.p2(G);
    t.pArrayBuffer(u.getData(), 0, G);
    let H = String.fromCharCode.apply(undefined, new Uint8Array(t.getData()));
    H = window.btoa(H);
    const v = {
        member9776: H,
        member9777: m
    };
    const F = HTTPRequest.get(d, v, true, n, q);
    F(function (L) {
        if (L.status === 0) {
            e = AccountAppealLogin.member9771;
            return;
        }
        if (L.status !== 200) {
            e = AccountAppealLogin.member9772;
            return;
        }
        const J = L.response;
        const M = String.fromCharCode.apply(undefined, new Uint8Array(J, 0, J.byteLength - 1));
        if (M === r) {
            e = AccountAppealLogin.member9771;
            return;
        }
        if (M === c) {
            e = AccountAppealLogin.member9770;
            return;
        }
        if (M === b) {
            e = AccountAppealLogin.member9774;
            return;
        }
        if (M === a) {
            e = AccountAppealLogin.member9773;
            return;
        }
        const K = new Packet(undefined, J);
        K.tinyKeyDecrypt(I, 0, J.byteLength);
        const N = K.gjstr();
        WebPage.member9512(N, true);
        e = AccountAppealLogin.member9769;
    });
};
