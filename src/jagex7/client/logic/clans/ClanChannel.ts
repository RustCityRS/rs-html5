// 858 bootstrap.ma (module 668)
import type { Packet, PacketLong } from '../../../bytepacking/Packet';
import { ClanChannelUser } from './ClanChannelUser';

export class ClanChannel {
    private users: ClanChannelUser[] = [];
    private userCount = 0;
    private sortedUsers: { name: string | undefined; member8421: number }[] | undefined;
    private revision: number;
    private clanName: string | undefined;
    private allowUnaffined: boolean | undefined = false;
    private rankTalk: number | undefined;
    private rankKick: number | undefined;

    constructor(packet: Packet) {
        this.decode(packet);
    }

    getUser(F: number) {
        return this.users[F];
    }

    getUserCount() {
        return this.userCount;
    }

    getSortedUserSlot(G: number) {
        if (this.sortedUsers === undefined) {
            this.sortedUsers = new Array(this.userCount);
            for (let F = 0; F < this.userCount; F++) {
                this.sortedUsers[F] = {
                    name: this.users[F].getDisplayName(),
                    member8421: F
                };
            }
            this.sortedUsers.sort((I, H) => {
                return I.name.localeCompare(H.name);
            });
        }
        return this.sortedUsers[G].member8421;
    }

    getRevision() {
        return this.revision;
    }

    member8409() {
        this.revision++;
    }

    getClanName() {
        return this.clanName;
    }

    getAllowUnaffined() {
        return this.allowUnaffined;
    }

    getRankTalk() {
        return this.rankTalk;
    }

    getRankKick() {
        return this.rankKick;
    }

    getUserSlot(G: string) {
        if (G === undefined || G === '') {
            return -1;
        }
        for (let F = 0; F < this.userCount; F++) {
            if (this.users[F].getDisplayName() === G) {
                return F;
            }
        }
        return -1;
    }

    member9757(I: string | undefined, J: number, H: number, F: PacketLong) {
        const clanChannelUser = new ClanChannelUser(I, J, H, F);
        this.users[this.userCount++] = clanChannelUser;
        this.sortedUsers = undefined;
    }

    member9758(F: number) {
        this.userCount--;
        this.users.splice(F, 1);
        this.sortedUsers = undefined;
    }

    member8439(I: string | undefined, H: boolean, G: number, F: number) {
        this.clanName = I;
        this.allowUnaffined = H;
        this.rankTalk = G;
        this.rankKick = F;
    }

    private decode(packet: Packet) {
        let F: boolean;

        const H = packet.g1();
        if ((H & 1) !== 0) {
            throw new Error();
        }
        if ((H & 2) === 0) {
            throw new Error();
        }
        let K = 2;
        if ((H & 4) !== 0) {
            K = packet.g1();
        }
        packet.g8();
        const N = packet.g8();
        this.revision = N.high * Math.pow(2, 32) + N.low;
        this.clanName = packet.gjstr();
        this.allowUnaffined = packet.g1() === 1;
        this.rankKick = packet.g1s();
        this.rankTalk = packet.g1s();
        this.userCount = packet.g2();
        this.users = [];
        for (let I = 0; I < this.userCount; I++) {
            const L = packet.gjstr();
            const J = packet.g1s();
            const M = packet.g2();

            if (K >= 3) {
                F = packet.g1() === 1;
            } else {
                F = false;
            }
            this.users[I] = new ClanChannelUser(L, J, M, 0, F);
        }
    }
}
