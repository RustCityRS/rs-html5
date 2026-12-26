import type { Camera } from '../../../game/runetek5/camera/Camera';
import type { DelayedStateChange } from '../../logic/DelayedStateChange';
import type { TransmissionManager } from '../TransmissionManager';
import type { Client } from '../../../../Client';
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { CameraHelpers } from '../../../game/runetek5/camera/CameraHelpers';
import { OldShake } from '../../../game/runetek5/camera/effects/OldShake';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { quat4 } from '../../../glMatrix/quat4';

// 858 obf: bootstrap.ua.d
const field_4960 = quat4.create();
// 858 obf: bootstrap.ua.c
const field_4961 = new Float64Array(3);
// 858 obf: bootstrap.ua.a
let field_4962: {
    // 858 obf: bootstrap._cpb
    mainLogicManager: {
        method_2341: () =>
            | { method_1457: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
            | { method_2298: (arg0: Float64Array) => void }
            | { method_916: (arg0: Float64Array) => void };
        method_2344: (arg0: boolean) => void;
        method_1927: (arg0: unknown) => void;
        method_2342: () =>
            | { method_2248: (arg0: Float32Array) => void }
            | { moveTo: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: Float64Array) => void }
            | { lookAt: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: Float64Array) => void }
            | { ready: () => unknown }
            | { method_2329: (arg0: unknown, arg1: unknown) => void }
            | { method_2277: (arg0: unknown) => void };
        getWorldOrigin: () => { x: number; z: number };
        method_2352: (arg0: number, arg1: number) => number;
        method_2340: () => unknown;
        method_2343: () => { method_916: (arg0: Float64Array) => void } | { method_2298: (arg0: Float64Array) => void };
        method_2346: () => void;
        method_1030: (arg0: boolean) => void;
    };
    // 858 obf: bootstrap._cob
    transmissionManager: typeof TransmissionManager;
    // 858 obf: bootstrap._bxu
    field_1434: { getGraphicsDefaults: () => { method_1926: () => unknown }; method_1634: () => unknown };
    // 858 obf: bootstrap._cny
    delayedStateChange: typeof DelayedStateChange;

    // 858 obf: bootstrap._cll
    getUserDetails: () => { getPlayer: () => unknown };
};

// 858 obf: bootstrap.ua.b
// 858 obf: bootstrap.ua
export class Camera__ {
    private constructor() {}

    // 858 obf: bootstrap.ua._bf
    static method_7(arg0: typeof Client): void {
        field_4962 = arg0 as {
            // 858 obf: bootstrap._cpb
            mainLogicManager: {
                method_2341: () => Camera;
                method_2344: (arg0: boolean) => void;
                method_1927: (arg0: unknown) => void;
                method_2342: () => Camera;
                getWorldOrigin: () => { x: number; z: number };
                method_2352: (arg0: number, arg1: number) => number;
                method_2340: () => unknown;
                method_2343: () => Camera;
                method_2346: () => void;
                method_1030: (arg0: boolean) => void;
            };
            // 858 obf: bootstrap._cob
            transmissionManager: typeof TransmissionManager;
            // 858 obf: bootstrap._bxu
            field_1434: { getGraphicsDefaults: () => { method_1926: () => unknown }; method_1634: () => unknown };
            // 858 obf: bootstrap._cny
            delayedStateChange: typeof DelayedStateChange;

            // 858 obf: bootstrap._cll
            getUserDetails: () => { getPlayer: () => unknown };
        };
    }
}

// 858 obf: bootstrap.bih._ffj._bec
ServerProt.CAMERA_UPDATE.handler = (arg0, arg1): void => {
    (
        field_4962.mainLogicManager.method_2341() as (
            | { method_1457: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
            | { method_2298: (arg0: Float64Array) => void }
            | { method_916: (arg0: Float64Array) => void }
        ) & {
            method_1457: (
                arg0: unknown,
                arg1: unknown,
                arg2: {
                    // 858 obf: bootstrap._cpb
                    mainLogicManager: {
                        method_2341: () =>
                            | { method_1457: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                            | { method_2298: (arg0: Float64Array) => void }
                            | { method_916: (arg0: Float64Array) => void };
                        method_2344: (arg0: boolean) => void;
                        method_1927: (arg0: unknown) => void;
                        method_2342: () =>
                            | { method_2248: (arg0: Float32Array) => void }
                            | {
                                  moveTo: (
                                      arg0: number,
                                      arg1: number,
                                      arg2: number,
                                      arg3: number,
                                      arg4: number,
                                      arg5: boolean,
                                      arg6: Float64Array
                                  ) => void;
                              }
                            | {
                                  lookAt: (
                                      arg0: number,
                                      arg1: number,
                                      arg2: number,
                                      arg3: number,
                                      arg4: number,
                                      arg5: boolean,
                                      arg6: Float64Array
                                  ) => void;
                              }
                            | { ready: () => unknown }
                            | { method_2329: (arg0: unknown, arg1: unknown) => void }
                            | { method_2277: (arg0: unknown) => void };
                        getWorldOrigin: () => { x: number; z: number };
                        method_2352: (arg0: number, arg1: number) => number;
                        method_2340: () => unknown;
                        method_2343: () => { method_916: (arg0: Float64Array) => void } | { method_2298: (arg0: Float64Array) => void };
                        method_2346: () => void;
                        method_1030: (arg0: boolean) => void;
                    };
                    // 858 obf: bootstrap._cob
                    transmissionManager: typeof TransmissionManager;
                    // 858 obf: bootstrap._bxu
                    field_1434: { getGraphicsDefaults: () => { method_1926: () => unknown }; method_1634: () => unknown };
                    // 858 obf: bootstrap._cny
                    delayedStateChange: typeof DelayedStateChange;

                    // 858 obf: bootstrap._cll
                    getUserDetails: () => { getPlayer: () => unknown };
                }
            ) => void;
        }
    ).method_1457(arg0, arg1, field_4962);
    field_4962.transmissionManager.method_2402();
};

// 858 obf: bootstrap.bih._ffk._bec
ServerProt.CAM2_ENABLE.handler = (arg0, arg1): void => {
    const var1 = arg0.g1() === 1;
    field_4962.mainLogicManager.method_2344(var1);
};

// 858 obf: bootstrap.bih._fii._bec
ServerProt.CAM_RESET.handler = (arg0, arg1): void => {
    field_4962.mainLogicManager.method_1927(field_4962.field_1434.getGraphicsDefaults().method_1926());
    field_4962.delayedStateChange.incrementVerifyID();
};

// 858 obf: bootstrap.bih._fij._bec
ServerProt.CAM_FORCEANGLE.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g2_alt2();
    const var2 = arg0.g2_alt2();
    CameraHelpers.method_1389(var2, var1, 0, field_4960);
    (field_4962.mainLogicManager.method_2342() as { method_2248: (arg0: Float32Array<ArrayBuffer>) => void }).method_2248(field_4960);
    field_4962.delayedStateChange.incrementVerifyID();
};

// 858 obf: bootstrap.bih._fie._bec
ServerProt.CAM_MOVETO.handler = (arg0: Packet, arg1) => {
    const var1 = field_4962.mainLogicManager.getWorldOrigin();
    const var2 = arg0.g1_alt2();
    const var3 = (arg0.g1_alt2() + var1.x) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    const var4 = (arg0.g1() + var1.z) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    let var5 = arg0.g2_alt3() << MapConstants.TILE_BITS_SCALE;
    const var6 = arg0.g1_alt2();
    const var7 = field_4962.mainLogicManager.method_2352(var3, var4);
    if (var7 === -1) {
        return true;
    }
    var5 += var7;
    const var8 = field_4962.mainLogicManager.method_2340();
    (
        field_4962.mainLogicManager.method_2343() as (
            { method_916: (arg0: Float64Array) => void } | { method_2298: (arg0: Float64Array) => void }
        ) & {
            method_916: (arg0: Float64Array<ArrayBuffer>) => void;
        }
    ).method_916(field_4961);
    if (var8) {
        field_4962.mainLogicManager.method_2344(false);
    }
    (
        field_4962.mainLogicManager.method_2342() as {
            moveTo: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: boolean,
                arg6: Float64Array<ArrayBuffer>
            ) => void;
        }
    ).moveTo(var3, var4, var5, var2, var6, true, field_4961);
    if (var8) {
        (
            field_4962.mainLogicManager.method_2341() as (
                | { method_1457: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                | { method_2298: (arg0: Float64Array) => void }
                | { method_916: (arg0: Float64Array) => void }
            ) & { method_2298: (arg0: Float64Array<ArrayBuffer>) => void }
        ).method_2298(field_4961);
        (
            field_4962.mainLogicManager.method_2342() as {
                lookAt: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: boolean,
                    arg6: Float64Array<ArrayBuffer>
                ) => void;
            }
        ).lookAt(field_4961[0], field_4961[2], field_4961[1], var2, CameraHelpers.field_1418, true, field_4961);
    }
    field_4962.delayedStateChange.incrementVerifyID();
};

// 858 obf: bootstrap.bih._fif._bec
ServerProt.CAM_LOOKAT.handler = (arg0: Packet, arg1) => {
    const var1 = field_4962.mainLogicManager.getWorldOrigin();
    let var2 = arg0.g2() << MapConstants.TILE_BITS_SCALE;
    const var3 = (arg0.g1_alt2() + var1.x) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    const var4 = arg0.g1_alt2();
    const var5 = (arg0.g1_alt2() + var1.z) * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
    const var6 = arg0.g1_alt3();
    const var7 = field_4962.mainLogicManager.method_2352(var3, var5);
    if (var7 === -1) {
        return true;
    }
    var2 += var7;
    const var8 = field_4962.mainLogicManager.method_2340();
    (
        field_4962.mainLogicManager.method_2343() as (
            { method_916: (arg0: Float64Array) => void } | { method_2298: (arg0: Float64Array) => void }
        ) & {
            method_2298: (arg0: Float64Array<ArrayBuffer>) => void;
        }
    ).method_2298(field_4961);
    if (var8) {
        field_4962.mainLogicManager.method_2344(false);
    }
    (
        field_4962.mainLogicManager.method_2342() as {
            lookAt: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: boolean,
                arg6: Float64Array<ArrayBuffer>
            ) => void;
        }
    ).lookAt(var3, var5, var2, var4, var6, true, field_4961);
    if (var8) {
        (
            field_4962.mainLogicManager.method_2341() as (
                | { method_1457: (arg0: unknown, arg1: unknown, arg2: unknown) => void }
                | { method_2298: (arg0: Float64Array) => void }
                | { method_916: (arg0: Float64Array) => void }
            ) & { method_916: (arg0: Float64Array<ArrayBuffer>) => void }
        ).method_916(field_4961);
        (
            field_4962.mainLogicManager.method_2342() as {
                moveTo: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: boolean,
                    arg6: Float64Array<ArrayBuffer>
                ) => void;
            }
        ).moveTo(field_4961[0], field_4961[2], field_4961[1], var4, CameraHelpers.field_1418, true, field_4961);
    }
    field_4962.delayedStateChange.incrementVerifyID();
};

// 858 obf: bootstrap.bih._fjd._bec
ServerProt.CAM_SMOOTHRESET.handler = (arg0, arg1) => {
    if (field_4962.field_1434.getGraphicsDefaults().method_1926()) {
        field_4962.mainLogicManager.method_2346();
    } else {
        if (!(field_4962.mainLogicManager.method_2342() as { ready: () => unknown }).ready()) {
            return;
        }
        (field_4962.mainLogicManager.method_2342() as { method_2329: (arg0: unknown, arg1: unknown) => void }).method_2329(
            field_4962.getUserDetails().getPlayer(),
            field_4962.field_1434.method_1634()
        );
    }
    field_4962.delayedStateChange.incrementVerifyID();
};

// 858 obf: bootstrap.bih._fih._bec
ServerProt.CAM_SHAKE.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g2();
    const var2 = arg0.g1();
    const var3 = arg0.g1_alt2();
    const var4 = arg0.g1_alt1();
    const var5 = arg0.g1_alt1();
    const var6 = {
        field_938: var3,
        random: var2,
        field_1399: var4,
        field_1964: var5,
        position: var1
    };
    const var7 = new OldShake(var6);
    (field_4962.mainLogicManager.method_2342() as { method_2277: (arg0: unknown) => void }).method_2277(var7);
    field_4962.delayedStateChange.incrementVerifyID();
};

// 858 obf: bootstrap.bih._fik._bec
ServerProt.CAM_REMOVEROOF.handler = (arg0, arg1): void => {
    const var1 = arg0.g4();
    field_4962.mainLogicManager.method_1030(var1 !== -1);
    field_4962.delayedStateChange.incrementVerifyID();
};
