// 858 bootstrap.bxd (module 279)
import type { ModeGame } from '../../constants/ModeGame';
import type { ModeWhere } from '../../constants/ModeWhere';

/** Startup settings shared by the shell, asset workers and world connections. */

export class SystemInitParams {
    private diskCacheBytes: number;
    private gameLogSpecs: string | undefined;
    private modeWhere: ModeWhere | undefined;
    private modeGame: ModeGame | undefined;
    private secure: boolean = false;
    private storageName: string | undefined;
    private quitURL: string | undefined;
    private inputEnabled: boolean = true;

    constructor() {
        this.diskCacheBytes = 600 * 1024 * 1024;
    }

    getMaxDiskCacheSizeMB() {
        return this.diskCacheBytes;
    }

    setMaxDiskCacheSizeMB(bytes: number) {
        if (!(bytes >= 0)) {
            throw new Error('983 ');
        }
        this.diskCacheBytes = bytes;
    }

    getGameLogSpecs() {
        return this.gameLogSpecs;
    }

    setGameLogSpecs(url: string) {
        if (url == null) {
            throw new Error('985 ');
        }
        this.gameLogSpecs = url;
    }

    getModeWhere() {
        return this.modeWhere;
    }

    setModeWhere(mode: ModeWhere) {
        this.modeWhere = mode;
    }

    getModeGame() {
        return this.modeGame;
    }

    setModeGame(mode: ModeGame) {
        this.modeGame = mode;
    }

    isSecure() {
        return this.secure;
    }

    setSecure(enabled: boolean) {
        this.secure = enabled;
    }

    getStorageName() {
        return this.storageName;
    }

    setStorageName(name: string) {
        this.storageName = name;
    }

    getQuitURL() {
        return this.quitURL;
    }

    setQuitURL(url: string) {
        this.quitURL = url;
    }

    getInputEnabled() {
        return this.inputEnabled;
    }

    setInputEnabled(enabled: boolean) {
        this.inputEnabled = enabled;
    }
}
