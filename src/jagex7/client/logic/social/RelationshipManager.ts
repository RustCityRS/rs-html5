// 858 bootstrap.cap (module 440)
import { StringTools } from '../../../core/stringtools/StringTools';
import { ModeGame } from '../../../constants/ModeGame';
import { ClientState } from '../../ClientState';
import { ChatHistory } from '../../chat/ChatHistory';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
export class RelationshipManager {
    declare static member7107: number;
    declare static member7108: any;
    declare static member7109: number;
    declare static member7122: number;
    declare static member7123: any;
    declare static member7124: number;
    declare static member7130: number;
    declare static member7131: number;
    declare static member7132: number;
    declare static init: typeof q;
    declare static changeMainState: typeof t;
    declare static mainLogic: typeof s;
    static member7092() {
        return m;
    }
    static member7093(x) {
        u = x;
    }
    static member7094(x) {
        if (u !== null) {
            u(x);
        }
    }
    static member7095(x) {
        v = x;
    }
    static member7096(x) {
        if (v !== null) {
            v(x);
        }
    }
    static member7097(x) {
        d = x;
    }
    static member7098(x) {
        if (d !== null) {
            d(x);
        }
    }
    static member7099(x) {
        e = x;
    }
    static member7100(x) {
        if (e !== null) {
            e(x);
        }
    }
    static member7101(x) {
        o = x;
    }
    static member7102(x) {
        if (o !== null) {
            o(x);
        }
    }
    static member7103(x) {
        return c[x];
    }
    static member7104(x) {
        c[c.length] = x;
    }
    static member7105(x) {
        c.splice(x, 1);
    }
    static member7106() {
        return c.length;
    }
    static member7114() {
        c.sort(h);
    }
    static member7115(y) {
        const z = StringTools.toBaseDisplayName(y, m);
        if (z === undefined) {
            return false;
        }
        if (client.getUserDetails() === undefined) {
            return false;
        }
        if (j(y, client.getUserDetails().getDisplayName())) {
            return true;
        }
        for (let x = 0; x < c.length; x++) {
            if (j(y, c[x].name)) {
                return true;
            }
            if (j(y, c[x].member7117)) {
                return true;
            }
        }
        return false;
    }
    static member7118(x) {
        return k[x];
    }
    static member7119(x) {
        k[k.length] = x;
    }
    static member7120(x) {
        k.splice(x, 1);
    }
    static member7121() {
        return k.length;
    }
    static member7125(y) {
        const z = StringTools.toBaseDisplayName(y, m);
        if (z === null) {
            return false;
        }
        for (let x = 0; x < k.length; x++) {
            if (j(y, k[x].name)) {
                return true;
            }
            if (j(y, k[x].member7117)) {
                return true;
            }
        }
        return false;
    }
    static member7126(x) {
        return g[x];
    }
    static member7127(x) {
        g[g.length] = x;
    }
    static member7128(x) {
        g.splice(x, 1);
    }
    static member7129() {
        return g.length;
    }
    static member7133() {
        return a;
    }
    static member7134(x) {
        a = x;
    }
    static member7135() {
        return i;
    }
    static setPrivateChatFilter(x) {
        i = x;
    }
    static member7137(x) {
        b = x;
    }
    static member7138() {
        if (b !== null) {
            b();
        }
    }
    static member7140(A, z) {
        if (A === undefined || z === undefined) {
            return false;
        }
        const y = StringTools.toBaseDisplayName(A, m);
        const x = StringTools.toBaseDisplayName(z, m);
        if (A === null || z === null) {
            return false;
        }
        if (A.charAt(0) === '#' || z.charAt(0) === '#') {
            return A === z;
        }
        if (y === null || x === null) {
            return false;
        }
        return y === x;
    }
}
var client;
var m = -1;
var u = null;
var v = null;
var d = null;
var e = null;
var o = null;
var c = [];
RelationshipManager.member7107 = 400;
RelationshipManager.member7108 = RelationshipManager.member7107;
RelationshipManager.member7109 = 200;
var h = function (y, x) {
    if (y.status !== client.worldSwitcher.member7110().getWorldID() && x.status === client.worldSwitcher.member7110().getWorldID()) {
        return 1;
    }
    if (y.status === client.worldSwitcher.member7110().getWorldID() && x.status !== client.worldSwitcher.member7110().getWorldID()) {
        return -1;
    }
    if (y.status === 0 && x.status !== 0) {
        return 1;
    }
    if (y.status !== 0 && x.status === 0) {
        return -1;
    }
    if (!y.member7112 && x.member7112) {
        return 1;
    }
    if (y.member7112 && !x.member7112) {
        return -1;
    }
    if (!y.member7113 && x.member7113) {
        return 1;
    }
    if (y.member7113 && !x.member7113) {
        return -1;
    }
    return 0;
};
var k = [];
RelationshipManager.member7122 = 400;
RelationshipManager.member7123 = RelationshipManager.member7122;
RelationshipManager.member7124 = 200;
var g = [];
RelationshipManager.member7130 = 0;
RelationshipManager.member7131 = 1;
RelationshipManager.member7132 = 2;
var a = RelationshipManager.member7130;
var i = 0;
var b = null;
const q = function (x) {
    client = x;
    switch (client.clientParameters.MODE_GAME.value) {
        case ModeGame.RUNESCAPE:
            m = StringTools.Namespacing.Namespace.RUNESCAPE;
            break;
        case ModeGame.TRANSFORMERS:
            m = StringTools.Namespacing.Namespace.TRANSFORMERS;
            break;
        default:
            m = 0;
    }
};
RelationshipManager.init = q;
var j = RelationshipManager.member7140;
const t = function (y, x) {
    if (y === ClientState.LOGINSCREEN) {
        c.length = 0;
        k.length = 0;
    }
};
RelationshipManager.changeMainState = t;
const s = function () {
    for (let x = 0; x < g.length; x++) {
        if (g[x].member3535 < Date.now() / 1000 - 5) {
            if (g[x].member7141 > 0) {
                ChatHistory.addChat(
                    ChatType.LOGINLOGOUTNOTIFICATION,
                    0,
                    '',
                    '',
                    '',
                    g[x].name.concat(LocalisedText.member6823[client.clientParameters.LANG.value.id])
                );
            }
            if (g[x].member7141 == 0) {
                ChatHistory.addChat(
                    ChatType.LOGINLOGOUTNOTIFICATION,
                    0,
                    '',
                    '',
                    '',
                    g[x].name.concat(LocalisedText.member6824[client.clientParameters.LANG.value.id])
                );
            }
            g.splice(x, 1);
        }
    }
};
RelationshipManager.mainLogic = s;
