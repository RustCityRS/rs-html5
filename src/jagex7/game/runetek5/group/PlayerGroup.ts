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

    getCreationTime() {
        return this.creationTime;
    }

    getDisplayName() {
        return this.displayName;
    }

    isMembersOnly() {
        return this.membersOnly;
    }

    getMaxSize() {
        return this.maxSize;
    }

    getVariables() {
        return this.variables;
    }

    getMembers() {
        return this.members;
    }

    getBannedMembers() {
        return this.banned;
    }

    getOwnerIndex() {
        return this.ownerIndex;
    }

    getRevision() {
        return this.revision;
    }

    incrementRevision() {
        this.revision++;
    }

    getOverallStatus() {
        if (this.members.length === 0) {
            return PlayerGroupMemberStatus.NOT_READY;
        }
        const status = this.members[0].getStatus();
        if (status === PlayerGroupMemberStatus.GAME_LOADING || status === PlayerGroupMemberStatus.TELEPORTED) {
            return status;
        } else {
            for (let u = 0; u < this.members.length; u++) {
                const v = this.members[u];
                if (v.getStatus() === PlayerGroupMemberStatus.NOT_READY) {
                    return PlayerGroupMemberStatus.NOT_READY;
                }
            }
            return PlayerGroupMemberStatus.READY;
        }
    }

    getMember(u: number) {
        if (u === -1) {
            return undefined;
        }
        return this.members[u];
    }

    getBannedMember(u: number) {
        if (u === -1) {
            return undefined;
        }
        return this.banned[u];
    }

    addMember(u: PlayerGroupMember) {
        this.members.push(u);
        this.updateOwner();
    }

    removeMember(u: number) {
        this.members.splice(u, 1);
        this.updateOwner();
    }

    addBanned(u: PlayerGroupBanned) {
        this.banned.push(u);
    }

    removeBanned(u: number) {
        this.banned.splice(u, 1);
    }

    setMemberRank(u: number, v: number) {
        this.members[u].setRank(v);
        this.updateOwner();
    }

    setMemberOnline(v: number, u: number) {
        const x = this.members[v];
        x.setNodeId(u);
        x.setOnline(true);
    }

    setMemberOffline(u: number) {
        const v = this.members[u];
        v.setOnline(false);
    }

    setMemberReady(u: number, x: boolean) {
        const v = this.members[u];
        v.setStatus(x ? PlayerGroupMemberStatus.READY : PlayerGroupMemberStatus.NOT_READY);
    }

    setMemberTeam(v: number, u: number) {
        this.members[v].setTeam(u);
    }

    setGameLoading() {
        for (let u = 0; u < this.members.length; u++) {
            const v = this.members[u];
            v.setStatus(PlayerGroupMemberStatus.GAME_LOADING);
        }
    }

    startGame() {
        for (let u = 0; u < this.members.length; u++) {
            const v = this.members[u];
            v.setStatus(PlayerGroupMemberStatus.TELEPORTED);
        }
    }

    updateMember(u: number, x: PlayerGroupMember) {
        const v = this.members[u];
        v.updateFrom(x);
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
            this.variables.setVariable(y.id, y.value);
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
