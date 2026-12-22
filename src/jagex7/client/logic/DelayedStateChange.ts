// 858 bootstrap.bwe (module 754)
import { LinkedList } from '../../datastructure/LinkedList';
import { ClientState } from '../ClientState';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { VarDomainType } from '../../game/runetek5/config/vartype/constants/VarDomainType';
import { ComponentType } from '../../game/runetek5/config/iftype/ComponentType';
export class DelayedStateChange {
    declare static incrementVerifyID: typeof incrementVerifyID;
    declare static init: typeof ae;
    declare static changeMainState: typeof y;
    declare static mainLogic: typeof mainLogic;
    declare static member9505: typeof U;
    declare static member10087: typeof T;
    declare static member9506: typeof S;
    declare static member7529: typeof R;
    declare static member7513: typeof Q;
    declare static member7512: typeof P;
    declare static member7525: typeof M;
    static getVerifyID() {
        return verifyID;
    }
    static member9416(ak, aj, ai) {
        const al = k(W, 0);
        if (ak) {
            al.member10267();
            al.value = aj;
            al.member10262 = ai;
        } else {
            al.member10266();
        }
    }
    static member7526(al, ak, an, aj, ai) {
        const am = k(af, ak);
        if (al) {
            am.member10267();
            am.value = aj;
            am.member10262 = an;
            am.member10263 = ai;
        } else {
            am.member10266();
        }
    }
    static setComponentScrollPos(ak, aj, ai) {
        const al = k(i, aj);
        if (ak) {
            al.member10267();
            al.value = ai;
        } else {
            al.member10266();
        }
    }
    static member7531(ak, aj, ai) {
        const al = k(o, aj);
        if (ak) {
            al.member10267();
            al.value = ai;
        } else {
            al.member10266();
        }
    }
    static member7515(am, al, aj, ak, ai) {
        const an = k(O, al);
        if (am) {
            an.member10267();
            an.value = aj;
            an.member10262 = ak;
            an.member10263 = ai;
        } else {
            an.member10266();
        }
    }
    static member7516(am, al, ai, ak, aj) {
        const an = k(ag, al);
        if (am) {
            an.member10267();
            an.value = ai;
            an.member10262 = ak;
            an.member10263 = aj;
        } else {
            an.member10266();
        }
    }
    static setComponentPosition(ak, aj, ai, am) {
        const al = k(m, aj);
        if (ak) {
            al.member10267();
            al.value = ai;
            al.member10262 = am;
        } else {
            al.member10266();
        }
    }
    static member7514(al, ak, aj, ai) {
        const am = k(r, ak);
        if (al) {
            am.member10267();
            am.value = aj;
            am.member10262 = ai;
        } else {
            am.member10266();
        }
    }
    static member7530(ak, aj, ai) {
        const al = k(z, aj);
        if (ak) {
            al.member10267();
            al.value = ai;
        } else {
            al.member10266();
        }
    }
    static member7508(ak, aj, ai) {
        const al = k(g, aj);
        if (ak) {
            al.member10267();
            al.value = ai;
        } else {
            al.member10266();
        }
    }
    static member7506(am, al, aj, ak, ai) {
        const an = k(n, (aj * Math.pow(2, 32)) | al);
        if (am) {
            an.member10267();
            an.value = ak;
            an.member10262 = ai;
        } else {
            an.member10266();
        }
    }
    static member7505(am, al, aj, ak, ai) {
        const an = k(a, (aj * Math.pow(2, 32)) | al);
        if (am) {
            an.member10267();
            an.value = ak;
            an.member10262 = ai;
        } else {
            an.member10266();
        }
    }
    static member7527(ak, aj, ai) {
        const al = k(X, aj);
        if (ak) {
            al.member10267();
            al.value = ai;
        } else {
            al.member10266();
        }
    }
    static member7528(ak, aj, ai) {
        const al = k(j, aj);
        if (ak) {
            al.member10267();
            al.value = ai;
        } else {
            al.member10266();
        }
    }
}
const ad = 1;
const q = 2;
const Z = 3;
var af = 4;
var o = 5;
const e = 6;
const d = 7;
var O = 8;
var r = 9;
var ag = 10;
var m = 11;
var i = 12;
const c = 13;
var W = 14;
var z = 15;
var a = 17;
var n = 18;
var g = 19;
var j = 20;
var X = 21;
const Y = 1000 / 2;
let client;
var verifyID = 0;
const incrementVerifyID = function () {
    verifyID++;
    verifyIDChanged = true;
};
DelayedStateChange.incrementVerifyID = incrementVerifyID;
let verifyIDChanged = false;
const V = new LinkedList();
const v = new LinkedList();
const E = new Array(25);
const ae = function (ai) {
    client = ai;
    y(undefined, undefined);
};
DelayedStateChange.init = ae;
var y = function (ak, aj) {
    if (aj !== ClientState.member7085 && ak !== ClientState.member7085) {
        V.reset();
        v.reset();
        for (let ai = 0; ai < E.length; ai++) {
            E[ai] = {};
        }
        verifyID = 0;
        verifyIDChanged = false;
    }
};
DelayedStateChange.changeMainState = y;
const mainLogic = function () {
    for (var al = V.getFirst(); al !== null; al = V.getNext()) {
        N(al);
    }
    const aj = Date.now();
    for (var al = v.getFirst(); al !== null; al = v.getNext()) {
        if (al.setTime <= aj) {
            N(al);
        }
    }
    if (verifyIDChanged) {
        const connection = client.connectionManager.getConnection();
        if (connection !== undefined) {
            const message = connection.createGameMessage(ClientProt.TRANSMITVAR_VERIFYID);
            message.packet.p4(verifyID);
            connection.sendClientMessage(message);
            verifyIDChanged = false;
        }
    }
};
DelayedStateChange.mainLogic = mainLogic;
var N = function (ar) {
    let ao = true;
    if (ar.member2945) {
        if (ar.type === ad) {
            var ax = client.configProvider.getVarType(VarDomainType.CLIENT, ar.member2145);
            client.gameStateManager.member9649().setVarValue(ax, ar.value);
            client.transmissionManager.member9023(ar.member2145);
        } else if (ar.type === q) {
            var ax = client.configProvider.getVarType(VarDomainType.CLIENT, ar.member2145);
            client.gameStateManager.member9649().setVarValue(ax, ar.value);
            client.transmissionManager.member9025(ar.member2145);
        } else if (ar.type === Z) {
            var aq = client.interfaceManager.member7628().getStaticComponent(ar.member2145);
            if (aq === null) {
                ao = false;
            } else {
                aq.setText(ar.value);
            }
        } else if (ar.type === e) {
            var aq = client.interfaceManager.member7628().getStaticComponent(ar.member2145);
            if (aq === null) {
                ao = false;
            } else {
                aq.member4532(ar.value);
            }
        } else if (ar.type === d) {
            var aq = client.interfaceManager.member7628().getStaticComponent(ar.member2145);
            if (aq === null) {
                ao = false;
            } else {
                aq.setHidden(ar.value);
            }
        } else if (ar.type === c) {
            var aq = client.interfaceManager.member7628().getStaticComponent(ar.member2145);
            if (aq === null) {
                ao = false;
            } else {
                aq.setGraphicId(ar.value);
            }
        } else if (ar.type === W) {
            client.minimapOverlay.member9415(ar.value, ar.member10262, true);
        } else if (ar.type === af) {
            var aq = client.interfaceManager.member7628().getStaticComponent(ar.member2145);
            if (aq === null) {
                ao = false;
            } else {
                aq.member7383(ar.value);
                if (ar.member10262 !== undefined) {
                    aq.member7380(ar.member10262);
                }
                if (ar.member10263 !== undefined) {
                    aq.member7385(ar.member10263);
                }
                aq.member7412(undefined);
            }
        } else if (ar.type === o) {
            var aq = client.interfaceManager.member7628().getStaticComponent(ar.member2145);
            if (aq === null) {
                ao = false;
            } else {
                aq.member7413(ar.value);
            }
        } else if (ar.type === O) {
            var aq = client.interfaceManager.member7628().getStaticComponent(ar.member2145);
            if (aq === null) {
                ao = false;
            } else {
                var am = aq.member7388();
                am[0] = ar.value;
                am[1] = ar.member10262;
                aq.member7390(ar.member10263);
                if (aq.getObjId() !== -1) {
                    if (aq.member7393() > 0) {
                        aq.member7390((aq.member7389() * 32) / aq.member7393());
                    } else if (aq.getDataWidth() > 0) {
                        aq.member7390((aq.member7389() * 32) / aq.getDataWidth());
                    }
                }
            }
        } else if (ar.type === ag) {
            var aq = client.interfaceManager.member7628().getStaticComponent(ar.member2145);
            if (aq === null) {
                ao = false;
            } else {
                const ak = aq.member7415();
                ak[0] = ar.value;
                ak[1] = ar.member10262;
                var am = aq.member7388();
                am[2] = ar.member10263;
            }
        } else if (ar.type === m) {
            var aq = client.interfaceManager.member7628().getStaticComponent(ar.member2145);
            if (aq === null) {
                ao = false;
            } else {
                aq.setModeX(0);
                aq.setCurrentX(ar.value);
                aq.setDataX(ar.value);
                aq.setModeY(0);
                aq.setCurrentY(ar.member10262);
                aq.setDataY(ar.member10262);
            }
        } else if (ar.type === r) {
            var aq = client.interfaceManager.member7628().getStaticComponent(ar.member2145);
            if (aq === null) {
                ao = false;
            } else {
                aq.member6926(ar.value);
                aq.member6928(ar.member10262);
            }
        } else if (ar.type === i) {
            var aq = client.interfaceManager.member7628().getStaticComponent(ar.member2145);
            if (aq === null) {
                ao = false;
            } else if (aq.member2776() === ComponentType.LAYER) {
                let ap = ar.value;
                if (ap > aq.getScrollHeight() - aq.getCurrentHeight()) {
                    ap = aq.getScrollHeight() - aq.getCurrentHeight();
                }
                if (ap < 0) {
                    ap = 0;
                }
                if (aq.getScrollY() !== ap) {
                    aq.member7453(ap);
                }
            }
        } else if (ar.type === z) {
            var aq = client.interfaceManager.member7628().getStaticComponent(ar.member2145);
            if (aq === null) {
                ao = false;
            } else if (aq.member2776() === ComponentType.TEXT) {
                const au = ar.value;
                aq.member7470(au);
            }
        } else if (ar.type === n) {
            var aq = client.interfaceManager.member7628().getStaticComponent(ar.member2145);
            if (aq === null) {
                ao = false;
            } else if (aq.member2776() === ComponentType.MODEL) {
                const ai = ar.value;
                const at = ar.member10262;
                aq.member7401(ai, at);
            }
        } else if (ar.type === a) {
            var aq = client.interfaceManager.member7628().getStaticComponent(ar.member2145);
            if (aq === null) {
                ao = false;
            } else if (aq.member2776() === ComponentType.MODEL) {
                aq.member7400(ar.value, ar.member10262);
            }
        } else if (ar.type === g) {
            var aq = client.interfaceManager.member7628().getStaticComponent(ar.member2145);
            if (aq === null) {
                ao = false;
            } else if (aq.member2776() === ComponentType.TEXT) {
                const aj = ar.value;
                aq.member7472(aj);
            }
        } else if (ar.type === X) {
            var aq = client.interfaceManager.member7628().getStaticComponent(ar.member2145);
            if (aq === null) {
                ao = false;
            } else if (aq.member2776() === ComponentType.TEXT) {
                const al = ar.value;
                aq.member7483(al);
            }
        } else if (ar.type === j) {
            var aq = client.interfaceManager.member7628().getStaticComponent(ar.member2145);
            if (aq === null) {
                ao = false;
            } else {
                const av = ar.value;
                aq.member6925(av);
            }
        }
    }
    if (ao) {
        if (ar.member10264) {
            v.unlink(ar);
            ar.member10264 = false;
        }
        if (ar.member10265) {
            V.unlink(ar);
            ar.member10265 = false;
        }
        E[ar.type][ar.member2145] = undefined;
    }
};
let C = false;
var k = function (ai, aj) {
    C = false;
    let delayedStateChangeInstance = E[ai][aj];
    if (delayedStateChangeInstance === undefined) {
        delayedStateChangeInstance = new DelayedStateChangeInstance(ai, aj);
        E[ai][aj] = delayedStateChangeInstance;
        C = true;
    }
    return delayedStateChangeInstance;
};
class DelayedStateChangeInstance {
    declare type: any;
    declare member2145: any;
    declare member10264: boolean;
    declare member10265: boolean;
    declare setTime: any;
    declare member2945: boolean;
    constructor(ai, aj) {
        this.type = ai;
        this.member2145 = aj;
        this.member10264 = false;
        this.member10265 = false;
        this.setTime = undefined;
        this.member2945 = false;
    }
    member10266() {
        this.setTime = Date.now() + Y;
        if (this.member10264) {
            v.unlink(this);
            this.member10264 = false;
        }
        if (this.member10265) {
            V.unlink(this);
            this.member10265 = false;
        }
        v.addLast(this);
        this.member10264 = true;
    }
    member10267() {
        this.member2945 = true;
        if (this.setTime === undefined) {
            if (this.member10264) {
                v.unlink(this);
                this.member10264 = false;
            }
            if (this.member10265) {
                V.unlink(this);
                this.member10265 = false;
            }
            V.addLast(this);
            this.member10265 = true;
        }
    }
}
const U = function (ak, ai, aj) {
    const al = k(ad, ai.getID());
    if (ak) {
        al.member10267();
        al.value = aj;
    } else {
        al.member10266();
    }
};
DelayedStateChange.member9505 = U;
const T = function (ak, aj, ai) {
    const al = k(ad, aj.getBaseVar().getID());
    if (ak) {
        al.member10267();
        if (C) {
            al.value = client.gameStateManager.member9649().getVarValue(aj.getBaseVar());
        }
        al.value = aj.member2925(al.value, ai);
    } else {
        al.member10266();
    }
};
DelayedStateChange.member10087 = T;
const S = function (ak, ai, aj) {
    const al = k(q, ai.getID());
    if (ak) {
        al.member10267();
        al.value = aj;
    } else {
        al.member10266();
    }
};
DelayedStateChange.member9506 = S;
const R = function (ak, aj, ai) {
    const al = k(Z, aj);
    if (ak) {
        al.member10267();
        al.value = ai;
    } else {
        al.member10266();
    }
};
DelayedStateChange.member7529 = R;
const Q = function (ak, aj, ai) {
    const al = k(e, aj);
    if (ak) {
        al.member10267();
        al.value = ai;
    } else {
        al.member10266();
    }
};
DelayedStateChange.member7513 = Q;
const P = function (ak, aj, ai) {
    const al = k(d, aj);
    if (ak) {
        al.member10267();
        al.value = ai;
    } else {
        al.member10266();
    }
};
DelayedStateChange.member7512 = P;
const M = function (ak, aj, ai) {
    const al = k(c, aj);
    if (ak) {
        al.member10267();
        al.value = ai;
    } else {
        al.member10266();
    }
};
DelayedStateChange.member7525 = M;
const K = DelayedStateChange.member7526;
const J = DelayedStateChange.setComponentScrollPos;
const I = DelayedStateChange.member7531;
const H = DelayedStateChange.member7515;
const G = DelayedStateChange.member7516;
const F = DelayedStateChange.setComponentPosition;
const D = DelayedStateChange.member7514;
const B = DelayedStateChange.member7530;
const A = DelayedStateChange.member7508;
const x = DelayedStateChange.member7506;
const u = DelayedStateChange.member7505;
const t = DelayedStateChange.member7527;
const s = DelayedStateChange.member7528;
