import type { HookProperties } from '../../../game/runetek5/config/iftype/componentproperties/HookProperties';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientScriptHelpers } from '../ClientScriptHelpers';
import { InterfaceCore } from './InterfaceCore';

// 858 obf: bootstrap.cbe.L
let field_4606: unknown;
// 858 obf: bootstrap.cbe.r
let field_4607: unknown;
// 858 obf: bootstrap.cbe.O
let field_4608: unknown;
// 858 obf: bootstrap.cbe.H
let field_4609: typeof InterfaceCore.method_1694;
// 858 obf: bootstrap.cbe.G
let field_4610: typeof InterfaceCore.method_1696;

// 858 obf: bootstrap.cbe.T
// 858 obf: bootstrap.cbe
export class InterfaceHooks {
    private constructor() {}

    // 858 obf: bootstrap.cbe._bf
    static method_7(arg0: unknown, arg1: unknown, arg2: unknown): void {
        field_4606 = arg0;
        field_4607 = arg1;
        field_4608 = arg2;
        field_4609 = InterfaceCore.method_1694;
        field_4610 = InterfaceCore.method_1696;
    }
}

// 858 obf: bootstrap.cbe.b
const method_3921 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: {
        call: (
            arg0: HookProperties,
            arg1: { field_1527: { isObject: unknown; isInteger: unknown; isLong: unknown; value: unknown }[]; scriptID: number } | null,
            arg2: Int32Array | null
        ) => void;
    },
    arg3: ClientScriptState<unknown, unknown>,
    arg4: boolean,
    arg5: boolean
): void => {
    let var1 = arg3.objectStack[--arg3.objectStackPointer];
    const var2 = method_3922(
        var1 as {
            // 858 obf: bootstrap.length
            length: number;

            // 858 obf: bootstrap.charAt
            charAt: (arg0: number) => string;
        },
        arg3
    );
    if ((var1 as { endsWith: (arg0: string) => unknown }).endsWith('Y')) {
        var1 = (var1 as { slice: (arg0: number, arg1: number) => unknown }).slice(0, -1);
    }
    arg2.call(
        arg1,
        method_3923(
            var1 as {
                // 858 obf: bootstrap.length
                length: number;

                // 858 obf: bootstrap.charAt
                charAt: (arg0: number) => string;
            },
            arg3
        ),
        var2
    );
    arg1.method_1464(arg4, arg5);
};

// 858 obf: bootstrap.cbe.n
const method_3922 = (
    arg0: {
        // 858 obf: bootstrap.length
        length: number;

        // 858 obf: bootstrap.charAt
        charAt: (arg0: number) => string;
    },
    arg1: ClientScriptState<unknown, unknown>
) => {
    let var1: Int32Array | null = null;
    if (arg0.length > 0 && arg0.charAt(arg0.length - 1) === 'Y') {
        let var2 = arg1.intStack[--arg1.intStackPointer];
        if (var2 > 0) {
            var1 = new Int32Array(var2);
            while (var2-- > 0) {
                var1[var2] = arg1.intStack[--arg1.intStackPointer];
            }
        }
    }
    return var1;
};

// 858 obf: bootstrap.cbe.ab
const method_3923 = (
    arg0: {
        // 858 obf: bootstrap.length
        length: number;

        // 858 obf: bootstrap.charAt
        charAt: (arg0: number) => string;
    },
    arg1: ClientScriptState<unknown, unknown>
) => {
    const var1 = {
        field_1527: new Array<{ isObject: boolean; isInteger: boolean; isLong: boolean; value: number }>(arg0.length)
    } as {
        // 858 obf: bootstrap._hnw
        field_1527: { isObject: boolean; isInteger: boolean; isLong: boolean; value: number }[];
        // 858 obf: bootstrap.scriptID
        scriptID: number;
    };

    for (let var2 = var1.field_1527.length - 1; var2 >= 0; var2--) {
        if (arg0.charAt(var2) === 's') {
            (var1.field_1527[var2] as
                | { isObject: boolean; isInteger: boolean; isLong: boolean; value: number }
                | { isObject: true; isInteger: false; isLong: false; value: unknown }) = {
                isObject: true,
                isInteger: false,
                isLong: false,
                value: arg1.objectStack[--arg1.objectStackPointer]
            };
        } else if (arg0.charAt(var2) === 'l') {
            (var1.field_1527[var2] as
                | { isObject: boolean; isInteger: boolean; isLong: boolean; value: number }
                | { isObject: false; isInteger: false; isLong: true; value: unknown }) = {
                isObject: false,
                isInteger: false,
                isLong: true,
                value: arg1.longStack[--arg1.longStackPointer]
            };
        } else {
            var1.field_1527[var2] = {
                isObject: false,
                isInteger: true,
                isLong: false,
                value: arg1.intStack[--arg1.intStackPointer]
            };
        }
    }
    var1.scriptID = arg1.intStack[--arg1.intStackPointer];
    if (var1.scriptID !== -1) {
        ClientScriptHelpers.method_1680(var1.scriptID, false);
        return var1;
    } else {
        return null;
    }
};

// 858 obf: bootstrap.cbe.u
const method_3924 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnResize, arg3, false, false);
};

// 858 obf: bootstrap.bli._rmu._bcc
ClientScriptOpCode._if_setonresize.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3924);

// 858 obf: bootstrap.bli._rfz._bcc
ClientScriptOpCode._cc_setonresize.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3924);

// 858 obf: bootstrap.cbe.I
const method_3925 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnDrag, arg3, true, false);
};

// 858 obf: bootstrap.bli._rlg._bcc
ClientScriptOpCode._if_setondrag.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3925);

// 858 obf: bootstrap.bli._red._bcc
ClientScriptOpCode._cc_setondrag.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3925);

// 858 obf: bootstrap.cbe.d
const method_3926 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnDragComplete, arg3, true, false);
};

// 858 obf: bootstrap.bli._rlo._bcc
ClientScriptOpCode._if_setondragcomplete.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3926);

// 858 obf: bootstrap.bli._rem._bcc
ClientScriptOpCode._cc_setondragcomplete.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3926);

// 858 obf: bootstrap.cbe.t
const method_3927 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnClickRepeat, arg3, true, false);
};

// 858 obf: bootstrap.bli._rlp._bcc
ClientScriptOpCode._if_setonclickrepeat.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3927);

// 858 obf: bootstrap.bli._reo._bcc
ClientScriptOpCode._cc_setonclickrepeat.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3927);

// 858 obf: bootstrap.cbe.ac
const method_3928 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnMouseOver, arg3, true, false);
};

// 858 obf: bootstrap.bli._rld._bcc
ClientScriptOpCode._if_setonmouseover.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3928);

// 858 obf: bootstrap.bli._rdz._bcc
ClientScriptOpCode._cc_setonmouseover.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3928);

// 858 obf: bootstrap.cbe.M
const method_3929 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnMouseLeave, arg3, true, false);
};

// 858 obf: bootstrap.bli._rle._bcc
ClientScriptOpCode._if_setonmouseleave.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3929);

// 858 obf: bootstrap.bli._reb._bcc
ClientScriptOpCode._cc_setonmouseleave.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3929);

// 858 obf: bootstrap.cbe.S
const method_3930 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnMouseRepeat, arg3, true, false);
};

// 858 obf: bootstrap.bli._rlr._bcc
ClientScriptOpCode._if_setonmouserepeat.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3930);

// 858 obf: bootstrap.bli._rer._bcc
ClientScriptOpCode._cc_setonmouserepeat.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3930);

// 858 obf: bootstrap.cbe.K
const method_3931 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnClick, arg3, true, false);
};

// 858 obf: bootstrap.bli._rky._bcc
ClientScriptOpCode._if_setonclick.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3931);

// 858 obf: bootstrap.bli._rdt._bcc
ClientScriptOpCode._cc_setonclick.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3931);

// 858 obf: bootstrap.cbe.s
const method_3932 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnRelease, arg3, true, false);
};

// 858 obf: bootstrap.bli._rlb._bcc
ClientScriptOpCode._if_setonrelease.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3932);

// 858 obf: bootstrap.bli._rdx._bcc
ClientScriptOpCode._cc_setonrelease.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3932);

// 858 obf: bootstrap.cbe.h
const method_3933 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnHold, arg3, true, false);
};

// 858 obf: bootstrap.bli._rla._bcc
ClientScriptOpCode._if_setonhold.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3933);

// 858 obf: bootstrap.bli._rdv._bcc
ClientScriptOpCode._cc_setonhold.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3933);

// 858 obf: bootstrap.cbe.V
const method_3934 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnScrollWheel, arg3, true, false);
};

// 858 obf: bootstrap.bli._rly._bcc
ClientScriptOpCode._if_setonscrollwheel.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3934);

// 858 obf: bootstrap.bli._rfa._bcc
ClientScriptOpCode._cc_setonscrollwheel.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3934);

// 858 obf: bootstrap.cbe.A
const method_3935 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnKey, arg3, true, false);
};

// 858 obf: bootstrap.bli._rma._bcc
ClientScriptOpCode._if_setonkey.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3935);

// 858 obf: bootstrap.bli._rfe._bcc
ClientScriptOpCode._cc_setonkey.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3935);

// 858 obf: bootstrap.cbe.C
const method_3936 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnGamepadButton, arg3, true, false);
};

// 858 obf: bootstrap.bli._rmb._bcc
ClientScriptOpCode._if_setongamepadbutton.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3936);

// 858 obf: bootstrap.bli._rfh._bcc
ClientScriptOpCode._cc_setongamepadbutton.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3936);

// 858 obf: bootstrap.cbe.k
const method_3937 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnGamepadButtonHeld, arg3, true, false);
};

// 858 obf: bootstrap.bli._rmd._bcc
ClientScriptOpCode._if_setongamepadbuttonheld.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3937);

// 858 obf: bootstrap.bli._rfj._bcc
ClientScriptOpCode._cc_setongamepadbuttonheld.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3937);

// 858 obf: bootstrap.cbe.o
const method_3938 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnGamepadAxis, arg3, true, false);
};

// 858 obf: bootstrap.bli._rme._bcc
ClientScriptOpCode._if_setongamepadaxis.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3938);

// 858 obf: bootstrap.bli._rfk._bcc
ClientScriptOpCode._cc_setongamepadaxis.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3938);

// 858 obf: bootstrap.cbe.W
const method_3939 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnGamepadTrigger, arg3, true, false);
};

// 858 obf: bootstrap.bli._rmg._bcc
ClientScriptOpCode._if_setongamepadtrigger.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3939);

// 858 obf: bootstrap.bli._rfm._bcc
ClientScriptOpCode._cc_setongamepadtrigger.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3939);

// 858 obf: bootstrap.cbe.F
const method_3940 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnTimer, arg3, false, false);
};

// 858 obf: bootstrap.bli._rll._bcc
ClientScriptOpCode._if_setontimer.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3940);

// 858 obf: bootstrap.bli._rei._bcc
ClientScriptOpCode._cc_setontimer.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3940);

// 858 obf: bootstrap.cbe.J
const method_3941 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnCamFinished, arg3, false, false);
};

// 858 obf: bootstrap.bli._rmt._bcc
ClientScriptOpCode._if_setoncamfinished.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3941);

// 858 obf: bootstrap.bli._rfx._bcc
ClientScriptOpCode._cc_setoncamfinished.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3941);

// 858 obf: bootstrap.cbe.x
const method_3942 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnSubChange, arg3, false, false);
};

// 858 obf: bootstrap.bli._rmp._bcc
ClientScriptOpCode._if_setonsubchange.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3942);

// 858 obf: bootstrap.bli._rfu._bcc
ClientScriptOpCode._cc_setonsubchange.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3942);

// 858 obf: bootstrap.cbe.a
const method_3943 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnOp, arg3, false, false);
};

// 858 obf: bootstrap.bli._rln._bcc
ClientScriptOpCode._if_setonop.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3943);

// 858 obf: bootstrap.bli._rek._bcc
ClientScriptOpCode._cc_setonop.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3943);

// 858 obf: bootstrap.cbe.g
const method_3944 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnVarTransmit, arg3, false, true);
};

// 858 obf: bootstrap.bli._rlj._bcc
ClientScriptOpCode._if_setonvartransmit.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3944);

// 858 obf: bootstrap.bli._reg._bcc
ClientScriptOpCode._cc_setonvartransmit.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3944);

// 858 obf: bootstrap.cbe.j
const method_3945 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnVarcTransmit, arg3, false, true);
};

// 858 obf: bootstrap.bli._rmw._bcc
ClientScriptOpCode._if_setonvarctransmit.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3945);

// 858 obf: bootstrap.bli._rgc._bcc
ClientScriptOpCode._cc_setonvarctransmit.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3945);

// 858 obf: bootstrap.cbe.v
const method_3946 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnVarcStrTransmit, arg3, false, true);
};

// 858 obf: bootstrap.bli._rmx._bcc
ClientScriptOpCode._if_setonvarcstrtransmit.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3946);

// 858 obf: bootstrap.bli._rge._bcc
ClientScriptOpCode._cc_setonvarcstrtransmit.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3946);

// 858 obf: bootstrap.cbe.z
const method_3947 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnOpt, arg3, false, false);
};

// 858 obf: bootstrap.bli._rmz._bcc
ClientScriptOpCode._if_setonopt.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3947);

// 858 obf: bootstrap.bli._rgg._bcc
ClientScriptOpCode._cc_setonopt.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3947);

// 858 obf: bootstrap.cbe.N
const method_3948 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnChatTransmit, arg3, false, true);
};

// 858 obf: bootstrap.bli._rlz._bcc
ClientScriptOpCode._if_setonchattransmit.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3948);

// 858 obf: bootstrap.bli._rfc._bcc
ClientScriptOpCode._cc_setonchattransmit.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3948);

// 858 obf: bootstrap.cbe.R
const method_3949 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnFriendTransmit, arg3, false, true);
};

// 858 obf: bootstrap.bli._rmi._bcc
ClientScriptOpCode._if_setonfriendtransmit.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3949);

// 858 obf: bootstrap.bli._rfo._bcc
ClientScriptOpCode._cc_setonfriendtransmit.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3949);

// 858 obf: bootstrap.cbe.Y
const method_3950 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnClanTransmit, arg3, false, true);
};

// 858 obf: bootstrap.bli._rmk._bcc
ClientScriptOpCode._if_setonclantransmit.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3950);

// 858 obf: bootstrap.bli._rfp._bcc
ClientScriptOpCode._cc_setonclantransmit.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3950);

// 858 obf: bootstrap.cbe.E
const method_3951 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnClanSettingsTransmit, arg3, false, true);
};

// 858 obf: bootstrap.bli._rna._bcc
ClientScriptOpCode._if_setonclansettingstransmit.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3951);

// 858 obf: bootstrap.bli._rgh._bcc
ClientScriptOpCode._cc_setonclansettingstransmit.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3951);

// 858 obf: bootstrap.cbe.aa
const method_3952 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnClanChannelTransmit, arg3, false, true);
};

// 858 obf: bootstrap.bli._rnb._bcc
ClientScriptOpCode._if_setonclanchanneltransmit.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3952);

// 858 obf: bootstrap.bli._rgj._bcc
ClientScriptOpCode._cc_setonclanchanneltransmit.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3952);

// 858 obf: bootstrap.cbe.X
const method_3953 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnTargetEnter, arg3, true, false);
};

// 858 obf: bootstrap.bli._rlw._bcc
ClientScriptOpCode._if_setontargetenter.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3953);

// 858 obf: bootstrap.bli._rey._bcc
ClientScriptOpCode._cc_setontargetenter.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3953);

// 858 obf: bootstrap.cbe.e
const method_3954 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnTargetLeave, arg3, true, false);
};

// 858 obf: bootstrap.bli._rli._bcc
ClientScriptOpCode._if_setontargetleave.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3954);

// 858 obf: bootstrap.bli._ree._bcc
ClientScriptOpCode._cc_setontargetleave.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3954);

// 858 obf: bootstrap.cbe.U
const method_3955 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnInvTransmit, arg3, false, true);
};

// 858 obf: bootstrap.bli._rlt._bcc
ClientScriptOpCode._if_setoninvtransmit.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3955);

// 858 obf: bootstrap.bli._rev._bcc
ClientScriptOpCode._cc_setoninvtransmit.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3955);

// 858 obf: bootstrap.cbe.D
const method_3956 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnStatTransmit, arg3, false, true);
};

// 858 obf: bootstrap.bli._rlu._bcc
ClientScriptOpCode._if_setonstattransmit.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3956);

// 858 obf: bootstrap.bli._rex._bcc
ClientScriptOpCode._cc_setonstattransmit.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3956);

// 858 obf: bootstrap.cbe.Q
const method_3957 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnStockTransmit, arg3, false, true);
};

// 858 obf: bootstrap.bli._rmr._bcc
ClientScriptOpCode._if_setonstocktransmit.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3957);

// 858 obf: bootstrap.bli._rfv._bcc
ClientScriptOpCode._cc_setonstocktransmit.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3957);

// 858 obf: bootstrap.cbe.c
const method_3958 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnMiscTransmit, arg3, false, true);
};

// 858 obf: bootstrap.bli._rmm._bcc
ClientScriptOpCode._if_setonmisctransmit.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3958);

// 858 obf: bootstrap.bli._rfq._bcc
ClientScriptOpCode._cc_setonmisctransmit.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3958);

// 858 obf: bootstrap.cbe.y
const method_3959 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnDialogAbort, arg3, false, false);
};

// 858 obf: bootstrap.bli._rmn._bcc
ClientScriptOpCode._if_setondialogabort.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3959);

// 858 obf: bootstrap.bli._rfs._bcc
ClientScriptOpCode._cc_setondialogabort.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3959);

// 858 obf: bootstrap.cbe.P
const method_3960 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnVarClanTransmit, arg3, false, true);
};

// 858 obf: bootstrap.bli._rnd._bcc
ClientScriptOpCode._if_setonvarclantransmit.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3960);

// 858 obf: bootstrap.bli._rgk._bcc
ClientScriptOpCode._cc_setonvarclantransmit.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3960);

// 858 obf: bootstrap.cbe.q
const method_3961 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnPlayerGroupTransmit, arg3, false, true);
};

// 858 obf: bootstrap.bli._rnf._bcc
ClientScriptOpCode._if_setonplayergrouptransmit.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3961);

// 858 obf: bootstrap.bli._rgm._bcc
ClientScriptOpCode._cc_setonplayergrouptransmit.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3961);

// 858 obf: bootstrap.cbe.i
const method_3962 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnPlayerGroupVarpTransmit, arg3, false, true);
};

// 858 obf: bootstrap.bli._rnh._bcc
ClientScriptOpCode._if_setonplayergroupvarptransmit.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3962);

// 858 obf: bootstrap.bli._rgo._bcc
ClientScriptOpCode._cc_setonplayergroupvarptransmit.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3962);

// 858 obf: bootstrap.cbe.m
const method_3963 = (arg0: unknown, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState<unknown, unknown>): void => {
    method_3921(arg0, arg1, arg1.setOnCameraUpdateTransmit, arg3, false, true);
};

// 858 obf: bootstrap.bli._rni._bcc
ClientScriptOpCode._if_setoncameraupdatetransmit.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3963);

// 858 obf: bootstrap.bli._rgp._bcc
ClientScriptOpCode._cc_setoncameraupdatetransmit.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3963);

// 858 obf: bootstrap.cbe.B
const method_3964 = (
    arg0: {
        // 858 obf: bootstrap._hoc
        method_1547: () => void;
    },
    arg1?: unknown,
    arg2?: unknown,
    arg3?: unknown
): void => {
    arg0.method_1547();
};

// 858 obf: bootstrap.bli._rnj._bcc
ClientScriptOpCode._if_clearscripthooks.execute = (arg0: ClientScriptState) => field_4610(arg0, method_3964);

// 858 obf: bootstrap.bli._rgq._bcc
ClientScriptOpCode._cc_clearscripthooks.execute = (arg0: ClientScriptState) => field_4609(arg0, method_3964);
