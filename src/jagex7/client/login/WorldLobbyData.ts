// 858 bootstrap.ej (module 708)
import { GameShell } from '../../framework/baseapp/GameShell';

interface WorldAddress {
    worldId: number;
    host: string;
    port: number;
    securePort: number;
}

export class WorldLobbyData {
    private worldId: number;
    private host: string;
    private port: number;
    private securePort: number;

    constructor(address: WorldAddress) {
        this.worldId = address.worldId;
        this.host = address.host;
        this.port = address.port;
        this.securePort = address.securePort;
    }

    getWorldID() {
        return this.worldId;
    }

    setWorldID(i: number) {
        this.worldId = i;
    }

    member8152() {
        return this.host;
    }

    member9937(i: string) {
        this.host = i;
    }

    member9938() {
        return this.port;
    }

    member9939(i: number) {
        this.port = i;
    }

    member9940() {
        return this.securePort;
    }

    member9941(i: number) {
        this.securePort = i;
    }

    member8153() {
        const settings = GameShell.getSettings();
        return settings.isSecure() ? this.securePort : this.port;
    }

    equals(i: WorldLobbyData): boolean {
        if (this.worldId !== i.getWorldID()) {
            return false;
        }
        if (this.host !== i.member8152()) {
            return false;
        }
        if (this.port !== i.member9938()) {
            return false;
        }
        if (this.securePort !== i.member9940()) {
            return false;
        }
        return true;
    }

    getHTTPURL() {
        return (GameShell.getSettings().isSecure() ? 'https://' : 'http://') + this.host + ':' + this.member8153();
    }

    getWSURL() {
        return (GameShell.getSettings().isSecure() ? 'wss://' : 'ws://') + this.host + ':' + this.member8153();
    }
}
