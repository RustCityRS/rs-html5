import type { GameStateManager } from '../../GameStateManager';
import type { PlayerList } from '../../scene/PlayerList';
import type { TransmissionManager } from '../TransmissionManager';
import type { UID } from '../../logic/player/UID';
import type { PlayerEntity } from '../../scene/entities/PlayerEntity';
import type { UserDetails } from '../../login/UserDetails';
import type { Packet } from '../../../bytepacking/Packet';
import { CRC32 } from '../../../core/utils/CRC32';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { AttackOption } from '../../minimenu/AttackOption';

// 858 obf: bootstrap.bpt.a
let field_4729: {
    // 858 obf: bootstrap._cll
    getUserDetails: () =>
        | { method_1991: (arg0: number) => void }
        | { method_1999: (arg0: number) => void }
        | { method_2000: (arg0: unknown) => void }
        | UserDetails;
    // 858 obf: bootstrap._cod
    playerList: typeof PlayerList;
    // 858 obf: bootstrap._cof
    miniMenu: { field_2165: number; method_2660: (arg0: number, arg1: string | null, arg2: number, arg3: boolean) => void };
    // 858 obf: bootstrap._bxu
    field_1434: typeof GameStateManager;
    // 858 obf: bootstrap._cob
    transmissionManager: typeof TransmissionManager;

    // 858 obf: bootstrap._cle
    getUID$1: () => UID;

    // 858 obf: bootstrap._clo
    method_2421: (arg0: number, arg1: boolean) => PlayerEntity;

    // 858 obf: bootstrap._cls
    method_2667: (arg0: number) => void;
};

// 858 obf: bootstrap.bpt.b
// 858 obf: bootstrap.bpt
export class PlayerInfo {
    private constructor() {}

    // 858 obf: bootstrap.bpt._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cll
        getUserDetails: () =>
            | { method_1991: (arg0: number) => void }
            | { method_1999: (arg0: number) => void }
            | { method_2000: (arg0: unknown) => void }
            | UserDetails;
        // 858 obf: bootstrap._cod
        playerList: typeof PlayerList;
        // 858 obf: bootstrap._cof
        miniMenu: { field_2165: number; method_2660: (arg0: number, arg1: string | null, arg2: number, arg3: boolean) => void };
        // 858 obf: bootstrap._bxu
        field_1434: typeof GameStateManager;
        // 858 obf: bootstrap._cob
        transmissionManager: typeof TransmissionManager;

        // 858 obf: bootstrap._cle
        getUID$1: () => UID;

        // 858 obf: bootstrap._clo
        method_2421: (arg0: number, arg1: boolean) => PlayerEntity;

        // 858 obf: bootstrap._cls
        method_2667: (arg0: number) => void;
    }): void {
        field_4729 = arg0;
    }
}

// 858 obf: bootstrap.bih._fmo._bec
ServerProt.LAST_LOGIN_INFO.handler = (arg0, arg1): void => {
    const var1 = arg0.g4();
    const var2 = field_4729.getUserDetails();
    if (var2 !== undefined) {
        (var2 as typeof var2 & { method_1991: (arg0: number) => void }).method_1991(var1);
    }
};

// 858 obf: bootstrap.bih._ffm._bec
ServerProt.PLAYER_INFO.handler = (arg0, arg1): void => {
    field_4729.playerList.getPlayerInfo(arg0, arg1);
};

// 858 obf: bootstrap.bih._fhc._bec
ServerProt.SET_PLAYER_OP.handler = (arg0: Packet, arg1): void => {
    let var1 = arg0.g2_alt3();
    if (var1 == 65535) {
        var1 = -1;
    }
    const var2 = arg0.g1();
    const var3 = arg0.g1();
    let var4: string | null = arg0.gjstr();
    if (var2 >= 1 && var2 <= field_4729.miniMenu.field_2165) {
        if (var4 === 'null') {
            var4 = null;
        }
        field_4729.miniMenu.method_2660(var2, var4, var1, var3 === 0);
    }
};

// 858 obf: bootstrap.bih._fgp._bec
ServerProt.UPDATE_RUNENERGY.handler = (arg0, arg1): void => {
    field_4729.field_1434.getPlayerStats()!.setRunEnergy(arg0.g1());
    field_4729.transmissionManager.method_2390();
};

// 858 obf: bootstrap.bih._fgq._bec
ServerProt.UPDATE_RUNWEIGHT.handler = (arg0, arg1): void => {
    field_4729.field_1434.getPlayerStats()!.setRunWeight(arg0.g2s());
    field_4729.transmissionManager.method_2390();
};

// 858 obf: bootstrap.bih._fir._bec
ServerProt.UPDATE_UID192.handler = (arg0: Packet, arg1): void => {
    const var1 = CRC32.crc32(arg0, 0, 24);
    const var2 = arg0.g4s();
    if (var2 === var1) {
        arg0.pos -= 28;
        field_4729.getUID$1().setUID(arg0);
        arg0.pos += 4;
    }
};

// 858 obf: bootstrap.bih._fnp._bec
ServerProt.SET_TARGET.handler = (arg0, arg1): void => {
    const var1 = field_4729.getUserDetails();
    const var2 = arg0.g2s();
    if (var1 !== undefined) {
        (var1 as typeof var1 & { method_1999: (arg0: number) => void }).method_1999(var2);
    }
};

// 858 obf: bootstrap.bih._fnk._bec
ServerProt.REDUCE_ATTACK_PRIORITY.handler = (arg0, arg1): void => {
    const var1 = field_4729.getUserDetails();
    if (var1 !== undefined) {
        (var1 as typeof var1 & { method_2000: (arg0: { id: number } | undefined) => void }).method_2000(AttackOption.byId[arg0.g1()]);
    }
};

// 858 obf: bootstrap.bih._fpu._bec
ServerProt.PLAYER_SNAPSHOT.handler = (arg0, arg1): void => {
    let var1 = arg0.g1();
    var1 = -var1 - 2;
    const var2 = arg0.g1s();
    field_4729.method_2421(var1, true).method_1965(arg0, var2);
};

// 858 obf: bootstrap.bih._fpv._bec
ServerProt.CLEAR_PLAYER_SNAPSHOT.handler = (arg0, arg1): void => {
    let var1 = arg0.g1();
    var1 = -var1 - 2;
    field_4729.method_2667(var1);
};

// 858 obf: bootstrap.bih._fmw._bec
ServerProt.UPDATE_DOB.handler = (arg0, arg1): void => {
    const var1 = field_4729.getUserDetails();
    if (var1 !== undefined) {
        (var1 as typeof var1 & { setDOB: (arg0: number) => void }).setDOB(arg0.g3s());
        (var1 as typeof var1 & { setUnder13$0: (arg0: boolean) => void }).setUnder13$0(arg0.g1() === 1);
    }
};
