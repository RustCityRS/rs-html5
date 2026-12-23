// 858 bootstrap.bbe (module 688)
import type { LegacyFile, LegacyFileSystem } from './LegacyStorage';

export class FileSystemBackup {
    private readonly filename: string | undefined;

    private file: LegacyFile | undefined;
    private lines: string[] = [];
    private writing = false;

    constructor(options?: { member9812?: string; silent?: boolean }) {
        this.filename = options?.member9812;
        self.window.requestFileSystem(
            self.window.TEMPORARY,
            5 * 1024 * 1024,
            (fs) => this.rotate(fs),
            () => {}
        );
    }

    log(message: string): void {
        this.lines.push(message + '\n');
        if (this.file === undefined || this.writing) {
            return;
        }
        this.writing = true;
        this.file.createWriter(
            (writer) => {
                writer.onwriteend = writer.onerror = () => {
                    this.writing = false;
                };
                writer.seek(writer.length);
                const blob = new Blob(this.lines, { type: 'text/plain' });
                this.lines = [];
                writer.write(blob);
            },
            () => {}
        );
    }

    private rotate(fs: LegacyFileSystem): void {
        const create = () => {
            fs.root.getFile(
                this.filename,
                { create: true, member9813: true },
                (file) => {
                    this.file = file;
                },
                () => {}
            );
        };
        fs.root.getFile(
            this.filename,
            {},
            (file) => {
                file.moveTo(fs.root, this.filename + '.backup', create);
            },
            (error) => {
                if (error.name === 'InvalidModificationError' || error.code === DOMException.INVALID_MODIFICATION_ERR) {
                    create();
                }
            }
        );
    }
}
