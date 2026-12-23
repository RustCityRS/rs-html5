// 858 bootstrap.bbo (module 757)
import type { Client } from '../../../../Client';
import type { PlayerStat } from './PlayerStat';
import { SkillMembership } from './SkillMembership';

export class PlayerStats {
    private readonly client: typeof Client;
    private readonly stats: (PlayerStat | undefined)[] | null;

    private g: number = 0;
    private e: number = 0;

    constructor(options: { client: typeof Client; member10272: number }) {
        this.client = options.client;
        this.stats = new Array(options.member10272);
    }

    member10092() {
        return this.stats;
    }

    member8673() {
        return this.g;
    }

    member9735(h: number) {
        this.g = h;
    }

    member8674() {
        return this.e;
    }

    member9736(h: number) {
        this.e = h;
    }

    member9533(h: number) {
        return this.stats[h].member2975(
            this.client.getServerDetails().isMapMembers() ? SkillMembership.member2971 : SkillMembership.member2970
        );
    }

    member9531(h: number) {
        return this.stats[h].member2978();
    }

    member9532(h: number) {
        return this.stats[h].member2977(
            this.client.getServerDetails().isMapMembers() ? SkillMembership.member2971 : SkillMembership.member2970
        );
    }

    member9535(h: number) {
        return this.stats[h].member2974();
    }

    member9534(h: number) {
        return this.stats[h].member2980();
    }
}
