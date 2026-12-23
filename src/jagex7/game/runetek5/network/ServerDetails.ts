// 858 bootstrap.bho (module 706)
import type { Client } from '../../../../Client';

export class ServerDetails {
    private readonly client: typeof Client;

    private quickChat = false;
    private rebootTimer = 0;
    private members = false;

    constructor(options: { client: typeof Client }) {
        this.client = options.client;
    }

    isMapQuickchat(): boolean {
        return this.quickChat;
    }

    setMapQuickChat(enabled: boolean): void {
        this.quickChat = enabled;
    }

    getRebootTimer(): number {
        return this.rebootTimer;
    }

    setRebootTimer(ticks: number): void {
        this.rebootTimer = ticks;
        this.client.transmissionManager.setMiscTransmitted();
    }

    isMapMembers(): boolean {
        return this.members;
    }

    setMapMembers(members: boolean): void {
        this.members = members;
        this.client.configProvider.setMembers(members);
    }

    mainLogic(): void {
        if (this.rebootTimer > 1) {
            this.rebootTimer--;
            this.client.transmissionManager.setMiscTransmitted();
        }
    }
}
