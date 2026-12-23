/**
 * Google Analytics, downloaded late (#995; owner, 2026-12-23). The preset loads Google's 183 KB script
 * in the page head. Here the same calls are queued straight away, and the script itself is fetched on
 * the first scroll, tap or key press, or DELAY_MS after the page has loaded, whichever is first. A
 * visitor who leaves before that is not counted.
 *
 * The first page view is sent with its own address, because the tap that starts the download may
 * already have moved the reader to another page. Later page views still come from the preset's own
 * client module.
 */
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
export const DELAY_MS = 8000;

export function snippet(id) {
  return `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('js',new Date());gtag('config','${id}',{anonymize_ip:true,send_page_view:false});
gtag('event','page_view',{page_location:location.href,page_title:document.title});
(function(){var done=false,ev=['scroll','pointerdown','keydown'];
function go(){if(done)return;done=true;ev.forEach(function(e){removeEventListener(e,go)});
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${id}';document.head.appendChild(s);}
ev.forEach(function(e){addEventListener(e,go,{passive:true})});
function wait(){setTimeout(go,${DELAY_MS})}
if(document.readyState==='complete')wait();else addEventListener('load',wait);})();`;
}

export default function deferredGtagPlugin(_context, { trackingID }) {
  if (process.env.NODE_ENV !== 'production') return null;
  return {
    name: 'deferred-gtag',
    getClientModules() {
      return [require.resolve('@docusaurus/plugin-google-gtag/lib/gtag.js')];
    },
    injectHtmlTags() {
      return { headTags: [{ tagName: 'script', innerHTML: snippet(trackingID) }] };
    },
  };
}
