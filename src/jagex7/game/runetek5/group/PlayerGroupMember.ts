// 858 bootstrap.pf (module 245)
import type { PlayerGroupResourceProvider } from './PlayerGroup';
import type { Packet } from '../../../bytepacking/Packet';
import { VarContainerSparse } from '../config/vartype/VarContainerSparse';
import { PlayerStat } from '../player/PlayerStat';

const a = 1 << 0;
const b = 1 << 1;

export class PlayerGroupMember {
    private stats: PlayerStat[];
    private members: boolean;
    private displayName: string;
    private nodeId: number;
    private online: boolean;
    private knownVariablesAtJoin: VarContainerSparse;
    private rank: number;
    private status: number;
    private team: number;
    private sameWorldVars: VarContainerSparse | undefined;

    constructor(packet: Packet, types: PlayerGroupResourceProvider) {
        this.decode(packet, types);
    }

    getStat(t: number) {
        return this.stats[t];
    }

    isMember() {
        return this.members;
    }

    getDisplayName() {
        return this.displayName;
    }

    setDisplayName(t: string) {
        this.displayName = t;
    }

    getNodeId() {
        return this.nodeId;
    }

    setNodeId(t: number) {
        this.nodeId = t;
    }

    isOnline() {
        return this.online;
    }

    setOnline(t: boolean) {
        this.online = t;
    }

    getKnownVariables() {
        return this.knownVariablesAtJoin;
    }

    getRank() {
        return this.rank;
    }

    setRank(t: number) {
        this.rank = t;
    }

    getStatus() {
        return this.status;
    }

    setStatus(t: number) {
        this.status = t;
    }

    getTeam() {
        return this.team;
    }

    setTeam(t: number) {
        this.team = t;
    }

    getSameWorldVars() {
        return this.sameWorldVars;
    }

    updateFrom(x: PlayerGroupMember) {
        for (let t = 0; t < this.stats.length; t++) {
            this.stats[t].member2976(x.stats[t].member2974());
            this.stats[t].setLevel(this.stats[t].getXpLevel());
        }
        this.knownVariablesAtJoin.clear();
        const u = x.getKnownVariables().getValues();
        for (const v in u) {
            this.knownVariablesAtJoin.setVariable(Number(v), u[v]);
        }
        this.members = x.members;
    }

    resetSameWorldVars() {
        this.sameWorldVars = new VarContainerSparse();
    }

    private decode(packet: Packet, A: PlayerGroupResourceProvider) {
        this.displayName = packet.gjstr();
        const u = packet.g1();
        this.members = (u & a) !== 0;
        this.online = (u & b) !== 0;
        this.stats = new Array(A.getSkillDefaults().skills.length);
        const v = packet.g1();
        if (v > this.stats.length) {
            throw new Error('1585 ' + v + '1585 ' + this.stats.length);
        }
        for (let t = 0; t < this.stats.length; t++) {
            const z = new PlayerStat({
                member2972: A.getSkillDefaults().skills[t],
                member2973: true
            });
            this.stats[t] = z;
            if (t < v) {
                z.member2976(packet.g4());
            } else {
                z.member2976(0);
            }
            z.setLevel(z.getXpLevel());
        }
        this.knownVariablesAtJoin = new VarContainerSparse();
        const B = packet.g2();
        if (B !== 0) {
            for (let t = 0; t < B; t++) {
                const x = A.getVarPlayerTypeList().decodeValue(packet);
                this.knownVariablesAtJoin.setVariable(x.id, x.value);
            }
        }
        this.nodeId = packet.g2();
        if (this.nodeId === 65535) {
            this.nodeId = -1;
        }
        this.rank = packet.g1();
        this.status = packet.g1();
        this.team = packet.g1();
    }
}
