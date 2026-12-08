/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-afac4cd2'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "pwa-maskable-512x512.png",
    "revision": "f87d71b60f66b55516d42fb1ba66553e"
  }, {
    "url": "pwa-512x512.png",
    "revision": "e372a49ad6a987fa13739848f8b6c5dc"
  }, {
    "url": "pwa-192x192.png",
    "revision": "8d9075de00c11affa48bf62fd896c177"
  }, {
    "url": "index.html",
    "revision": "d12b5e12fa822ed1b731af7f56ae04ef"
  }, {
    "url": "favicon.ico",
    "revision": "10e3fc024b365916c9b9415f9cf39432"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "ecc24e5203373835ef1a15c93778ba67"
  }, {
    "url": "assets/workbox-window.prod.es5-Bd17z0YL.js",
    "revision": null
  }, {
    "url": "assets/index-r763Y2HW.css",
    "revision": null
  }, {
    "url": "assets/index-ZfHbdkWS.js",
    "revision": null
  }, {
    "url": "assets/favicon-aUx90Z_r.ico",
    "revision": null
  }, {
    "url": "assets/aistudio/sce_2030aa2e.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/lights-out-logo_138726b4.jpg",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "ecc24e5203373835ef1a15c93778ba67"
  }, {
    "url": "favicon.ico",
    "revision": "10e3fc024b365916c9b9415f9cf39432"
  }, {
    "url": "pwa-192x192.png",
    "revision": "8d9075de00c11affa48bf62fd896c177"
  }, {
    "url": "pwa-512x512.png",
    "revision": "e372a49ad6a987fa13739848f8b6c5dc"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "f87d71b60f66b55516d42fb1ba66553e"
  }, {
    "url": "manifest.webmanifest",
    "revision": "3d37cb18e55687c68409e4246cd2baa3"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "google-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "gstatic-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
