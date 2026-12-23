// 858 bootstrap.ty (module 667)
import type { ClanSettings } from './ClanSettings';
import type { Packet, PacketLong } from '../../../bytepacking/Packet';

const j = 1;
const q = 2;
const h = 3;
const a = 4;
const e = 5;
const c = 6;
const i = 7;
const n = 8;
const m = 9;
const o = 10;
const g = 11;
const k = 12;
const d = 13;
const b = 14;
interface SettingsUpdate {
    decode(packet: Packet): void;
    apply(settings: ClanSettings): void;
}

export class ClanSettingsDelta {
    private updates: SettingsUpdate[];
    private expectedRevision: number;

    constructor(packet: Packet) {
        this.decode(packet);
    }

    applyToClanSettings(N: ClanSettings) {
        if (N.getRevision() !== this.expectedRevision) {
            throw new Error();
        }
        for (let M = 0; M < this.updates.length; M++) {
            this.updates[M].apply(N);
        }
        N.member8409();
    }

    private decode(packet: Packet) {
        let O: SettingsUpdate;

        packet.g8();
        this.expectedRevision = packet.g4();
        this.updates = [];
        let M = packet.g1();
        while (M !== 0) {
            if (M === h) {
                O = new ClanSettingsDeltaPartAddBanned();
            } else if (M === j) {
                O = new ClanSettingsDeltaPartAddMemberV1();
            } else if (M === d) {
                O = new ClanSettingsDeltaPartAddMemberV2();
            } else if (M === a) {
                O = new ClanSettingsDeltaPartUpdateBaseSettings();
            } else if (M === c) {
                O = new ClanSettingsDeltaPartDeleteBanned();
            } else if (M === e) {
                O = new ClanSettingsDeltaPartDeleteMember();
            } else if (M === q) {
                O = new ClanSettingsDeltaPartSetMemberRank();
            } else if (M === i) {
                O = new ClanSettingsDeltaPartSetMemberExtraInfo();
            } else if (M === b) {
                O = new ClanSettingsDeltaPartSetMemberMuted();
            } else if (M === n) {
                O = new ClanSettingsDeltaPartSetExtraSettingInt();
            } else if (M === m) {
                O = new ClanSettingsDeltaPartSetExtraSettingLong();
            } else if (M === o) {
                O = new ClanSettingsDeltaPartSetExtraSettingString();
            } else if (M === g) {
                O = new ClanSettingsDeltaPartSetExtraSettingVarbit();
            } else if (M === k) {
                O = new ClanSettingsDeltaPartSetClanName();
            } else {
                throw new Error();
            }
            O.decode(packet);
            this.updates.push(O);
            M = packet.g1();
        }
    }
}

class ClanSettingsDeltaPartAddMemberV1 {
    member9744: string | undefined;

    constructor() {}

    decode(packet: Packet) {
        if (packet.g1() !== 255) {
            throw new Error();
        }
        this.member9744 = packet.gjstr();
        if (this.member9744 === '') {
            this.member9744 = undefined;
        }
    }

    apply(M: ClanSettings) {
        M.member8430(this.member9744, 0);
    }
}

class ClanSettingsDeltaPartAddMemberV2 {
    member9744: string | undefined;
    member9745: number;

    constructor() {}

    decode(packet: Packet) {
        if (packet.g1() !== 255) {
            throw new Error();
        }
        this.member9744 = packet.gjstr();
        if (this.member9744 === '') {
            this.member9744 = undefined;
        }
        this.member9745 = packet.g2();
    }

    apply(M: ClanSettings) {
        M.member8430(this.member9744, this.member9745);
    }
}

class ClanSettingsDeltaPartDeleteMember {
    member8319: number;

    constructor() {}

    decode(packet: Packet) {
        this.member8319 = packet.g2();
    }

    apply(M: ClanSettings) {
        M.member8431(this.member8319);
    }
}

class ClanSettingsDeltaPartSetMemberRank {
    member8319: number;
    member9746: number;

    constructor() {}

    decode(packet: Packet) {
        this.member8319 = packet.g2();
        this.member9746 = packet.g1s();
    }

    apply(M: ClanSettings) {
        M.member8434(this.member8319, this.member9746);
    }
}

class ClanSettingsDeltaPartSetMemberExtraInfo {
    member8319: number;
    member9747: number;
    member9748: number;
    member9749: number;

    constructor() {}

    decode(packet: Packet) {
        this.member8319 = packet.g2();
        this.member9747 = packet.g4();
        this.member9748 = packet.g1();
        this.member9749 = packet.g1();
    }

    apply(M: ClanSettings) {
        M.member8435(this.member8319, this.member9747, this.member9748, this.member9749);
    }
}

class ClanSettingsDeltaPartSetMemberMuted {
    member8319: number;
    member9740: boolean;

    constructor() {}

    decode(packet: Packet) {
        this.member8319 = packet.g2();
        this.member9740 = packet.g1() === 1;
    }

    apply(M: ClanSettings) {
        M.member8436(this.member8319, this.member9740);
    }
}

class ClanSettingsDeltaPartAddBanned {
    member9750: string | undefined;

    constructor() {}

    decode(packet: Packet) {
        if (packet.g1() !== 255) {
            throw new Error();
        }
        this.member9750 = packet.gjstr();
        if (this.member9750 === '') {
            this.member9750 = undefined;
        }
    }

    apply(M: ClanSettings) {
        M.member8432(this.member9750);
    }
}

class ClanSettingsDeltaPartDeleteBanned {
    member8319: number;

    constructor() {}

    decode(packet: Packet) {
        this.member8319 = packet.g2();
    }

    apply(M: ClanSettings) {
        M.member8433(this.member8319);
    }
}

class ClanSettingsDeltaPartSetClanName {
    member2790: string;
    member8437: number;

    constructor() {}

    decode(packet: Packet) {
        this.member2790 = packet.gjstr();
        this.member8437 = packet.g4();
    }

    apply(M: ClanSettings) {
        M.member8438(this.member2790, this.member8437);
    }
}

class ClanSettingsDeltaPartUpdateBaseSettings {
    member9751: boolean;
    member9752: number;
    member9753: number;
    member9754: number;
    member9755: number;

    constructor() {}

    decode(packet: Packet) {
        this.member9751 = packet.g1() === 1;
        this.member9752 = packet.g1s();
        this.member9753 = packet.g1s();
        this.member9754 = packet.g1s();
        this.member9755 = packet.g1s();
    }

    apply(M: ClanSettings) {
        M.member8439(this.member9751, this.member9752, this.member9753, this.member9754, this.member9755);
    }
}

class ClanSettingsDeltaPartSetExtraSettingInt {
    id: number;
    value: number;

    constructor() {}

    decode(packet: Packet) {
        this.id = packet.g4();
        this.value = packet.g4();
    }

    apply(M: ClanSettings) {
        M.member8440(this.id, this.value);
    }
}

class ClanSettingsDeltaPartSetExtraSettingVarbit {
    id: number;
    value: number;
    member9748: number;
    member9749: number;

    constructor() {}

    decode(packet: Packet) {
        this.id = packet.g4();
        this.value = packet.g4();
        this.member9748 = packet.g1();
        this.member9749 = packet.g1();
    }

    apply(M: ClanSettings) {
        M.member8441(this.id, this.value, this.member9748, this.member9749);
    }
}

class ClanSettingsDeltaPartSetExtraSettingLong {
    id: number;
    value: PacketLong;

    constructor() {}

    decode(packet: Packet) {
        this.id = packet.g4();
        this.value = packet.g8();
    }

    apply(M: ClanSettings) {
        M.member8440(this.id, this.value);
    }
}

class ClanSettingsDeltaPartSetExtraSettingString {
    id: number;
    value: string;

    constructor() {}

    decode(packet: Packet) {
        this.id = packet.g4();
        this.value = packet.gjstr();
    }

    apply(M: ClanSettings) {
        M.member8440(this.id, this.value);
    }
}
