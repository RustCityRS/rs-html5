// 858 bootstrap.cbe (module 645)
import type { ComponentHook, HookProperties } from '../../../game/runetek5/config/iftype/componentproperties/HookProperties';
import type { Component } from '../../../game/runetek5/config/iftype/Component';
import type { ClientScriptState } from '../ClientScriptState';
import { InterfaceCore } from './InterfaceCore';
import { ClientScriptHelpers } from '../ClientScriptHelpers';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';

type HookSetter = (hooks: HookProperties, hook: ComponentHook | null, triggers: Int32Array | null) => void;

function registerHook(
    staticOp: ClientScriptOpCode,
    activeOp: ClientScriptOpCode,
    mouse: boolean,
    transmit: boolean,
    setHook: HookSetter
): void {
    function assign(_component: Component, hooks: HookProperties, state: ClientScriptState): void {
        let signature = state.popString();
        let triggers: Int32Array | null = null;
        if (signature.endsWith('Y')) {
            let count = state.intStack[--state.intStackPointer];
            if (count > 0) {
                triggers = new Int32Array(count);
                while (count-- > 0) {
                    triggers[count] = state.intStack[--state.intStackPointer];
                }
                signature = signature.slice(0, -1);
            }
        }
        setHook(hooks, readHook(signature, state), triggers);
        hooks.member6401(mouse, transmit);
    }
    staticOp.execute = (state) => InterfaceCore.withStaticHooks(state, assign);
    activeOp.execute = (state) => InterfaceCore.withActiveHooks(state, assign);
}

function readHook(signature: string, state: ClientScriptState): ComponentHook | null {
    const hook: ComponentHook = { hookArguments: new Array(signature.length), scriptID: -1 };
    for (let index = hook.hookArguments.length - 1; index >= 0; index--) {
        if (signature.charAt(index) === 's') {
            hook.hookArguments[index] = {
                isObject: true,
                isInteger: false,
                isLong: false,
                value: state.popString()
            };
        } else if (signature.charAt(index) === 'l') {
            hook.hookArguments[index] = {
                isObject: false,
                isInteger: false,
                isLong: true,
                value: state.longStack[--state.longStackPointer]
            };
        } else {
            hook.hookArguments[index] = {
                isObject: false,
                isInteger: true,
                isLong: false,
                value: state.intStack[--state.intStackPointer]
            };
        }
    }
    hook.scriptID = state.intStack[--state.intStackPointer];
    if (hook.scriptID !== -1) {
        ClientScriptHelpers.requestScript(hook.scriptID);
        return hook;
    } else {
        return null;
    }
}
registerHook(ClientScriptOpCode._if_setonresize, ClientScriptOpCode._cc_setonresize, false, false, (hooks, hook) =>
    hooks.setOnResize(hook)
);
registerHook(ClientScriptOpCode._if_setondrag, ClientScriptOpCode._cc_setondrag, true, false, (hooks, hook) => hooks.setOnDrag(hook));
registerHook(ClientScriptOpCode._if_setondragcomplete, ClientScriptOpCode._cc_setondragcomplete, true, false, (hooks, hook) =>
    hooks.setOnDragComplete(hook)
);
registerHook(ClientScriptOpCode._if_setonclickrepeat, ClientScriptOpCode._cc_setonclickrepeat, true, false, (hooks, hook) =>
    hooks.setOnClickRepeat(hook)
);
registerHook(ClientScriptOpCode._if_setonmouseover, ClientScriptOpCode._cc_setonmouseover, true, false, (hooks, hook) =>
    hooks.setOnMouseOver(hook)
);
registerHook(ClientScriptOpCode._if_setonmouseleave, ClientScriptOpCode._cc_setonmouseleave, true, false, (hooks, hook) =>
    hooks.setOnMouseLeave(hook)
);
registerHook(ClientScriptOpCode._if_setonmouserepeat, ClientScriptOpCode._cc_setonmouserepeat, true, false, (hooks, hook) =>
    hooks.setOnMouseRepeat(hook)
);
registerHook(ClientScriptOpCode._if_setonclick, ClientScriptOpCode._cc_setonclick, true, false, (hooks, hook) => hooks.setOnClick(hook));
registerHook(ClientScriptOpCode._if_setonrelease, ClientScriptOpCode._cc_setonrelease, true, false, (hooks, hook) =>
    hooks.setOnRelease(hook)
);
registerHook(ClientScriptOpCode._if_setonhold, ClientScriptOpCode._cc_setonhold, true, false, (hooks, hook) => hooks.setOnHold(hook));
registerHook(ClientScriptOpCode._if_setonscrollwheel, ClientScriptOpCode._cc_setonscrollwheel, true, false, (hooks, hook) =>
    hooks.setOnScrollWheel(hook)
);
registerHook(ClientScriptOpCode._if_setonkey, ClientScriptOpCode._cc_setonkey, true, false, (hooks, hook) => hooks.setOnKey(hook));
registerHook(ClientScriptOpCode._if_setongamepadbutton, ClientScriptOpCode._cc_setongamepadbutton, true, false, (hooks, hook) =>
    hooks.setOnGamepadButton(hook)
);
registerHook(ClientScriptOpCode._if_setongamepadbuttonheld, ClientScriptOpCode._cc_setongamepadbuttonheld, true, false, (hooks, hook) =>
    hooks.setOnGamepadButtonHeld(hook)
);
registerHook(ClientScriptOpCode._if_setongamepadaxis, ClientScriptOpCode._cc_setongamepadaxis, true, false, (hooks, hook) =>
    hooks.setOnGamepadAxis(hook)
);
registerHook(ClientScriptOpCode._if_setongamepadtrigger, ClientScriptOpCode._cc_setongamepadtrigger, true, false, (hooks, hook) =>
    hooks.setOnGamepadTrigger(hook)
);
registerHook(ClientScriptOpCode._if_setontimer, ClientScriptOpCode._cc_setontimer, false, false, (hooks, hook) => hooks.setOnTimer(hook));
registerHook(ClientScriptOpCode._if_setoncamfinished, ClientScriptOpCode._cc_setoncamfinished, false, false, (hooks, hook) =>
    hooks.setOnCamFinished(hook)
);
registerHook(ClientScriptOpCode._if_setonsubchange, ClientScriptOpCode._cc_setonsubchange, false, false, (hooks, hook) =>
    hooks.setOnSubChange(hook)
);
registerHook(ClientScriptOpCode._if_setonop, ClientScriptOpCode._cc_setonop, false, false, (hooks, hook) => hooks.setOnOp(hook));
registerHook(ClientScriptOpCode._if_setonvartransmit, ClientScriptOpCode._cc_setonvartransmit, false, true, (hooks, hook, triggers) =>
    hooks.setOnVarTransmit(hook, triggers)
);
registerHook(ClientScriptOpCode._if_setonvarctransmit, ClientScriptOpCode._cc_setonvarctransmit, false, true, (hooks, hook, triggers) =>
    hooks.setOnVarcTransmit(hook, triggers)
);
registerHook(
    ClientScriptOpCode._if_setonvarcstrtransmit,
    ClientScriptOpCode._cc_setonvarcstrtransmit,
    false,
    true,
    (hooks, hook, triggers) => hooks.setOnVarcStrTransmit(hook, triggers)
);
registerHook(ClientScriptOpCode._if_setonopt, ClientScriptOpCode._cc_setonopt, false, false, (hooks, hook) => hooks.setOnOpt(hook));
registerHook(ClientScriptOpCode._if_setonchattransmit, ClientScriptOpCode._cc_setonchattransmit, false, true, (hooks, hook) =>
    hooks.setOnChatTransmit(hook)
);
registerHook(ClientScriptOpCode._if_setonfriendtransmit, ClientScriptOpCode._cc_setonfriendtransmit, false, true, (hooks, hook) =>
    hooks.setOnFriendTransmit(hook)
);
registerHook(ClientScriptOpCode._if_setonclantransmit, ClientScriptOpCode._cc_setonclantransmit, false, true, (hooks, hook) =>
    hooks.setOnClanTransmit(hook)
);
registerHook(
    ClientScriptOpCode._if_setonclansettingstransmit,
    ClientScriptOpCode._cc_setonclansettingstransmit,
    false,
    true,
    (hooks, hook) => hooks.setOnClanSettingsTransmit(hook)
);
registerHook(ClientScriptOpCode._if_setonclanchanneltransmit, ClientScriptOpCode._cc_setonclanchanneltransmit, false, true, (hooks, hook) =>
    hooks.setOnClanChannelTransmit(hook)
);
registerHook(ClientScriptOpCode._if_setontargetenter, ClientScriptOpCode._cc_setontargetenter, true, false, (hooks, hook) =>
    hooks.setOnTargetEnter(hook)
);
registerHook(ClientScriptOpCode._if_setontargetleave, ClientScriptOpCode._cc_setontargetleave, true, false, (hooks, hook) =>
    hooks.setOnTargetLeave(hook)
);
registerHook(ClientScriptOpCode._if_setoninvtransmit, ClientScriptOpCode._cc_setoninvtransmit, false, true, (hooks, hook, triggers) =>
    hooks.setOnInvTransmit(hook, triggers)
);
registerHook(ClientScriptOpCode._if_setonstattransmit, ClientScriptOpCode._cc_setonstattransmit, false, true, (hooks, hook, triggers) =>
    hooks.setOnStatTransmit(hook, triggers)
);
registerHook(ClientScriptOpCode._if_setonstocktransmit, ClientScriptOpCode._cc_setonstocktransmit, false, true, (hooks, hook) =>
    hooks.setOnStockTransmit(hook)
);
registerHook(ClientScriptOpCode._if_setonmisctransmit, ClientScriptOpCode._cc_setonmisctransmit, false, true, (hooks, hook) =>
    hooks.setOnMiscTransmit(hook)
);
registerHook(ClientScriptOpCode._if_setondialogabort, ClientScriptOpCode._cc_setondialogabort, false, false, (hooks, hook) =>
    hooks.setOnDialogAbort(hook)
);
registerHook(
    ClientScriptOpCode._if_setonvarclantransmit,
    ClientScriptOpCode._cc_setonvarclantransmit,
    false,
    true,
    (hooks, hook, triggers) => hooks.setOnVarClanTransmit(hook, triggers)
);
registerHook(ClientScriptOpCode._if_setonplayergrouptransmit, ClientScriptOpCode._cc_setonplayergrouptransmit, false, true, (hooks, hook) =>
    hooks.setOnPlayerGroupTransmit(hook)
);
registerHook(
    ClientScriptOpCode._if_setonplayergroupvarptransmit,
    ClientScriptOpCode._cc_setonplayergroupvarptransmit,
    false,
    true,
    (hooks, hook) => hooks.setOnPlayerGroupVarpTransmit(hook)
);
registerHook(
    ClientScriptOpCode._if_setoncameraupdatetransmit,
    ClientScriptOpCode._cc_setoncameraupdatetransmit,
    false,
    true,
    (hooks, hook) => hooks.setOnCameraUpdateTransmit(hook)
);

function clearHooks(component: Component): void {
    component.clearHooks();
}
ClientScriptOpCode._if_clearscripthooks.execute = (state) => InterfaceCore.withStaticHooks(state, clearHooks);
ClientScriptOpCode._cc_clearscripthooks.execute = (state) => InterfaceCore.withActiveHooks(state, clearHooks);
