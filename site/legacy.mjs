import site, { pages } from "./home.mjs";

export default {
    fetch(request) {
        const current = new URL(request.url);
        const key = current.pathname.replace(/^\/|\/$/g, "");
        if ((request.method === "GET" || request.method === "HEAD")
            && (!key || key === "p" || Object.hasOwn(pages, key))) {
            const next = new URL("https://yingluom.github.io/");
            next.pathname = key === "zh-CN" ? "/" : current.pathname;
            next.search = current.search;
            return Response.redirect(next, 302);
        }
        return site.fetch(request);
    },
};

