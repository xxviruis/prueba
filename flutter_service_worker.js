'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "fd7d2f8b0fe116c998a72b542ad1521a",
"assets/AssetManifest.bin.json": "8a15596b229b29e1fd7fffd91f42fde5",
"assets/AssetManifest.json": "1f3b17ed7366fe7dfaccb7ca6e6b0a0e",
"assets/assets/images/ciudades/barranquilla.jpg": "9eb0ce2383cde750be459a21429c7b7d",
"assets/assets/images/ciudades/bogota.jpg": "7c34963bfcf547737b6ddf9e3af255c5",
"assets/assets/images/ciudades/cali.jpg": "127d99f479a254f48ba5837a238e7887",
"assets/assets/images/ciudades/cartagena.jpg": "13b0a70f4eb090756288fc9c10b662eb",
"assets/assets/images/ciudades/ibague.jpg": "f4099f0791a5e2f256305befeac50d99",
"assets/assets/images/ciudades/medellin.jpg": "44009a391c273f1e591d92cd4c0f2bab",
"assets/assets/images/ciudades/santa_marta.jpg": "8495676f22dcc6edba657abde4411914",
"assets/assets/images/ciudades/san_andres.jpg": "1688393c55849ebb7d204b320f10b7f0",
"assets/assets/images/ciudades.jpg": "8a5ef26b8a1da4be0ce5742bbb8aa5e6",
"assets/assets/images/hotel.jpg": "581024bef4926f8957de7955bd41cae3",
"assets/assets/images/hoteles/aquamare/aquamare_10.jpg": "b70f01997a6185d3822a683c3c01e4a5",
"assets/assets/images/hoteles/aquamare/aquamare_2.jpg": "7f9b096333c3908684168d869a8134a5",
"assets/assets/images/hoteles/aquamare/aquamare_3.jpg": "ff60b6ba2462ce0adf4118d75b953b2e",
"assets/assets/images/hoteles/aquamare/aquamare_4.jpg": "1b343398f37f3d8944118cd84cf39c22",
"assets/assets/images/hoteles/aquamare/aquamare_5.jpg": "1e6961abad49dac56de98713b5ed8fbb",
"assets/assets/images/hoteles/aquamare/aquamare_6.jpg": "ec88ed466d32d33bc1b1fcc5e05a5665",
"assets/assets/images/hoteles/aquamare/aquamare_7.jpg": "c78bc2b739e23f4644da2e3c37446ea3",
"assets/assets/images/hoteles/aquamare/aquamare_8.jpg": "60521a9b9f4cccd517c9f8bf5a7849ef",
"assets/assets/images/hoteles/aquamare/aquamare_9.jpg": "cda164f8a285575c5d11d0039353fa1f",
"assets/assets/images/hoteles/aquamare.jpg": "cd3b0637b7a9f599b7b4f34869a2f5c1",
"assets/assets/images/hoteles/country_international/country_international_10.jpg": "f5bfa38071e1af1b0c5fff9b34533217",
"assets/assets/images/hoteles/country_international/country_international_2.jpg": "be0034902172907b16ed05e17345d08b",
"assets/assets/images/hoteles/country_international/country_international_3.jpg": "0175595e9acda2c05cb08b772fcf72af",
"assets/assets/images/hoteles/country_international/country_international_4.jpg": "060a3d04150299f5e9f6f86a57d6d007",
"assets/assets/images/hoteles/country_international/country_international_5.jpg": "70fed304e6f30e7e43dcfc21236543e0",
"assets/assets/images/hoteles/country_international/country_international_6.jpg": "d71175708016c1922bfb15a3a020d743",
"assets/assets/images/hoteles/country_international/country_international_7.jpg": "09fbba76a053bd35eb822e9ac65baee7",
"assets/assets/images/hoteles/country_international/country_international_8.jpg": "7f053911e625a6ffa3e5e2465e893375",
"assets/assets/images/hoteles/country_international/country_international_9.jpg": "005a25cc3216d21a9fecc79311f6e85b",
"assets/assets/images/hoteles/country_intrnational.jpg": "b8aca557709d5753ee658b54e601ee0a",
"assets/assets/images/hoteles/estelar_altamira/estelar_altamira_10.jpg": "dda1afaed33b31674d7307ea4520de4c",
"assets/assets/images/hoteles/estelar_altamira/estelar_altamira_2.jpg": "7249e5c448114be5783106a423a53f02",
"assets/assets/images/hoteles/estelar_altamira/estelar_altamira_3.jpg": "2af0d2f351f2973bc8086bdbeaf460cd",
"assets/assets/images/hoteles/estelar_altamira/estelar_altamira_4.jpg": "d861cebc9690ef4521099dea1cf790dd",
"assets/assets/images/hoteles/estelar_altamira/estelar_altamira_5.jpg": "793f766a004fe376add0f4b3971df81d",
"assets/assets/images/hoteles/estelar_altamira/estelar_altamira_6.jpg": "6cc9f7f95547fa8e98ed065ec99af071",
"assets/assets/images/hoteles/estelar_altamira/estelar_altamira_7.jpg": "fab35c0280d35e62871bd2cf8d68716b",
"assets/assets/images/hoteles/estelar_altamira/estelar_altamira_8.jpg": "b361b748fb581259f5dfe6a3a36030fc",
"assets/assets/images/hoteles/estelar_altamira/estelar_altamira_9.jpg": "0cf8cdc63dca8bbd4b4c351010a0b722",
"assets/assets/images/hoteles/estelar_altamira.jpg": "3618b380880f7796abc9c998a0b22b09",
"assets/assets/images/hoteles/irotama_lago/irotama_lago_10.jpg": "c6a7b5691d53ef5f03d237bb8700033b",
"assets/assets/images/hoteles/irotama_lago/irotama_lago_2.jpg": "37c2958f7cf2422673f327703198e9f1",
"assets/assets/images/hoteles/irotama_lago/irotama_lago_3.jpg": "aa4cae2af4b64cc42f16a85919389567",
"assets/assets/images/hoteles/irotama_lago/irotama_lago_4.jpg": "a464c1a190b60d5186bd519c838c9192",
"assets/assets/images/hoteles/irotama_lago/irotama_lago_5.jpg": "3c86ec7c8edcfd3e1131460a402b230f",
"assets/assets/images/hoteles/irotama_lago/irotama_lago_6.jpg": "d2524a2ee1a9d98793c3515b4f97d2bb",
"assets/assets/images/hoteles/irotama_lago/irotama_lago_7.jpg": "2199a02a68c0f299da876931449030e2",
"assets/assets/images/hoteles/irotama_lago/irotama_lago_8.jpg": "59da0dc144ab0bd3faa2f732aadc025c",
"assets/assets/images/hoteles/irotama_lago/irotama_lago_9.jpg": "766d121b1402e9c19fe19c52b80ced5c",
"assets/assets/images/hoteles/irotama_lago.jpg": "8a7eee7560e0d44937a3eddfbb0e241e",
"assets/assets/images/hoteles/las_americas_torre_del_mar/las_americas_torre_del_mar_10.jpg": "8c80beb2106fe6ce8cbb5c88852e4243",
"assets/assets/images/hoteles/las_americas_torre_del_mar/las_americas_torre_del_mar_2.jpg": "9cba296dca3f3419a362cb87ebf2a93d",
"assets/assets/images/hoteles/las_americas_torre_del_mar/las_americas_torre_del_mar_3.jpg": "c775ab5cfe795a250b24b6dbec92fcd3",
"assets/assets/images/hoteles/las_americas_torre_del_mar/las_americas_torre_del_mar_4.jpg": "4123d2aaec0e586454b401ce4606e058",
"assets/assets/images/hoteles/las_americas_torre_del_mar/las_americas_torre_del_mar_5.jpg": "e8f4e05bb039b99f98ca351757727873",
"assets/assets/images/hoteles/las_americas_torre_del_mar/las_americas_torre_del_mar_6.jpg": "8225d92cf1056b66c3f00513f8c964ec",
"assets/assets/images/hoteles/las_americas_torre_del_mar/las_americas_torre_del_mar_7.jpg": "8a51551995d2d06682f70b1bde7bf95f",
"assets/assets/images/hoteles/las_americas_torre_del_mar/las_americas_torre_del_mar_8.jpg": "52096db7b00f6b8af8b7ae2d5324bcd4",
"assets/assets/images/hoteles/las_americas_torre_del_mar/las_americas_torre_del_mar_9.jpg": "6b90a64b0d8f693dd9480f70e001670a",
"assets/assets/images/hoteles/las_americas_torre_del_mar.jpg": "9a047f5f7610918b1a7ca948f423b9a6",
"assets/assets/images/hoteles/nh_cali_royale/nh_cali_royale_2.jpg": "b1fa0482e1ae590d9e0e58665b9e497f",
"assets/assets/images/hoteles/nh_cali_royale/nh_cali_royale_3.jpg": "af89e1a032b32e1f190f1ea9ea761da9",
"assets/assets/images/hoteles/nh_cali_royale/nh_cali_royale_4.jpg": "706c7bad71d13d3b207b3b0c204fb30b",
"assets/assets/images/hoteles/nh_cali_royale/nh_cali_royale_5.jpg": "becacc8ada5b22f401081dd1aa029f85",
"assets/assets/images/hoteles/nh_cali_royale/nh_cali_royale_6.jpg": "f504c044a005fd2a3fdde561b2d4b720",
"assets/assets/images/hoteles/nh_cali_royale/nh_cali_royale_7.jpg": "658a6e2016673d3290a91e05217a20e9",
"assets/assets/images/hoteles/nh_cali_royale/nh_cali_royale_8.jpg": "895a73866c8b50333058acbd5642720b",
"assets/assets/images/hoteles/nh_cali_royale/nh_cali_royale_9.jpg": "1de0ed3f05ca9dbb8df988025d13bcf6",
"assets/assets/images/hoteles/nh_cali_royale.jpg": "6240b21c86b8bfb2c1aab47ce3d8bec0",
"assets/assets/images/hoteles/san_fernando_plaza/san_fernando_plaza_10.jpg": "0a140461345ff3e944f3d28f06191ea8",
"assets/assets/images/hoteles/san_fernando_plaza/san_fernando_plaza_2.jpg": "75da012c47bc4bab4e19299d93f9f8b2",
"assets/assets/images/hoteles/san_fernando_plaza/san_fernando_plaza_3.jpg": "de8020afdbc3598b4480e666c352232f",
"assets/assets/images/hoteles/san_fernando_plaza/san_fernando_plaza_4.jpg": "f8e9f15e138bde1656e17c6f87e9065c",
"assets/assets/images/hoteles/san_fernando_plaza/san_fernando_plaza_5.jpg": "4319b781bb55b78478eb5d8aba532b96",
"assets/assets/images/hoteles/san_fernando_plaza/san_fernando_plaza_6.jpg": "b3000c124d08e4f15f87e48ebb084cfb",
"assets/assets/images/hoteles/san_fernando_plaza/san_fernando_plaza_7.jpg": "6ae3df6ff6732717c5ff60e6da76b76f",
"assets/assets/images/hoteles/san_fernando_plaza/san_fernando_plaza_8.jpg": "ff797f19b980013f64b28b8e35adb0dd",
"assets/assets/images/hoteles/san_fernando_plaza/san_fernando_plaza_9.jpg": "12309a2ef636730413787cbf319d1a5a",
"assets/assets/images/hoteles/san_fernando_plaza.jpg": "1c9926e84de8c2bd3b84fa8f57aa27e1",
"assets/assets/images/hoteles/sonesta_bogota/sonesta_bogota_10.jpg": "f2d2a1cddbe6d6f67c8672e1b508d682",
"assets/assets/images/hoteles/sonesta_bogota/sonesta_bogota_2.jpg": "c89d63b5d8e2f44ab11da7aa4132a84f",
"assets/assets/images/hoteles/sonesta_bogota/sonesta_bogota_3.jpg": "98208ea4f60c206362ce1e7f15505c93",
"assets/assets/images/hoteles/sonesta_bogota/sonesta_bogota_4.jpg": "3d74178d017966d90813f4e44e355161",
"assets/assets/images/hoteles/sonesta_bogota/sonesta_bogota_5.jpg": "1280a30e3d5324bb1bb99323ce376ea2",
"assets/assets/images/hoteles/sonesta_bogota/sonesta_bogota_6.jpg": "b7b1ed49a331c9806d9150266eb023a5",
"assets/assets/images/hoteles/sonesta_bogota/sonesta_bogota_7.jpg": "1d7d25ab97bcffd419f1aa9bc3e8fb0a",
"assets/assets/images/hoteles/sonesta_bogota/sonesta_bogota_8.jpg": "abf551b41d061697d75dd3da543bd7c2",
"assets/assets/images/hoteles/sonesta_bogota/sonesta_bogota_9.jpg": "a37950ec6ad7ef3c8e7e132a97863f86",
"assets/assets/images/hoteles/sonesta_bogota.jpg": "c60e5d699ae52fba1a361ea042deb13a",
"assets/assets/images/hoteles/sonesta_ibague/sonesta_ibague_10.jpg": "bdff4ba60b9c45b7523a6f37c93a31e3",
"assets/assets/images/hoteles/sonesta_ibague/sonesta_ibague_2.jpg": "0a12a54c91ac23773b44ebf231e91581",
"assets/assets/images/hoteles/sonesta_ibague/sonesta_ibague_3.jpg": "ad7b284599d38b7de4a5e6911c9ff8e1",
"assets/assets/images/hoteles/sonesta_ibague/sonesta_ibague_4.jpg": "53d8c05e80fa76684ef351a1efb5e625",
"assets/assets/images/hoteles/sonesta_ibague/sonesta_ibague_5.jpg": "fc8604d2066ef663762be7e7d4ea1bda",
"assets/assets/images/hoteles/sonesta_ibague/sonesta_ibague_6.jpg": "3cb10926e286c22b6d54a845d5aaa613",
"assets/assets/images/hoteles/sonesta_ibague/sonesta_ibague_7.jpg": "bf3444df7a55cd8fed4dbff62da43dc8",
"assets/assets/images/hoteles/sonesta_ibague/sonesta_ibague_8.jpg": "92f0aa82a4477aa8388485b80be16f8c",
"assets/assets/images/hoteles/sonesta_ibague/sonesta_ibague_9.jpg": "b26556eb28194e1caf9ab85bfa220d2a",
"assets/assets/images/hoteles/sonesta_ibague.jpg": "f8e265322064d100501597b347eb50d5",
"assets/assets/images/hoteles/suma_wasi/suma_wasi_10.jpg": "20b0befff660e1a8e4d91f407dfd6e0f",
"assets/assets/images/hoteles/suma_wasi/suma_wasi_2.jpg": "7c1918f0f5f165866fb7ce4588dc9367",
"assets/assets/images/hoteles/suma_wasi/suma_wasi_3.jpg": "7beaca15fb4473422891e5e22fc0d884",
"assets/assets/images/hoteles/suma_wasi/suma_wasi_4.jpg": "49ce44784e100e3845aa0931a15fa9bc",
"assets/assets/images/hoteles/suma_wasi/suma_wasi_5.jpg": "07aec06e23006272d2d6382e1a822e99",
"assets/assets/images/hoteles/suma_wasi/suma_wasi_6.jpg": "a0464c07c3684baeeeab1bbe41ea8d24",
"assets/assets/images/hoteles/suma_wasi/suma_wasi_7.jpg": "6126e2733602a1dbf1f30ed57c414e32",
"assets/assets/images/hoteles/suma_wasi/suma_wasi_8.jpg": "dc0bfaafec27dc469844ea5f6a98aad7",
"assets/assets/images/hoteles/suma_wasi/suma_wasi_9.jpg": "d39a75d96220b4a1a01709471f07841c",
"assets/assets/images/hoteles/suma_wasi.jpg": "8fa77e768872480287e1b9b719be5c47",
"assets/assets/images/logo.png": "c874ba0ab55d50c41d8a16a9c1a4496f",
"assets/assets/images/motel/piramides_de_cristal.jpg": "570b396014086ada10efe570e46b162f",
"assets/assets/images/motel/ultimo_del_semana.jpg": "a1ca8eedf11029d1ce71d11215462cbb",
"assets/assets/images/motel.jpg": "5c4242266f3b5c5769dc668681f6a6a5",
"assets/assets/images/paquetes.jpg": "0b10fbd538e4316a2c384abfb8af932d",
"assets/assets/images/plane.png": "30dfe61ad54172d3deba357dec03b1e3",
"assets/assets/images/restaurante.jpg": "7a49ef63a7b74460fc90d32184e58ab7",
"assets/assets/images/restaurantes/arepas_con_todo_de_la_42.jpg": "45047edb70554e677b0229d8aad15e7a",
"assets/assets/images/restaurantes/el_rancherito.jpg": "03a9caa6836a46f981af9dfb10c09820",
"assets/assets/images/restaurantes/encanto_del_mar.jpg": "7076e729530f15afb96d6fc58f9e7f95",
"assets/assets/images/restaurantes/patakonos.jpg": "bced3108fc2b5642e381bf30b960b7c2",
"assets/assets/images/restaurantes/spoleto.jpg": "bc96c83f1a8564864bd3e1529096a3c3",
"assets/assets/images/restaurantes/sr_wok.jpg": "9a2fa3e6a8a88720312ef1074dbb1c5d",
"assets/assets/images/restaurantes/tamales_de_la_pola.jpg": "650f837b2c80600275ea189a44b79079",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "4fb0a4eea250693813d0578ebce73457",
"assets/NOTICES": "998bca6511751e62ccc031efd2e0be38",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "728b2d477d9b8c14593d4f9b82b484f3",
"canvaskit/canvaskit.js.symbols": "bdcd3835edf8586b6d6edfce8749fb77",
"canvaskit/canvaskit.wasm": "7a3f4ae7d65fc1de6a6e7ddd3224bc93",
"canvaskit/chromium/canvaskit.js": "8191e843020c832c9cf8852a4b909d4c",
"canvaskit/chromium/canvaskit.js.symbols": "b61b5f4673c9698029fa0a746a9ad581",
"canvaskit/chromium/canvaskit.wasm": "f504de372e31c8031018a9ec0a9ef5f0",
"canvaskit/skwasm.js": "ea559890a088fe28b4ddf70e17e60052",
"canvaskit/skwasm.js.symbols": "e72c79950c8a8483d826a7f0560573a1",
"canvaskit/skwasm.wasm": "39dd80367a4e71582d234948adc521c0",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "83d881c1dbb6d6bcd6b42e274605b69c",
"flutter_bootstrap.js": "2d38b5194d8b8deb57ead3d4e6a3a7c4",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "acfffd1a083ede0eda1ab3d5f3f26ff8",
"/": "acfffd1a083ede0eda1ab3d5f3f26ff8",
"main.dart.js": "3c19e399ad5492ec7a15c9e38461a9bc",
"manifest.json": "bf24c84c3bf99672a631c4f84464e793",
"version.json": "15235b5108d6a877ef74fe3317a96bf7"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
