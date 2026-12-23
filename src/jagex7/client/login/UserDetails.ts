// 858 bootstrap.io (module 487)
import type { Client } from '../../../Client';
import type { PacketLong } from '../../bytepacking/Packet';
import type { AttackOption } from '../minimenu/AttackOption';
import { PlayerEntity } from '../scene/entities/PlayerEntity';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';

export class UserDetails {
    private staffModLevel = -1;
    private playerModLevel = -1;
    private under13 = false;
    private dateOfBirth = -1;
    private k = false;
    private quickChat = false;
    private siteMembers = false;
    private lobbyRecoveryDay = -1;
    private lobbyUnreadMessages = -1;
    private lobbyEmailStatus = -1;
    private playerMember = false;
    private activeSubscription = false;
    private subscriptionExpiry: PacketLong | undefined;
    private lobbyCCExpiry = -1;
    private lobbyGraceExpiry = -1;
    private jCoinsBalance = -1;
    private lobbyLoyaltyBalance = -1;
    private slotId = -1;
    private playerEntity: PlayerEntity | undefined;
    private lobbyLastLoginDay = -1;
    private a = -1;
    private displayName = '';
    private A = -1;
    private y = 0;
    private gender = -1;
    private serverClockOffset = -1;
    private e = -1;

    private readonly client: typeof Client;

    private c = false;
    private attackOption: AttackOption | boolean | undefined = true;

    constructor(options: { client: typeof Client }) {
        this.client = options.client;
        if (this.client === undefined) {
            throw new Error('1151 ');
        }
    }

    member7909() {
        return this.staffModLevel;
    }

    setStaffModLevel(value: number) {
        this.staffModLevel = value;
    }

    member8055() {
        return this.playerModLevel;
    }

    setPlayerModLevel(value: number) {
        this.playerModLevel = value;
    }

    member8057() {
        return this.playerModLevel >= 5 && this.playerModLevel <= 9;
    }

    member8058() {
        return this.under13;
    }

    setUnder13$0(value: boolean) {
        this.under13 = value;
    }

    member8060() {
        return this.dateOfBirth;
    }

    setDOB(value: number) {
        this.dateOfBirth = value;
    }

    member8062() {
        return this.k;
    }

    member8063(value: boolean) {
        this.k = value;
    }

    member8064() {
        return this.quickChat;
    }

    setQuickChat(value: boolean) {
        this.quickChat = value;
    }

    member8066() {
        return this.siteMembers;
    }

    setSiteMembers(value: boolean) {
        this.siteMembers = value;
    }

    getLobbyRecoveryDay() {
        return this.lobbyRecoveryDay;
    }

    setLobbyRecoveryDay(value: number) {
        this.lobbyRecoveryDay = value;
    }

    getLobbyUnreadMessages() {
        return this.lobbyUnreadMessages;
    }

    setLobbyUnreadMessages(value: number) {
        this.lobbyUnreadMessages = value;
    }

    member8072() {
        return this.lobbyEmailStatus;
    }

    setLobbyEmailStatus(value: number) {
        this.lobbyEmailStatus = value;
    }

    isPlayerMember() {
        return this.playerMember;
    }

    setPlayerMember(value: boolean) {
        this.playerMember = value;
    }

    getActiveSubscription() {
        return this.activeSubscription;
    }

    setActiveSubscription(value: boolean) {
        this.activeSubscription = value;
    }

    getSubscriptionExpiry() {
        if (this.subscriptionExpiry === undefined) {
            return 0;
        } else {
            return this.subscriptionExpiry.low + this.subscriptionExpiry.high * Math.pow(2, 32);
        }
    }

    setSubscriptionExpiry(value: PacketLong) {
        this.subscriptionExpiry = value;
    }

    member8080() {
        return this.lobbyCCExpiry;
    }

    setLobbyCCExpiry(value: number) {
        this.lobbyCCExpiry = value;
    }

    getLobbyGraceExpiry() {
        return this.lobbyGraceExpiry;
    }

    setLobbyGraceExpiry(value: number) {
        this.lobbyGraceExpiry = value;
    }

    getLobbyJCoinsBalance(): number {
        return this.jCoinsBalance;
    }

    setLobbyJCoinsBalance(balance: number) {
        this.jCoinsBalance = balance;
    }

    member8086() {
        return this.lobbyLoyaltyBalance;
    }

    setLobbyLoyaltyBalance(value: number) {
        this.lobbyLoyaltyBalance = value;
    }

    getSlotID() {
        return this.slotId;
    }

    setSlotID(value: number) {
        this.slotId = value;
    }

    member8089() {
        this.playerEntity = new PlayerEntity({
            node: new GraphNode(),
            parent: null,
            world: null,
            level: 0,
            client: this.client,
            slotID: this.slotId
        });
    }

    member8090() {
        this.playerEntity = undefined;
    }

    getPlayer() {
        if (this.playerEntity !== undefined) {
            return this.playerEntity;
        }
        return this.client.playerList.getPlayer(this.slotId);
    }

    getLobbyLastLoginDay() {
        return this.lobbyLastLoginDay;
    }

    setLobbyLastLoginDay(value: number) {
        this.lobbyLastLoginDay = value;
    }

    member8093(value: number) {
        this.a = value;
    }

    member8094() {
        return this.a;
    }

    getDisplayName() {
        const player = this.client.playerList.getPlayer(this.slotId);
        if (player !== undefined) {
            return player.member7670();
        }
        return this.displayName;
    }

    member2984(value: string) {
        this.displayName = value;
        this.client.clientError.member2984(this.displayName);
    }

    member8096() {
        return this.A;
    }

    member8097(value: number) {
        this.A = value;
    }

    member8098() {
        return this.y;
    }

    member8099(value: number) {
        this.y = value;
    }

    getGender() {
        return this.gender;
    }

    setGender(value: number) {
        this.gender = value;
    }

    member8102() {
        return this.serverClockOffset;
    }

    member8103(value: number) {
        this.serverClockOffset = value;
    }

    member7928() {
        return this.e;
    }

    member8104(value: number) {
        this.e = value;
    }

    member7729(value: boolean) {
        this.c = value;
    }

    member7726() {
        return this.c;
    }

    member8105(option: AttackOption | undefined) {
        this.attackOption = option;
    }

    member8106() {
        return this.attackOption;
    }
}
