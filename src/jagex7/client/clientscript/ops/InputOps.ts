// 858 bootstrap.bn (module 629)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { Keyboard } from '../../../game/shared/framework/input/Keyboard';
import { Mouse } from '../../../game/shared/framework/input/Mouse';
export const InputOps = {} as { init: typeof d };
let a;
let b;
const d = function (e, g) {
    a = e;
    b = g;
};
InputOps.init = d;
ClientScriptOpCode._applet_hasfocus.execute = function (state) {
    state.intStack[state.intStackPointer++] = document.hasFocus() ? 1 : 0;
};
ClientScriptOpCode._keyheld_alt.execute = function (state) {
    if (Keyboard.member3105()) {
        state.intStack[state.intStackPointer++] = 1;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._keyheld_ctrl.execute = function (state) {
    if (Keyboard.isLeftControlDown()) {
        state.intStack[state.intStackPointer++] = 1;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._keyheld_shift.execute = function (state) {
    if (Keyboard.member3104()) {
        state.intStack[state.intStackPointer++] = 1;
    } else {
        state.intStack[state.intStackPointer++] = 0;
    }
};
ClientScriptOpCode._get_mousebuttons.execute = function (state) {
    state.intStack[state.intStackPointer++] = Mouse.member3527(Mouse.member3522) ? 1 : 0;
    state.intStack[state.intStackPointer++] = Mouse.member3527(Mouse.member3523) ? 1 : 0;
    state.intStack[state.intStackPointer++] = Mouse.member3527(Mouse.member3524) ? 1 : 0;
};
