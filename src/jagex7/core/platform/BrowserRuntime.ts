// 858 module 2. Shared by the window and its workers.
export class BrowserRuntime {
    static readonly debug = false;
    static readonly clientPage = /client|bestiary|worldviewer/.test(self.location.href);
    // Shrine serves the launcher at /html5/ without a page filename.
    static readonly preloadPage = BrowserRuntime.clientPage || /^\/html5\/?$/.test(self.location.pathname);

    static getPrefixedProperty(target: any, name: string): any {
        if (target[name]) return target[name];
        const suffix = name[0].toUpperCase() + name.slice(1);
        return target['webkit' + suffix] ?? target['moz' + suffix] ?? target['ms' + suffix];
    }
}
