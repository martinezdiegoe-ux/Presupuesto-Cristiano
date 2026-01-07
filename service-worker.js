self.addEventListener("install", event => {
    event.waitUntil(
        caches.open("presupuesto-cache").then(cache => {
            return cache.addAll([
                "./",
                "./index.html",
                "./style.css",
                "./script.js"
            ]);
        })
    );
});
