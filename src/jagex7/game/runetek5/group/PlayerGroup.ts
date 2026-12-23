// 858 bootstrap.bej (module 506)
import type { VarTypeList } from '../config/vartype/VarTypeList';
import type { VarBitTypeList } from '../config/vartype/bit/VarBitTypeList';
import type { SkillDefaults } from '../config/defaults/SkillDefaults';
import type { Packet } from '../../../bytepacking/Packet';
import { PlayerGroupMemberStatus } from './PlayerGroupMemberStatus';
import { PlayerGroupMember } from './PlayerGroupMember';
import { PlayerGroupBanned } from './PlayerGroupBanned';
import { VarContainerSparse } from '../config/vartype/VarContainerSparse';

const b = 1;
const c = 1 << 0;

export interface PlayerGroupResourceProvider {
    getVarPlayerTypeList(): VarTypeList;
    getVarPlayerGroupTypeList(): VarTypeList;
    getVarBitTypeList(): VarBitTypeList;
    getSkillDefaults(): SkillDefaults;
}

export class PlayerGroup {
    private creationTime: number;
    private displayName: string;
    private membersOnly: boolean;
    private maxSize: number;
    private variables: VarContainerSparse;
    private members: PlayerGroupMember[];
    private banned: PlayerGroupBanned[];
    private ownerIndex: number = -1;
    private revision: number;

    constructor() {}

    member8293() {
        return this.creationTime;
    }

    getDisplayName() {
        return this.displayName;
    }

    member2955() {
        return this.membersOnly;
    }

    member8294() {
        return this.maxSize;
    }

    member8295() {
        return this.variables;
    }

    member8296() {
        return this.members;
    }

    member8297() {
        return this.banned;
    }

    member8298() {
        return this.ownerIndex;
    }

    member8299() {
        return this.revision;
    }

    member8300() {
        this.revision++;
    }

    member8301() {
        if (this.members.length === 0) {
            return PlayerGroupMemberStatus.member8289;
        }
        const status = this.members[0].getStatus();
        if (status === PlayerGroupMemberStatus.member8291 || status === PlayerGroupMemberStatus.member8292) {
            return status;
        } else {
            for (let u = 0; u < this.members.length; u++) {
                const v = this.members[u];
                if (v.getStatus() === PlayerGroupMemberStatus.member8289) {
                    return PlayerGroupMemberStatus.member8289;
                }
            }
            return PlayerGroupMemberStatus.member8290;
        }
    }

    member8302(u: number) {
        if (u === -1) {
            return undefined;
        }
        return this.members[u];
    }

    member8303(u: number) {
        if (u === -1) {
            return undefined;
        }
        return this.banned[u];
    }

    member8304(u: PlayerGroupMember) {
        this.members.push(u);
        this.updateOwner();
    }

    member8305(u: number) {
        this.members.splice(u, 1);
        this.updateOwner();
    }

    member8306(u: PlayerGroupBanned) {
        this.banned.push(u);
    }

    member8307(u: number) {
        this.banned.splice(u, 1);
    }

    member8308(u: number, v: number) {
        this.members[u].member2991(v);
        this.updateOwner();
    }

    member8309(v: number, u: number) {
        const x = this.members[v];
        x.member2986(u);
        x.member2988(true);
    }

    member8310(u: number) {
        const v = this.members[u];
        v.member2988(false);
    }

    member8311(u: number, x: boolean) {
        const v = this.members[u];
        v.member2851(x ? PlayerGroupMemberStatus.member8290 : PlayerGroupMemberStatus.member8289);
    }

    member8312(v: number, u: number) {
        this.members[v].setTeam(u);
    }

    member8313() {
        for (let u = 0; u < this.members.length; u++) {
            const v = this.members[u];
            v.member2851(PlayerGroupMemberStatus.member8291);
        }
    }

    member8314() {
        for (let u = 0; u < this.members.length; u++) {
            const v = this.members[u];
            v.member2851(PlayerGroupMemberStatus.member8292);
        }
    }

    member8315(u: number, x: PlayerGroupMember) {
        const v = this.members[u];
        v.member2995(x);
    }

    decode(packet: Packet, D: PlayerGroupResourceProvider) {
        const B = packet.g1();
        if (B <= 0 || B > b) {
            throw new Error('1328 ' + B + '1328 ' + b + '1328 ');
        }
        const u = packet.g1();
        this.membersOnly = (u & c) !== 0;
        this.revision = packet.g4();
        packet.g2();
        this.creationTime = packet.g6();
        this.displayName = packet.gjstr();
        this.maxSize = packet.g2s();
        packet.g4();
        packet.g2();
        packet.g6();
        const z = packet.g2();
        this.members = new Array(z);
        for (let A = 0; A < z; A++) {
            this.members[A] = new PlayerGroupMember(packet, D);
        }
        const v = packet.g2();
        this.banned = new Array(v);
        for (let A = 0; A < v; A++) {
            this.banned[A] = new PlayerGroupBanned(packet);
        }
        this.variables = new VarContainerSparse();
        const C = packet.g2();
        for (let A = 0; A < C; A++) {
            const y = D.getVarPlayerGroupTypeList().decodeValue(packet);
            if (y === null) {
                return false;
            }
            this.variables.member2921(y.id, y.value);
        }
        this.updateOwner();
        return true;
    }

    private updateOwner() {
        let v = -1;
        let x = -1;
        for (let u = 0; u < this.members.length; u++) {
            const y = this.members[u];
            const rank = y.getRank();
            if (rank > v) {
                v = rank;
                x = u;
            }
        }
        this.ownerIndex = x;
    }
}
