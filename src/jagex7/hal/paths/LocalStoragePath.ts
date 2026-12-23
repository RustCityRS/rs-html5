// 858 f.dto, g.eoz, bootstrap.gk (module 66)
export class LocalStoragePath {
    private static prefix: string | undefined;

    static init(game: { id: number }, storageName: string): void {
        LocalStoragePath.prefix = `jagex.${game.id}.${storageName}.`;
    }

    static resolve(category?: string): string {
        const prefix = LocalStoragePath.prefix;
        if (prefix === undefined) {
            throw new Error('1692 ');
        }
        return category === undefined ? prefix : prefix + category + '.';
    }
}
