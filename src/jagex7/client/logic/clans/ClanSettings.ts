// 858 bootstrap.bwy (module 518)
import type { VarType } from '../../../game/runetek5/config/vartype/VarType';
import type { VarBitType } from '../../../game/runetek5/config/vartype/bit/VarBitType';
import type { Packet, PacketLong } from '../../../bytepacking/Packet';
import { ChatRank } from '../../../game/shared/framework/chat/ChatRank';

const b = 6;
type ClanValue = number | string | PacketLong;

export class ClanSettings {
    readonly member8396: number = 127;
    readonly member8397: number = 126;
    readonly member8398: number = 125;
    readonly member8399: number = 100;
    readonly member8400: number = 6;
    readonly member8401: number = 5;
    readonly member8402: number = 4;
    readonly member8403: number = 3;
    readonly member8404: number = 2;
    readonly member8405: number = 1;
    readonly member8406: number = 0;
    readonly member8407: number = -1;

    private revision = 0;
    private clanName: string | undefined;
    private creationTime = 0;
    private member8437 = 0;
    private allowUnaffined: boolean;
    private rankTalk: number;
    private rankKick: number;
    private rankLootShare: number;
    private rankCoinShare: number;
    private affinedCount = 0;
    private affinedDisplayName: (string | undefined)[] = [];
    private affinedRank: number[] = [];
    private sortedMembers: { name: string | undefined; member8421: number }[] | undefined;
    private affinedExtraInfo: number[] = [];
    private affinedJoinRuneDay: number[] = [];
    private affinedMuted: boolean[] = [];
    private currentOwnerSlot = -1;
    private replacementOwner = -1;
    private bannedCount = 0;
    private bannedDisplayName: (string | undefined)[] = [];
    private vars: (ClanValue | undefined)[] = [];

    constructor(packet: Packet) {
        this.decode(packet);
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

    getCreationTime() {
        return this.creationTime;
    }

    member8411() {
        return this.member8437;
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

    getRankLootShare() {
        return this.rankLootShare;
    }

    getCoinShare() {
        return this.rankCoinShare;
    }

    getAffinedCount() {
        return this.affinedCount;
    }

    getAffinedDisplayName(U: number) {
        return this.affinedDisplayName[U];
    }

    getAffinedRank(U: number) {
        return this.affinedRank[U];
    }

    getSortedAffinedSlot(V: number) {
        if (this.sortedMembers === undefined) {
            this.sortedMembers = new Array(this.affinedCount);
            for (let U = 0; U < this.affinedCount; U++) {
                this.sortedMembers[U] = {
                    name: this.affinedDisplayName[U],
                    member8421: U
                };
                if (this.sortedMembers[U].name !== undefined) {
                    this.sortedMembers[U].name = this.sortedMembers[U].name.toLowerCase();
                }
            }
            this.sortedMembers.sort((X, W) => {
                return X.name.localeCompare(W.name);
            });
        }
        return this.sortedMembers[V].member8421;
    }

    getAffinedExtraInfo(V: number, X: number, W: number) {
        const U = W === 31 ? -1 : (1 << (W + 1)) - 1;
        return (this.affinedExtraInfo[V] & U) >>> X;
    }

    getAffinedJoinRuneDay(U: number) {
        return this.affinedJoinRuneDay[U];
    }

    getAffinedMuted(U: number) {
        return this.affinedMuted[U];
    }

    getCurrentOwnerSlot() {
        return this.currentOwnerSlot;
    }

    getReplacementOwner() {
        return this.replacementOwner;
    }

    getBannedCount() {
        return this.bannedCount;
    }

    getBannedDisplayName(U: number) {
        return this.bannedDisplayName[U];
    }

    getAffinedSlot(V: string) {
        if (V === undefined || V === '') {
            return -1;
        }
        for (let U = 0; U < this.affinedCount; U++) {
            if (this.affinedDisplayName[U] === V) {
                return U;
            }
        }
        return -1;
    }

    member8430(U: string | undefined, V: number) {
        if (U === undefined || U === '') {
            throw new Error();
        }
        this.affinedDisplayName[this.affinedCount] = U;
        if (this.currentOwnerSlot === -1) {
            this.currentOwnerSlot = this.affinedCount;
            this.affinedRank[this.affinedCount] = ChatRank.OWNER;
        } else {
            this.affinedRank[this.affinedCount] = ChatRank.member8394;
        }
        this.affinedExtraInfo[this.affinedCount] = 0;
        this.affinedJoinRuneDay[this.affinedCount] = V;
        this.affinedMuted[this.affinedCount] = false;
        this.affinedCount++;
        this.sortedMembers = undefined;
    }

    member8431(U: number) {
        if (U < 0 || U >= this.affinedCount) {
            throw new Error();
        }
        this.affinedCount--;
        this.sortedMembers = undefined;
        this.affinedDisplayName.splice(U, 1);
        this.affinedRank.splice(U, 1);
        this.affinedExtraInfo.splice(U, 1);
        this.affinedJoinRuneDay.splice(U, 1);
        this.affinedMuted.splice(U, 1);
        this.updateOwner();
    }

    member8432(U: string | undefined) {
        if (U === undefined || U === '') {
            throw new Error();
        }
        this.bannedDisplayName[this.bannedCount] = U;
        this.bannedCount++;
    }

    member8433(U: number) {
        if (U < 0 || U >= this.bannedCount) {
            throw new Error();
        }
        this.bannedCount--;
        this.bannedDisplayName.splice(U, 1);
    }

    member8434(U: number, V: number) {
        if (U < 0 || U >= this.affinedCount) {
            throw new Error();
        }
        this.affinedRank[U] = V;
        this.updateOwner();
    }

    member8435(V: number, Z: number, Y: number, W: number) {
        if (V < 0 || V >= this.affinedCount) {
            throw new Error();
        }
        const ab = (1 << Y) - 1;
        const X = W === 31 ? 4294967295 : (1 << (W + 1)) - 1;
        const U = X ^ ab;
        Z <<= Y;
        Z &= U;
        let aa = this.affinedExtraInfo[V];
        if ((aa & U) === Z) {
            return;
        }
        aa &= ~U;
        this.affinedExtraInfo[V] = aa | Z;
    }

    member8436(U: number, V: boolean) {
        if (U < 0 || U >= this.affinedCount) {
            throw new Error();
        }
        this.affinedMuted[U] = V;
    }

    member8438(V: string, U: number) {
        this.clanName = V;
        this.member8437 = U;
    }

    member8439(X: boolean, W: number, U: number, Y: number, V: number) {
        this.allowUnaffined = X;
        this.rankTalk = W;
        this.rankKick = U;
        this.rankLootShare = Y;
        this.rankCoinShare = V;
    }

    member8440(V: number, U: ClanValue) {
        this.vars[V] = U;
    }

    member8441(ab: number, Z: number, Y: number, W: number) {
        const aa = (1 << Y) - 1;
        const X = W === 31 ? 4294967295 : (1 << (W + 1)) - 1;
        const U = X ^ aa;
        Z <<= Y;
        Z &= U;
        const previous = this.vars[ab];
        const bits = typeof previous === 'number' ? previous : 0;
        this.vars[ab] = (bits & ~U) | Z;
    }

    getVarBitValue(U: VarBitType) {
        const value = this.getVarValue(U.getBaseVar());
        return U.getVarbitValue(typeof value === 'number' ? value : 0);
    }

    private updateOwner() {
        if (this.affinedCount === 0) {
            this.currentOwnerSlot = -1;
            this.replacementOwner = -1;
            return;
        }
        this.currentOwnerSlot = -1;
        this.replacementOwner = -1;
        let V = 0;
        let U = this.affinedRank[0];
        for (let W = 1; W < this.affinedCount; W++) {
            if (this.affinedRank[W] > U) {
                if (U === ChatRank.member8386) {
                    this.replacementOwner = V;
                }
                V = W;
                U = this.affinedRank[W];
            } else if (this.replacementOwner === -1 && this.affinedRank[W] === ChatRank.member8386) {
                this.replacementOwner = W;
            }
        }
        this.currentOwnerSlot = V;
        if (this.currentOwnerSlot !== -1) {
            this.affinedRank[this.currentOwnerSlot] = ChatRank.OWNER;
        }
    }

    private decode(packet: Packet) {
        let ac: ClanValue | undefined;

        const aa = packet.g1();
        if (aa < 1 || aa > b) {
            throw new Error();
        }
        const Z = packet.g1();
        if ((Z & 1) !== 0) {
            throw new Error();
        }
        if ((Z & 2) === 0) {
            throw new Error();
        }
        this.revision = packet.g4();
        this.creationTime = packet.g4();
        if (aa <= 3 && this.creationTime !== 0) {
            this.creationTime += 11745 * 24 * 60;
        }
        this.affinedCount = packet.g2();
        this.bannedCount = packet.g1();
        this.clanName = packet.gjstr();
        if (aa >= 4) {
            this.member8437 = packet.g4();
        } else {
            this.member8437 = 0;
        }
        this.allowUnaffined = packet.g1() === 1;
        this.rankTalk = packet.g1s();
        this.rankKick = packet.g1s();
        this.rankLootShare = packet.g1s();
        this.rankCoinShare = packet.g1s();
        if (this.affinedCount > 0) {
            this.affinedDisplayName = new Array(this.affinedCount);
            this.affinedRank = new Array(this.affinedCount);
            this.affinedExtraInfo = new Array(this.affinedCount);
            this.affinedJoinRuneDay = new Array(this.affinedCount);
            this.affinedMuted = new Array(this.affinedCount);
            for (let X = 0; X < this.affinedCount; X++) {
                this.affinedDisplayName[X] = packet.gjstr();
                if (this.affinedDisplayName[X] === '') {
                    this.affinedDisplayName[X] = undefined;
                }
                this.affinedRank[X] = packet.g1s();
                if (aa >= 2) {
                    this.affinedExtraInfo[X] = packet.g4();
                } else {
                    this.affinedExtraInfo[X] = 0;
                }
                if (aa >= 5) {
                    this.affinedJoinRuneDay[X] = packet.g2();
                } else {
                    this.affinedJoinRuneDay[X] = 0;
                }
                if (aa >= 6) {
                    this.affinedMuted[X] = packet.g1() === 1;
                } else {
                    this.affinedMuted[X] = false;
                }
            }
            this.updateOwner();
        }
        if (this.bannedCount > 0) {
            this.bannedDisplayName = new Array(this.bannedCount);
            for (let X = 0; X < this.bannedCount; X++) {
                this.bannedDisplayName[X] = packet.gjstr();
                if (this.bannedDisplayName[X] === '') {
                    this.bannedDisplayName[X] = undefined;
                }
            }
        }
        if (aa >= 3) {
            let W = packet.g2();
            if (W > 0) {
                this.vars = [];
                while (W-- > 0) {
                    const U = packet.g4();
                    const V = U & 1073741823;
                    const ab = U >>> 30;

                    if (ab === 0) {
                        ac = packet.g4();
                    } else if (ab === 1) {
                        ac = packet.g8();
                    } else if (ab === 2) {
                        ac = packet.gjstr();
                    }
                    this.vars[V] = ac;
                }
            }
        }
    }

    getVarValue(U: VarType) {
        if (this.vars[U.getID()] === undefined) {
            return U.getDefaultValue();
        }
        return this.vars[U.getID()];
    }
}
