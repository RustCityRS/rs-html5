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

    member2981(t: number) {
        return this.stats[t];
    }

    member2982() {
        return this.members;
    }

    getDisplayName() {
        return this.displayName;
    }

    member2984(t: string) {
        this.displayName = t;
    }

    member2985() {
        return this.nodeId;
    }

    member2986(t: number) {
        this.nodeId = t;
    }

    member2987() {
        return this.online;
    }

    member2988(t: boolean) {
        this.online = t;
    }

    member2989() {
        return this.knownVariablesAtJoin;
    }

    getRank() {
        return this.rank;
    }

    member2991(t: number) {
        this.rank = t;
    }

    getStatus() {
        return this.status;
    }

    member2851(t: number) {
        this.status = t;
    }

    getTeam() {
        return this.team;
    }

    setTeam(t: number) {
        this.team = t;
    }

    member2994() {
        return this.sameWorldVars;
    }

    member2995(x: PlayerGroupMember) {
        for (let t = 0; t < this.stats.length; t++) {
            this.stats[t].member2976(x.stats[t].member2974());
            this.stats[t].member2979(this.stats[t].member2980());
        }
        this.knownVariablesAtJoin.clear();
        const u = x.member2989().member2916();
        for (const v in u) {
            this.knownVariablesAtJoin.member2921(Number(v), u[v]);
        }
        this.members = x.members;
    }

    member2997() {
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
            z.member2979(z.member2980());
        }
        this.knownVariablesAtJoin = new VarContainerSparse();
        const B = packet.g2();
        if (B !== 0) {
            for (let t = 0; t < B; t++) {
                const x = A.getVarPlayerTypeList().decodeValue(packet);
                this.knownVariablesAtJoin.member2921(x.id, x.value);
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
