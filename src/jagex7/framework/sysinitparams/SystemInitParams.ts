// 858 bootstrap.bxd (module 279)
import type { ModeGame } from '../../constants/ModeGame';
import type { ModeWhere } from '../../constants/ModeWhere';

type Game = Extract<(typeof ModeGame)[keyof typeof ModeGame], { id: number }>;
type Environment = Extract<(typeof ModeWhere)[keyof typeof ModeWhere], { id: number }>;

/** Startup settings shared by the shell, asset workers and world connections. */
export function SystemInitParams() {
    // The original accessor names say MB, but callers and filesystem APIs use bytes.
    let diskCacheBytes = 600 * 1024 * 1024;
    let gameLogSpecs: string | undefined;
    let modeWhere: Environment | undefined;
    let modeGame: Game | undefined;
    let secure = false;
    let storageName: string | undefined;
    let quitURL: string | undefined;
    let inputEnabled = true;

    return {
        getMaxDiskCacheSizeMB() {
            return diskCacheBytes;
        },
        setMaxDiskCacheSizeMB(bytes: number) {
            if (!(bytes >= 0)) throw new Error('983 ');
            diskCacheBytes = bytes;
        },
        getGameLogSpecs() {
            return gameLogSpecs;
        },
        setGameLogSpecs(url: string) {
            if (url == null) throw new Error('985 ');
            gameLogSpecs = url;
        },
        getModeWhere() {
            return modeWhere;
        },
        setModeWhere(mode: Environment) {
            modeWhere = mode;
        },
        getModeGame() {
            return modeGame;
        },
        setModeGame(mode: Game) {
            modeGame = mode;
        },
        isSecure() {
            return secure;
        },
        setSecure(enabled: boolean) {
            secure = enabled;
        },
        getStorageName() {
            return storageName;
        },
        setStorageName(name: string) {
            storageName = name;
        },
        getQuitURL() {
            return quitURL;
        },
        setQuitURL(url: string) {
            quitURL = url;
        },
        member3461() {
            return inputEnabled;
        },
        member3462(enabled: boolean) {
            inputEnabled = enabled;
        }
    };
}
