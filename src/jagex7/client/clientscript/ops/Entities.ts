import type { ComponentPool } from '../../interface/ComponentPool';
import type { InterfaceManager } from '../../interface/InterfaceManager';
import { MapConstants } from '../../../constants/MapConstants';
import { ScreenSpace } from '../../../game/runetek5/scene/ScreenSpace';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { vec3 } from '../../../glMatrix/vec3';
import { InterfaceCore } from './InterfaceCore';

// 780 obf: bootstrap.bgv.c
let field_6386: {
    // 780 obf: bootstrap._cku
    field_3094: typeof InterfaceManager;

    // 780 obf: bootstrap._cjq
    method_1523: () => { method_3303: () => unknown };
    // 780 obf: bootstrap._uui
    field_3312: {
        getStaticComponent: (arg0: number) => {
            method_2415: unknown;
            method_2417: unknown;
            method_2420: (arg0: typeof ComponentPool) => void;
        };
    };
};
// 780 obf: bootstrap.bgv.e
const field_6387 = new Float32Array(3);
// 780 obf: bootstrap.bgv.d
const field_6388 = new Float32Array(4);
// 780 obf: bootstrap.bgv.g
const method_4965 = InterfaceCore.method_3577;
// 780 obf: bootstrap.bgv.f
// 780 obf: bootstrap.bgv
export class Entities {
    private constructor() {}

    // 780 obf: bootstrap.bgv._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._cku
        field_3094: typeof InterfaceManager;

        // 780 obf: bootstrap._cjq
        method_1523: () => { method_3303: () => unknown };
        // 780 obf: bootstrap._uui
        field_3312: {
            getStaticComponent: (arg0: number) => {
                method_2415: unknown;
                method_2417: unknown;
                method_2420: (arg0: typeof ComponentPool) => void;
            };
        };
    }): void {
        field_6386 = arg0;
    }
}

// 780 obf: bootstrap.bgv.a
const method_4966 = (arg0: ClientScriptState, arg1: { method_1398: () => unknown }, arg2: Float32Array): void => {
    arg2[1] += arg0.field_1998[--arg0.field_1999];
    (
        ScreenSpace.method_2844 as ((arg0: typeof arg2, arg1: unknown, arg2_2: boolean) => ReturnType<typeof ScreenSpace.method_2844>) &
            typeof ScreenSpace.method_2844
    )(arg2, arg1.method_1398(), true);
    const var1 = field_6386.field_3094.method_2675();
    arg0.field_1998[arg0.field_1999++] = var1.x + Math.floor(((arg2[0] + 1) * var1.w) / 2);
    arg0.field_1998[arg0.field_1999++] = var1.y + Math.floor(((arg2[1] + 1) * var1.field_1050) / 2);
    arg0.field_1998[arg0.field_1999++] = Math.floor(arg2[2]);
};

// 780 obf: bootstrap.bgv.b
const method_4967 = (
    arg0: ClientScriptState,
    arg1: {
        // 780 obf: bootstrap._frj
        method_1408: () => { method_742: (arg0: Float32Array) => void };

        // 780 obf: bootstrap._frn
        method_1410: () => boolean;
    }
): void => {
    const var1 = arg1.method_1408();
    let var2 = false;
    field_6388[0] = field_6388[1] = field_6388[2] = field_6388[3] = 0;
    if (var1 !== null) {
        var2 = arg1.method_1410();
        if (var2) {
            var1.method_742(field_6388);
        }
    }
    arg0.field_1998[arg0.field_1999++] = var2 ? 1 : 0;
    arg0.field_1998[arg0.field_1999++] = field_6388[0];
    arg0.field_1998[arg0.field_1999++] = field_6388[1];
    arg0.field_1998[arg0.field_1999++] = field_6388[2];
    arg0.field_1998[arg0.field_1999++] = field_6388[3];
};

// 780 obf: bootstrap.bfm._sfv._bce
ClientScriptOpCode._get_entity_screen_position.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._sk
        field_3540: { method_1100: () => { method_1435: () => unknown } };
    }
): void => {
    vec3.set(arg0.field_3540.method_1100().method_1435() as unknown[], field_6387);
    (
        method_4966 as ((
            arg0_2: typeof arg0,
            arg1: { method_1100: () => { method_1435: () => unknown } },
            arg2: typeof field_6387
        ) => void) &
            typeof method_4966
    )(arg0, arg0.field_3540, field_6387);
};

// 780 obf: bootstrap.bfm._sgk._bce
ClientScriptOpCode._get_loc_screen_position.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._sn
        field_3944: { method_1100: () => { method_1435: () => unknown } };
    }
): void => {
    vec3.set(arg0.field_3944.method_1100().method_1435() as unknown[], field_6387);
    (
        method_4966 as ((
            arg0_2: typeof arg0,
            arg1: { method_1100: () => { method_1435: () => unknown } },
            arg2: typeof field_6387
        ) => void) &
            typeof method_4966
    )(arg0, arg0.field_3944, field_6387);
};

// 780 obf: bootstrap.bfm._sgm._bce
ClientScriptOpCode._get_obj_screen_position.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._su
        field_3945: { method_1100: () => { method_1435: () => unknown } };
    }
): void => {
    vec3.set(arg0.field_3945.method_1100().method_1435() as unknown[], field_6387);
    field_6387[0] += MapConstants.field_937 / 2;
    field_6387[2] += MapConstants.field_937 / 2;
    (
        method_4966 as ((
            arg0_2: typeof arg0,
            arg1: { method_1100: () => { method_1435: () => unknown } },
            arg2: typeof field_6387
        ) => void) &
            typeof method_4966
    )(arg0, arg0.field_3945, field_6387);
};

// 780 obf: bootstrap.bfm._sfz._bce
ClientScriptOpCode._get_entity_overlay_height.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._sk
        field_3540: { method_1429: () => number };
    }
): void => {
    arg0.field_1998[arg0.field_1999++] = arg0.field_3540.method_1429();
};

// 780 obf: bootstrap.bfm._sgo._bce
ClientScriptOpCode._get_loc_overlay_height.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._sn
        field_3944: { method_1429: () => number };
    }
): void => {
    arg0.field_1998[arg0.field_1999++] = arg0.field_3944.method_1429();
};

// 780 obf: bootstrap.bfm._sgp._bce
ClientScriptOpCode._get_obj_overlay_height.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._su
        field_3945: { method_1429: () => number };
    }
): void => {
    arg0.field_1998[arg0.field_1999++] = arg0.field_3945.method_1429();
};

// 780 obf: bootstrap.bfm._sgt._bce
ClientScriptOpCode._get_entity_bounding_box.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._sk
        field_3540: unknown;
    }
): void => {
    method_4967(
        arg0,
        arg0.field_3540 as {
            // 780 obf: bootstrap._frj
            method_1408: () => { method_742: (arg0: Float32Array) => void };

            // 780 obf: bootstrap._frn
            method_1410: () => boolean;
        }
    );
};

// 780 obf: bootstrap.bfm._sgr._bce
ClientScriptOpCode._get_loc_bounding_box.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._sn
        field_3944: unknown;
    }
): void => {
    method_4967(
        arg0,
        arg0.field_3944 as {
            // 780 obf: bootstrap._frj
            method_1408: () => { method_742: (arg0: Float32Array) => void };

            // 780 obf: bootstrap._frn
            method_1410: () => boolean;
        }
    );
};

// 780 obf: bootstrap.bfm._sgs._bce
ClientScriptOpCode._get_obj_bounding_box.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._su
        field_3945: unknown;
    }
): void => {
    method_4967(
        arg0,
        arg0.field_3945 as {
            // 780 obf: bootstrap._frj
            method_1408: () => { method_742: (arg0: Float32Array) => void };

            // 780 obf: bootstrap._frn
            method_1410: () => boolean;
        }
    );
};

// 780 obf: bootstrap.bfm._sgh._bce
ClientScriptOpCode._is_targeted_entity.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._sk
        field_3540: { method_1687: () => unknown };
    }
): void => {
    let var1 = 0;
    const var2 = field_6386.method_1523();
    if (var2 !== undefined) {
        var1 = var2.method_3303() === arg0.field_3540.method_1687() ? 1 : 0;
    }
    arg0.field_1998[arg0.field_1999++] = var1;
};

// 780 obf: bootstrap.bfm._sfm._bce
ClientScriptOpCode._get_entity_say.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._sk
        field_3540: { method_3008: () => { method_773: () => string } };
    }
): void => {
    const var1 = arg0.field_3540.method_3008();
    if (var1 === undefined) {
        arg0.field_2000[arg0.field_2001++] = '';
    } else {
        arg0.field_2000[arg0.field_2001++] = var1.method_773();
    }
};

// 780 obf: bootstrap.bfm._sfo._bce
ClientScriptOpCode._get_displayname_withextras.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._sk
        field_3540: { method_2995: (arg0: boolean) => string };
    }
): void => {
    arg0.field_2000[arg0.field_2001++] = arg0.field_3540.method_2995(true);
};

// 780 obf: bootstrap.bfm._rab._bce
ClientScriptOpCode.field_1928.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._sk
        field_3540: { method_2684: () => unknown };
        // 780 obf: bootstrap._ug
        field_3836: unknown;
    }
) => {
    const var1 = arg0.field_3540.method_2684();
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_1998[arg0.field_1999];
    const var3 = arg0.field_1998[arg0.field_1999 + 1];
    const var4 = arg0.field_1998[arg0.field_1999 + 2];
    (
        method_4965 as ((
            arg0_2: {
                method_2661: () => { method_2414: unknown; method_2419: unknown; getParentLayerID: unknown; method_2418: unknown }[];
                getInterfaceID: () => unknown;
            },
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: unknown,
            arg5: typeof arg0
        ) => void) &
            typeof method_4965
    )(
        var1 as {
            method_2661: () => { method_2414: unknown; method_2419: unknown; getParentLayerID: unknown; method_2418: unknown }[];
            getInterfaceID: () => unknown;
        },
        var2 & 65535,
        var3,
        var4,
        arg0.field_3836,
        arg0
    );
};

// 780 obf: bootstrap.bfm._rac._bce
ClientScriptOpCode.field_1929.execute = (arg0: ClientScriptState) => {
    const var1 = field_6386.field_3312.getStaticComponent(arg0.field_1998[--arg0.field_1999]);
    if (var1 === null) {
        arg0.field_1999++;
        return true;
    }
    if (var1.method_2415 === undefined || var1.method_2417 === undefined) {
        return;
    }
    var1.method_2420(field_6386.field_3094.method_2702());
};

// 780 obf: bootstrap.bfm._sfq._bce
ClientScriptOpCode.field_1991.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._sk
        field_3540: { method_2684: () => unknown };
        // 780 obf: bootstrap._ug
        field_3836: unknown;
        // 780 obf: bootstrap._dwz
        field_3837: unknown;
        // 780 obf: bootstrap._dxa
        field_3838: unknown;
    }
) => {
    const var1 = arg0.field_3540.method_2684();
    if (var1 === null) {
        return true;
    }
    arg0.field_1999 -= 2;
    const var2 = arg0.field_1998[arg0.field_1999];
    const var3 = arg0.field_1998[arg0.field_1999 + 1];
    let var4: {
        // 780 obf: bootstrap._ofm
        method_3750: (arg0: unknown, arg1: number) => unknown;
    };
    if (arg0.field_3836) {
        var4 = arg0.field_3837 as {
            // 780 obf: bootstrap._ofm
            method_3750: (arg0: unknown, arg1: number) => unknown;
        };
    } else {
        var4 = arg0.field_3838 as {
            // 780 obf: bootstrap._ofm
            method_3750: (arg0: unknown, arg1: number) => unknown;
        };
    }
    const var5 = var4.method_3750(var1, var2);
    arg0.field_1998[arg0.field_1999++] = var5 ? 1 : 0;
};

// 780 obf: bootstrap.bfm._sfu._bce
ClientScriptOpCode.field_1992.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._sk
        field_3540: { method_2684: () => unknown };
        // 780 obf: bootstrap._ug
        field_3836: unknown;
        // 780 obf: bootstrap._dwz
        field_3837: unknown;
        // 780 obf: bootstrap._dxa
        field_3838: unknown;
    }
) => {
    const var1 = arg0.field_3540.method_2684();
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_1998[--arg0.field_1999];
    let var3: {
        // 780 obf: bootstrap._ofm
        method_3750: (arg0: unknown, arg1: number) => unknown;
    };
    if (arg0.field_3836) {
        var3 = arg0.field_3837 as {
            // 780 obf: bootstrap._ofm
            method_3750: (arg0: unknown, arg1: number) => unknown;
        };
    } else {
        var3 = arg0.field_3838 as {
            // 780 obf: bootstrap._ofm
            method_3750: (arg0: unknown, arg1: number) => unknown;
        };
    }
    const var4 = var3.method_3750(var1, var2);
    arg0.field_1998[arg0.field_1999++] = var4 ? 1 : 0;
};

// 780 obf: bootstrap.bfm._raa._bce
ClientScriptOpCode.field_1927.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._sk
        field_3540: { method_3043: (arg0: number) => void };
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    arg0.field_3540.method_3043(arg0.field_1998[--arg0.field_1999]);
};

// 780 obf: bootstrap.bfm._sfl._bce
ClientScriptOpCode.field_1990.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._sk
        field_3540: { method_3045: () => number };
    }
): void => {
    let var1 = arg0.field_3540.method_3045();
    if (var1 === undefined) {
        var1 = -1;
    }
    arg0.field_1998[arg0.field_1999++] = var1;
};
