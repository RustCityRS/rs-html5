import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import { MapConstants } from '../../../constants/MapConstants';
import { MoveSpeed } from '../../../game/runetek5/movement/MoveSpeed';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ScreenSpace } from '../../../game/runetek5/scene/ScreenSpace';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { InterfaceCore } from './InterfaceCore';

// 858 obf: bootstrap.sg.a
let field_4422: {
    // 858 obf: bootstrap._cpt
    interfaceManager: { method_2424: () => { x: number; w: number; y: number; h: number } };

    // 858 obf: bootstrap._cll
    getUserDetails: () => unknown;
    // 858 obf: bootstrap._cnd
    connectionManager: {
        getConnection: () => ServerConnection;
    };
    // 858 obf: bootstrap._cpb
    mainLogicManager: typeof MainLogicManager;
};
// 858 obf: bootstrap.sg.j
const field_4423 = new Float32Array(3);
// 858 obf: bootstrap.sg.i
const field_4424 = new Float32Array(4);
// 858 obf: bootstrap.sg.c
const field_4425 = vec3.create();
// 858 obf: bootstrap.sg.b
const field_4426 = new CoordGrid();
// 858 obf: bootstrap.sg.k
const field_4427 = CoordFine();
// 858 obf: bootstrap.sg.g
// 858 obf: bootstrap.sg
export class Entities {
    // 858 obf: bootstrap.sg.d
    static readonly #method_3837 = InterfaceCore.method_1698;

    private constructor() {}

    // 858 obf: bootstrap.sg._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cpt
        interfaceManager: { method_2424: () => { x: number; w: number; y: number; h: number } };

        // 858 obf: bootstrap._cll
        getUserDetails: () => unknown;
        // 858 obf: bootstrap._cnd
        connectionManager: {
            getConnection: () => ServerConnection;
        };
        // 858 obf: bootstrap._cpb
        mainLogicManager: typeof MainLogicManager;
    }): void {
        field_4422 = arg0;
    }
}

// 858 obf: bootstrap.sg.h
const method_3838 = (arg0: ClientScriptState, arg1: { getWorld: () => unknown }, arg2: Float32Array): void => {
    arg2[1] += arg0.intStack[--arg0.intStackPointer];
    (
        ScreenSpace.method_2032 as ((arg0: typeof arg2, arg1: unknown, arg2_2: boolean) => ReturnType<typeof ScreenSpace.method_2032>) &
            typeof ScreenSpace.method_2032
    )(arg2, arg1.getWorld(), true);
    const var1 = field_4422.interfaceManager.method_2424();
    arg0.intStack[arg0.intStackPointer++] = var1.x + Math.floor(((arg2[0] + 1) * var1.w) / 2);
    arg0.intStack[arg0.intStackPointer++] = var1.y + Math.floor(((arg2[1] + 1) * var1.h) / 2);
    arg0.intStack[arg0.intStackPointer++] = Math.floor(arg2[2]);
};

// 858 obf: bootstrap.sg.m
const method_3839 = (
    arg0: ClientScriptState,
    arg1: {
        // 858 obf: bootstrap._fuw
        method_1102: () => { method_1128: (arg0: Float32Array) => void };

        // 858 obf: bootstrap._fuz
        method_1104: () => boolean;
    }
): void => {
    const var1 = arg1.method_1102();
    let var2 = false;
    field_4424[0] = field_4424[1] = field_4424[2] = field_4424[3] = 0;
    if (var1 !== null) {
        var2 = arg1.method_1104();
        if (var2) {
            var1.method_1128(field_4424);
        }
    }
    arg0.intStack[arg0.intStackPointer++] = var2 ? 1 : 0;
    arg0.intStack[arg0.intStackPointer++] = field_4424[0];
    arg0.intStack[arg0.intStackPointer++] = field_4424[1];
    arg0.intStack[arg0.intStackPointer++] = field_4424[2];
    arg0.intStack[arg0.intStackPointer++] = field_4424[3];
};

// 858 obf: bootstrap.bli._tiq._bcc
ClientScriptOpCode._get_entity_screen_position.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._sz
        field_1931: { getNode: () => { getWorldTranslation: () => Float32Array | number[] } };
    }
): void => {
    quat4.set(arg0.field_1931.getNode().getWorldTranslation(), field_4423);
    (
        method_3838 as ((
            arg0_2: typeof arg0,
            arg1: { getNode: () => { getWorldTranslation: () => unknown } },
            arg2: typeof field_4423
        ) => void) &
            typeof method_3838
    )(arg0, arg0.field_1931, field_4423);
};

// 858 obf: bootstrap.bli._tjd._bcc
ClientScriptOpCode._get_loc_screen_position.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._te
        field_1932: { getNode: () => { getWorldTranslation: () => Float32Array | number[] } };
    }
): void => {
    quat4.set(arg0.field_1932.getNode().getWorldTranslation(), field_4423);
    (
        method_3838 as ((
            arg0_2: typeof arg0,
            arg1: { getNode: () => { getWorldTranslation: () => unknown } },
            arg2: typeof field_4423
        ) => void) &
            typeof method_3838
    )(arg0, arg0.field_1932, field_4423);
};

// 858 obf: bootstrap.bli._tjf._bcc
ClientScriptOpCode._get_obj_screen_position.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ti
        field_1934: { getNode: () => { getWorldTranslation: () => Float32Array | number[] } };
    }
): void => {
    quat4.set(arg0.field_1934.getNode().getWorldTranslation(), field_4423);
    field_4423[0] += MapConstants.FINE_PER_TILE / 2;
    field_4423[2] += MapConstants.FINE_PER_TILE / 2;
    (
        method_3838 as ((
            arg0_2: typeof arg0,
            arg1: { getNode: () => { getWorldTranslation: () => unknown } },
            arg2: typeof field_4423
        ) => void) &
            typeof method_3838
    )(arg0, arg0.field_1934, field_4423);
};

// 858 obf: bootstrap.bli._tiv._bcc
ClientScriptOpCode._get_entity_overlay_height.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._sz
        field_1931: { getOverlayHeight: () => number };
    }
): void => {
    arg0.intStack[arg0.intStackPointer++] = arg0.field_1931.getOverlayHeight();
};

// 858 obf: bootstrap.bli._tjh._bcc
ClientScriptOpCode._get_loc_overlay_height.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._te
        field_1932: { getOverlayHeight: () => number };
    }
): void => {
    arg0.intStack[arg0.intStackPointer++] = arg0.field_1932.getOverlayHeight();
};

// 858 obf: bootstrap.bli._tji._bcc
ClientScriptOpCode._get_obj_overlay_height.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ti
        field_1934: { getOverlayHeight: () => number };
    }
): void => {
    arg0.intStack[arg0.intStackPointer++] = arg0.field_1934.getOverlayHeight();
};

// 858 obf: bootstrap.bli._tjm._bcc
ClientScriptOpCode._get_entity_bounding_box.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._sz
        field_1931: unknown;
    }
): void => {
    method_3839(
        arg0,
        arg0.field_1931 as {
            // 858 obf: bootstrap._fuw
            method_1102: () => { method_1128: (arg0: Float32Array) => void };

            // 858 obf: bootstrap._fuz
            method_1104: () => boolean;
        }
    );
};

// 858 obf: bootstrap.bli._tjj._bcc
ClientScriptOpCode._get_loc_bounding_box.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._te
        field_1932: unknown;
    }
): void => {
    method_3839(
        arg0,
        arg0.field_1932 as {
            // 858 obf: bootstrap._fuw
            method_1102: () => { method_1128: (arg0: Float32Array) => void };

            // 858 obf: bootstrap._fuz
            method_1104: () => boolean;
        }
    );
};

// 858 obf: bootstrap.bli._tjk._bcc
ClientScriptOpCode._get_obj_bounding_box.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._ti
        field_1934: unknown;
    }
): void => {
    method_3839(
        arg0,
        arg0.field_1934 as {
            // 858 obf: bootstrap._fuw
            method_1102: () => { method_1128: (arg0: Float32Array) => void };

            // 858 obf: bootstrap._fuz
            method_1104: () => boolean;
        }
    );
};

// 858 obf: bootstrap.bli._tja._bcc
ClientScriptOpCode._is_targeted_entity.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._sz
        field_1931: { getParentLayer$0: () => unknown };
    }
): void => {
    let var1 = 0;
    const var2 = field_4422.getUserDetails();
    if (var2 !== undefined) {
        var1 = (var2 as typeof var2 & { method_1975: () => unknown }).method_1975() === arg0.field_1931.getParentLayer$0() ? 1 : 0;
    }
    arg0.intStack[arg0.intStackPointer++] = var1;
};

// 858 obf: bootstrap.bli._tik._bcc
ClientScriptOpCode._get_entity_say.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._sz
        field_1931: { method_1880: () => { method_909: () => string } };
    }
): void => {
    const var1 = arg0.field_1931.method_1880();
    if (var1 === undefined) {
        arg0.objectStack[arg0.objectStackPointer++] = '';
    } else {
        arg0.objectStack[arg0.objectStackPointer++] = var1.method_909();
    }
};

// 858 obf: bootstrap.bli._tim._bcc
ClientScriptOpCode._get_displayname_withextras.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._sz
        field_1931: { method_1864: (arg0: boolean) => string };
    }
): void => {
    arg0.objectStack[arg0.objectStackPointer++] = arg0.field_1931.method_1864(true);
};

// 858 obf: bootstrap.bli._tpn._bcc
ClientScriptOpCode._movescripted.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    if (arg0.intStack[arg0.intStackPointer + 1] === -1) {
        throw new Error('975 ');
    }
    const var2 = new CoordGrid(arg0.intStack[arg0.intStackPointer + 1]);
    if (var1 !== MoveSpeed.field_1492 && var1 !== MoveSpeed.WALK && var1 !== MoveSpeed.field_1493) {
        throw new Error('976 ' + var1);
    }
    const var3 = field_4422.connectionManager.getConnection();
    const var4 = var3.createGameMessage(ClientProt.MOVE_SCRIPTED);
    var4.packet.p1_alt2(var1);
    var4.packet.p2_alt2(var2.z);
    var4.packet.p2_alt1(var2.x);
    var3.sendClientMessage(var4);
};
// 858 obf: bootstrap.sg.e
const field_4429 = 0.35;

// 858 obf: bootstrap.bli._tpm._bcc
ClientScriptOpCode._getgridcoordrelativetocamera.execute = (arg0: ClientScriptState) => {
    let var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = var1 > 0;
    var1 = Math.abs(var1);
    const var3 = field_4422.mainLogicManager.method_2343();
    if (var3.method_2271() === undefined) {
        arg0.intStack[arg0.intStackPointer++] = -1;
        return;
    }
    if (field_4422.getUserDetails() !== undefined) {
        const var4 = (field_4422.getUserDetails() as { getPlayer: () => unknown }).getPlayer();
        if (var4 !== undefined) {
            (var4 as typeof var4 & { method_1902: (arg0: CoordFine) => void }).method_1902(field_4427);
            if (field_4427.field_851[0] % MapConstants.FINE_PER_TILE === 0 && field_4427.field_851[2] % MapConstants.FINE_PER_TILE === 0) {
                arg0.intStack[arg0.intStackPointer++] = -1;
                return;
            }
            (var4 as typeof var4 & { method_1900: (arg0: CoordGrid) => void }).method_1900(field_4426);
            var3.getViewMatrix(field_4425);
            const var5 = field_4425[0];
            const var6 = field_4425[2];
            let var7 = Math.acos(var5 * Math.sqrt(var5 * var5 + var6 * var6));
            if (var6 < 0) {
                var7 = Math.PI - var7 + Math.PI;
            }
            let var8 = -Math.sin(var7) * var1;
            let var9 = Math.cos(var7) * var1;
            let var10 = Math.round(var8);
            let var11 = Math.round(var9);
            var8 = Math.abs(var8);
            var9 = Math.abs(var9);
            if (var8 > 0 && var9 > 0) {
                const var12 = var8 > var9 ? var9 / var8 : var8 / var9;
                if (var12 > field_4429) {
                    var10 = var10 > 0 ? var1 : -var1;
                    var11 = var11 > 0 ? var1 : -var1;
                } else if (var8 > var9) {
                    var11 = 0;
                } else if (var8 < var9) {
                    var10 = 0;
                }
            }
            if (var2) {
                field_4426.x += var10;
                field_4426.z += var11;
            } else {
                field_4426.x -= var10;
                field_4426.z -= var11;
            }
            arg0.intStack[arg0.intStackPointer++] = field_4426.pack();
        }
    }
};
