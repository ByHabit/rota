/* Öğrenci Rotaları — servis çalışanı (service worker)

   BU DOSYA BİLEREK HİÇBİR ŞEYİ ÖNBELLEĞE ALMAZ.
   Tek görevi, tarayıcının "ana ekrana ekle" düğmesini sunabilmesi için
   gereken kayıtlı fetch dinleyicisini sağlamak.

   Önbellek yapmıyoruz çünkü uygulama verisi (veriler.json) GitHub'dan
   çekiliyor ve "↻ Yenile" düğmesinin her zaman güncel veriyi getirmesi
   gerekiyor. Burada bir önbellek olsaydı eski liste gösterilirdi. */

self.addEventListener("install", function () {
    self.skipWaiting();
});

self.addEventListener("activate", function (olay) {
    olay.waitUntil(
        caches.keys().then(function (adlar) {
            /* Daha once bir surum onbellek birakmissa temizle */
            return Promise.all(adlar.map(function (a) { return caches.delete(a); }));
        }).then(function () { return self.clients.claim(); })
    );
});

self.addEventListener("fetch", function () {
    /* respondWith cagrilmiyor: istek normal sekilde aga gidiyor. */
});
