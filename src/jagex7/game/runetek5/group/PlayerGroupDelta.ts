// 858 bootstrap.mz (module 507)
import type { PlayerGroup, PlayerGroupResourceProvider } from './PlayerGroup';
import type { Packet, PacketLong } from '../../../bytepacking/Packet';
import { PlayerGroupMember } from './PlayerGroupMember';
import { PlayerGroupBanned } from './PlayerGroupBanned';

const ADD_MEMBER = 1;
const DELETE_MEMBER = 2;
const ADD_BANNED = 3;
const DELETE_BANNED = 4;
const SET_MEMBER_RANK = 5;
const SET_MEMBER_ONLINE = 6;
const SET_MEMBER_OFFLINE = 7;
const SET_MEMBER_READY = 8;
const SET_GAME_LOADING = 9;
const START_GAME = 10;
const UPDATE_MEMBER = 11;
const SET_VAR_VALUE = 12;
const SET_VARBIT_VALUE = 13;
const SET_MEMBER_TEAM = 14;

interface GroupUpdate {
    decode(packet: Packet, types: PlayerGroupResourceProvider): void;
    apply(group: PlayerGroup): void;
}

class AddMember {
    member2996: PlayerGroupMember;

    decode(packet: Packet, N: PlayerGroupResourceProvider) {
        if (packet.g1() !== 255) {
            throw new Error('967 ');
        }
        this.member2996 = new PlayerGroupMember(packet, N);
    }

    apply(M: PlayerGroup) {
        M.addMember(this.member2996);
    }
}

class RemoveMember {
    member8319: number;

    decode(packet: Packet) {
        this.member8319 = packet.g2();
    }

    apply(M: PlayerGroup) {
        M.removeMember(this.member8319);
    }
}

class AddBanned {
    member8320: PlayerGroupBanned;

    decode(packet: Packet) {
        if (packet.g1() !== 255) {
            throw new Error('968 ');
        }
        this.member8320 = new PlayerGroupBanned(packet);
    }

    apply(M: PlayerGroup) {
        M.addBanned(this.member8320);
    }
}

class RemoveBanned {
    member8319: number;

    decode(packet: Packet) {
        this.member8319 = packet.g2();
    }

    apply(M: PlayerGroup) {
        M.removeBanned(this.member8319);
    }
}

class SetMemberRank {
    member8319: number;
    member8321: number;

    decode(packet: Packet) {
        this.member8319 = packet.g2();
        this.member8321 = packet.g1();
    }

    apply(M: PlayerGroup) {
        M.setMemberRank(this.member8319, this.member8321);
    }
}

class SetMemberOnline {
    member8319: number;
    worldId: number;

    decode(packet: Packet) {
        this.member8319 = packet.g2();
        this.worldId = packet.g2();
    }

    apply(M: PlayerGroup) {
        M.setMemberOnline(this.member8319, this.worldId);
    }
}

class SetMemberOffline {
    member8319: number;

    decode(packet: Packet) {
        this.member8319 = packet.g2();
    }

    apply(M: PlayerGroup) {
        M.setMemberOffline(this.member8319);
    }
}

class SetMemberReady {
    member8319: number;
    ready: boolean;

    decode(packet: Packet) {
        this.member8319 = packet.g2();
        this.ready = packet.g1() === 1;
    }

    apply(M: PlayerGroup) {
        M.setMemberReady(this.member8319, this.ready);
    }
}

class SetMemberTeam {
    member8319: number;
    team: number;

    decode(packet: Packet) {
        this.member8319 = packet.g2();
        this.team = packet.g1();
    }

    apply(M: PlayerGroup) {
        M.setMemberTeam(this.member8319, this.team);
    }
}

class SetGameLoading {
    decode() {}

    apply(M: PlayerGroup) {
        M.setGameLoading();
    }
}

class StartGame {
    decode() {}

    apply(M: PlayerGroup) {
        M.startGame();
    }
}

class UpdateMember {
    member8319: number;
    member2996: PlayerGroupMember;

    decode(packet: Packet, N: PlayerGroupResourceProvider) {
        this.member8319 = packet.g2();
        this.member2996 = new PlayerGroupMember(packet, N);
    }

    apply(M: PlayerGroup) {
        M.updateMember(this.member8319, this.member2996);
    }
}

class SetVarValue {
    member8323: { id: number; value: number | string | PacketLong } | undefined;

    constructor(private readonly types: PlayerGroupResourceProvider) {}

    decode(packet: Packet) {
        const pos = packet.getPos();
        if (packet.g2() !== 65535) {
            packet.setPos(pos);
            this.member8323 = this.types.getVarPlayerGroupTypeList().decodeValue(packet);
        } else {
            this.member8323 = undefined;
        }
    }

    apply(M: PlayerGroup) {
        if (this.member8323 === undefined) {
            return;
        }
        M.getVariables().setVarValue(this.types.getVarPlayerGroupTypeList().list(this.member8323.id), this.member8323.value);
    }
}

class SetVarBitValue {
    member8324: number;
    member8325: number;

    constructor(private readonly types: PlayerGroupResourceProvider) {}

    decode(packet: Packet) {
        const M = packet.g2();
        if (M !== 65535) {
            this.member8324 = M;
            this.member8325 = packet.g4();
        } else {
            this.member8324 = -1;
            this.member8325 = 0;
        }
    }

    apply(M: PlayerGroup) {
        if (this.member8324 !== -1) {
            M.getVariables().setVarBitValue(this.types.getVarBitTypeList().list(this.member8324), this.member8325);
        }
    }
}

export class PlayerGroupDelta {
    private revision: number = -1;
    private updates: GroupUpdate[];

    constructor(packet: Packet, types: PlayerGroupResourceProvider) {
        this.decode(packet, types);
    }

    getRevision() {
        return this.revision;
    }

    member8317(N: PlayerGroup) {
        if (N.getRevision() !== this.revision) {
            throw new Error('966 ');
        }
        for (let M = 0; M < this.updates.length; M++) {
            this.updates[M].apply(N);
        }
        N.incrementRevision();
    }

    member8318() {
        return this.updates.length > 0;
    }

    private decode(packet: Packet, P: PlayerGroupResourceProvider) {
        let M: GroupUpdate;

        packet.g8();
        this.revision = packet.g4();
        let Q = packet.g1();
        this.updates = new Array();
        while (Q !== 0) {
            if (Q === ADD_MEMBER) {
                M = new AddMember();
            } else if (Q === DELETE_MEMBER) {
                M = new RemoveMember();
            } else if (Q === ADD_BANNED) {
                M = new AddBanned();
            } else if (Q === DELETE_BANNED) {
                M = new RemoveBanned();
            } else if (Q === SET_MEMBER_RANK) {
                M = new SetMemberRank();
            } else if (Q === SET_MEMBER_ONLINE) {
                M = new SetMemberOnline();
            } else if (Q === SET_MEMBER_OFFLINE) {
                M = new SetMemberOffline();
            } else if (Q === SET_MEMBER_READY) {
                M = new SetMemberReady();
            } else if (Q === SET_GAME_LOADING) {
                M = new SetGameLoading();
            } else if (Q === START_GAME) {
                M = new StartGame();
            } else if (Q === UPDATE_MEMBER) {
                M = new UpdateMember();
            } else if (Q === SET_VAR_VALUE) {
                M = new SetVarValue(P);
            } else if (Q === SET_VARBIT_VALUE) {
                M = new SetVarBitValue(P);
            } else if (Q === SET_MEMBER_TEAM) {
                M = new SetMemberTeam();
            } else {
                throw new Error();
            }
            M.decode(packet, P);
            this.updates.push(M);
            Q = packet.g1();
        }
    }
}
