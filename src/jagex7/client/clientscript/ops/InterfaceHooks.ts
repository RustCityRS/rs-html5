// 858 bootstrap.cbe (module 645)
import { InterfaceCore } from './InterfaceCore';
import { ClientScriptHelpers } from '../ClientScriptHelpers';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
export const InterfaceHooks = {} as { init: typeof Z };
let L;
let r;
let O;
let H;
let G;
const Z = function (af, ae, ad) {
    L = af;
    r = ae;
    O = ad;
    H = InterfaceCore.member7320;
    G = InterfaceCore.member7325;
};
InterfaceHooks.init = Z;
const b = function (ak, ai, aj, state, ad, af) {
    let ah = state.objectStack[--state.objectStackPointer];
    const ag = n(ah, state);
    if (ag !== null) {
        ah = ah.substring(0, ah.length - 1);
    }
    aj.call(ai, ab(ah, state), ag);
    ai.member6401(ad, af);
};
var n = function (ag, state) {
    let af = null;
    if (ag.length > 0 && ag.charAt(ag.length - 1) === 'Y') {
        let ad = state.intStack[--state.intStackPointer];
        if (ad > 0) {
            af = new Int32Array(ad);
            while (ad-- > 0) {
                af[ad] = state.intStack[--state.intStackPointer];
            }
        }
    }
    return af;
};
var ab = function (ae, state) {
    const af = {} as { hookArguments: any[]; scriptID: any };
    af.hookArguments = new Array(ae.length);
    for (let ag = af.hookArguments.length - 1; ag >= 0; ag--) {
        if (ae.charAt(ag) === 's') {
            af.hookArguments[ag] = {
                isObject: true,
                isInteger: false,
                isLong: false,
                value: state.objectStack[--state.objectStackPointer]
            };
        } else if (ae.charAt(ag) === 'l') {
            af.hookArguments[ag] = {
                isObject: false,
                isInteger: false,
                isLong: true,
                value: state.longStack[--state.longStackPointer]
            };
        } else {
            af.hookArguments[ag] = {
                isObject: false,
                isInteger: true,
                isLong: false,
                value: state.intStack[--state.intStackPointer]
            };
        }
    }
    af.scriptID = state.intStack[--state.intStackPointer];
    if (af.scriptID !== -1) {
        ClientScriptHelpers.member7313(af.scriptID, false);
        return af;
    } else {
        return null;
    }
};
const u = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnResize, ad, false, false);
};
ClientScriptOpCode._if_setonresize.execute = function (state) {
    return G(state, u);
};
ClientScriptOpCode._cc_setonresize.execute = function (state) {
    return H(state, u);
};
const I = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnDrag, ad, true, false);
};
ClientScriptOpCode._if_setondrag.execute = function (state) {
    return G(state, I);
};
ClientScriptOpCode._cc_setondrag.execute = function (state) {
    return H(state, I);
};
const d = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnDragComplete, ad, true, false);
};
ClientScriptOpCode._if_setondragcomplete.execute = function (state) {
    return G(state, d);
};
ClientScriptOpCode._cc_setondragcomplete.execute = function (state) {
    return H(state, d);
};
const t = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnClickRepeat, ad, true, false);
};
ClientScriptOpCode._if_setonclickrepeat.execute = function (state) {
    return G(state, t);
};
ClientScriptOpCode._cc_setonclickrepeat.execute = function (state) {
    return H(state, t);
};
const ac = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnMouseOver, ad, true, false);
};
ClientScriptOpCode._if_setonmouseover.execute = function (state) {
    return G(state, ac);
};
ClientScriptOpCode._cc_setonmouseover.execute = function (state) {
    return H(state, ac);
};
const M = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnMouseLeave, ad, true, false);
};
ClientScriptOpCode._if_setonmouseleave.execute = function (state) {
    return G(state, M);
};
ClientScriptOpCode._cc_setonmouseleave.execute = function (state) {
    return H(state, M);
};
const S = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnMouseRepeat, ad, true, false);
};
ClientScriptOpCode._if_setonmouserepeat.execute = function (state) {
    return G(state, S);
};
ClientScriptOpCode._cc_setonmouserepeat.execute = function (state) {
    return H(state, S);
};
const K = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnClick, ad, true, false);
};
ClientScriptOpCode._if_setonclick.execute = function (state) {
    return G(state, K);
};
ClientScriptOpCode._cc_setonclick.execute = function (state) {
    return H(state, K);
};
const s = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnRelease, ad, true, false);
};
ClientScriptOpCode._if_setonrelease.execute = function (state) {
    return G(state, s);
};
ClientScriptOpCode._cc_setonrelease.execute = function (state) {
    return H(state, s);
};
const h = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnHold, ad, true, false);
};
ClientScriptOpCode._if_setonhold.execute = function (state) {
    return G(state, h);
};
ClientScriptOpCode._cc_setonhold.execute = function (state) {
    return H(state, h);
};
const V = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnScrollWheel, ad, true, false);
};
ClientScriptOpCode._if_setonscrollwheel.execute = function (state) {
    return G(state, V);
};
ClientScriptOpCode._cc_setonscrollwheel.execute = function (state) {
    return H(state, V);
};
const A = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnKey, ad, true, false);
};
ClientScriptOpCode._if_setonkey.execute = function (state) {
    return G(state, A);
};
ClientScriptOpCode._cc_setonkey.execute = function (state) {
    return H(state, A);
};
const C = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnGamepadButton, ad, true, false);
};
ClientScriptOpCode._if_setongamepadbutton.execute = function (state) {
    return G(state, C);
};
ClientScriptOpCode._cc_setongamepadbutton.execute = function (state) {
    return H(state, C);
};
const k = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnGamepadButtonHeld, ad, true, false);
};
ClientScriptOpCode._if_setongamepadbuttonheld.execute = function (state) {
    return G(state, k);
};
ClientScriptOpCode._cc_setongamepadbuttonheld.execute = function (state) {
    return H(state, k);
};
const o = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnGamepadAxis, ad, true, false);
};
ClientScriptOpCode._if_setongamepadaxis.execute = function (state) {
    return G(state, o);
};
ClientScriptOpCode._cc_setongamepadaxis.execute = function (state) {
    return H(state, o);
};
const W = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnGamepadTrigger, ad, true, false);
};
ClientScriptOpCode._if_setongamepadtrigger.execute = function (state) {
    return G(state, W);
};
ClientScriptOpCode._cc_setongamepadtrigger.execute = function (state) {
    return H(state, W);
};
const F = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnTimer, ad, false, false);
};
ClientScriptOpCode._if_setontimer.execute = function (state) {
    return G(state, F);
};
ClientScriptOpCode._cc_setontimer.execute = function (state) {
    return H(state, F);
};
const J = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnCamFinished, ad, false, false);
};
ClientScriptOpCode._if_setoncamfinished.execute = function (state) {
    return G(state, J);
};
ClientScriptOpCode._cc_setoncamfinished.execute = function (state) {
    return H(state, J);
};
const x = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnSubChange, ad, false, false);
};
ClientScriptOpCode._if_setonsubchange.execute = function (state) {
    return G(state, x);
};
ClientScriptOpCode._cc_setonsubchange.execute = function (state) {
    return H(state, x);
};
const a = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnOp, ad, false, false);
};
ClientScriptOpCode._if_setonop.execute = function (state) {
    return G(state, a);
};
ClientScriptOpCode._cc_setonop.execute = function (state) {
    return H(state, a);
};
const g = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnVarTransmit, ad, false, true);
};
ClientScriptOpCode._if_setonvartransmit.execute = function (state) {
    return G(state, g);
};
ClientScriptOpCode._cc_setonvartransmit.execute = function (state) {
    return H(state, g);
};
const j = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnVarcTransmit, ad, false, true);
};
ClientScriptOpCode._if_setonvarctransmit.execute = function (state) {
    return G(state, j);
};
ClientScriptOpCode._cc_setonvarctransmit.execute = function (state) {
    return H(state, j);
};
const v = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnVarcStrTransmit, ad, false, true);
};
ClientScriptOpCode._if_setonvarcstrtransmit.execute = function (state) {
    return G(state, v);
};
ClientScriptOpCode._cc_setonvarcstrtransmit.execute = function (state) {
    return H(state, v);
};
const z = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnOpt, ad, false, false);
};
ClientScriptOpCode._if_setonopt.execute = function (state) {
    return G(state, z);
};
ClientScriptOpCode._cc_setonopt.execute = function (state) {
    return H(state, z);
};
const N = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnChatTransmit, ad, false, true);
};
ClientScriptOpCode._if_setonchattransmit.execute = function (state) {
    return G(state, N);
};
ClientScriptOpCode._cc_setonchattransmit.execute = function (state) {
    return H(state, N);
};
const R = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnFriendTransmit, ad, false, true);
};
ClientScriptOpCode._if_setonfriendtransmit.execute = function (state) {
    return G(state, R);
};
ClientScriptOpCode._cc_setonfriendtransmit.execute = function (state) {
    return H(state, R);
};
const Y = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnClanTransmit, ad, false, true);
};
ClientScriptOpCode._if_setonclantransmit.execute = function (state) {
    return G(state, Y);
};
ClientScriptOpCode._cc_setonclantransmit.execute = function (state) {
    return H(state, Y);
};
const E = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnClanSettingsTransmit, ad, false, true);
};
ClientScriptOpCode._if_setonclansettingstransmit.execute = function (state) {
    return G(state, E);
};
ClientScriptOpCode._cc_setonclansettingstransmit.execute = function (state) {
    return H(state, E);
};
const aa = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnClanChannelTransmit, ad, false, true);
};
ClientScriptOpCode._if_setonclanchanneltransmit.execute = function (state) {
    return G(state, aa);
};
ClientScriptOpCode._cc_setonclanchanneltransmit.execute = function (state) {
    return H(state, aa);
};
const X = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnTargetEnter, ad, true, false);
};
ClientScriptOpCode._if_setontargetenter.execute = function (state) {
    return G(state, X);
};
ClientScriptOpCode._cc_setontargetenter.execute = function (state) {
    return H(state, X);
};
const e = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnTargetLeave, ad, true, false);
};
ClientScriptOpCode._if_setontargetleave.execute = function (state) {
    return G(state, e);
};
ClientScriptOpCode._cc_setontargetleave.execute = function (state) {
    return H(state, e);
};
const U = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnInvTransmit, ad, false, true);
};
ClientScriptOpCode._if_setoninvtransmit.execute = function (state) {
    return G(state, U);
};
ClientScriptOpCode._cc_setoninvtransmit.execute = function (state) {
    return H(state, U);
};
const D = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnStatTransmit, ad, false, true);
};
ClientScriptOpCode._if_setonstattransmit.execute = function (state) {
    return G(state, D);
};
ClientScriptOpCode._cc_setonstattransmit.execute = function (state) {
    return H(state, D);
};
const Q = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnStockTransmit, ad, false, true);
};
ClientScriptOpCode._if_setonstocktransmit.execute = function (state) {
    return G(state, Q);
};
ClientScriptOpCode._cc_setonstocktransmit.execute = function (state) {
    return H(state, Q);
};
const c = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnMiscTransmit, ad, false, true);
};
ClientScriptOpCode._if_setonmisctransmit.execute = function (state) {
    return G(state, c);
};
ClientScriptOpCode._cc_setonmisctransmit.execute = function (state) {
    return H(state, c);
};
const y = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnDialogAbort, ad, false, false);
};
ClientScriptOpCode._if_setondialogabort.execute = function (state) {
    return G(state, y);
};
ClientScriptOpCode._cc_setondialogabort.execute = function (state) {
    return H(state, y);
};
const P = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnVarClanTransmit, ad, false, true);
};
ClientScriptOpCode._if_setonvarclantransmit.execute = function (state) {
    return G(state, P);
};
ClientScriptOpCode._cc_setonvarclantransmit.execute = function (state) {
    return H(state, P);
};
const q = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnPlayerGroupTransmit, ad, false, true);
};
ClientScriptOpCode._if_setonplayergrouptransmit.execute = function (state) {
    return G(state, q);
};
ClientScriptOpCode._cc_setonplayergrouptransmit.execute = function (state) {
    return H(state, q);
};
const i = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnPlayerGroupVarpTransmit, ad, false, true);
};
ClientScriptOpCode._if_setonplayergroupvarptransmit.execute = function (state) {
    return G(state, i);
};
ClientScriptOpCode._cc_setonplayergroupvarptransmit.execute = function (state) {
    return H(state, i);
};
const m = function (ag, ae, af, ad) {
    b(ag, ae, ae.setOnCameraUpdateTransmit, ad, false, true);
};
ClientScriptOpCode._if_setoncameraupdatetransmit.execute = function (state) {
    return G(state, m);
};
ClientScriptOpCode._cc_setoncameraupdatetransmit.execute = function (state) {
    return H(state, m);
};
const B = function (ag, ae, af, ad) {
    ag.clearHooks();
};
ClientScriptOpCode._if_clearscripthooks.execute = function (state) {
    return G(state, B);
};
ClientScriptOpCode._cc_clearscripthooks.execute = function (state) {
    return H(state, B);
};
