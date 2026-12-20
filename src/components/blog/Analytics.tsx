import Script from 'next/script'

import { siteUrl } from '@/lib/site'

/**
 * The same GA4 property as the pages of bento212.com. It also keeps `bento_attr`, which those pages'
 * contact form sends along: without it, a lead who arrived on an article is credited to the next page.
 * Runs on the public host only, so previews on the CMS host and local work are never counted.
 */
export const analyticsScript = (id: string, host: string): string => `if(location.hostname===${JSON.stringify(host)}){
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
gtag('js',new Date());gtag('config',${JSON.stringify(id)});
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+${JSON.stringify(id)};document.head.appendChild(s);
try{if(!sessionStorage.getItem('bento_attr')){
var q=new URLSearchParams(location.search),a={landing:location.pathname+location.search,referrer:''};
if(document.referrer&&new URL(document.referrer).host!==location.host)a.referrer=document.referrer;
['utm_source','utm_medium','utm_campaign','utm_term','gclid','fbclid'].forEach(function(k){if(q.get(k))a[k]=q.get(k)});
sessionStorage.setItem('bento_attr',JSON.stringify(a))}}catch(e){}
}`

/** Off without GA4_ID (read when a page is generated, so it is set on the server, not at build time). */
export const Analytics = () => {
  const id = process.env.GA4_ID
  if (!id || !/^G-[A-Z0-9]+$/.test(id)) return null
  return (
    <Script id="analytics" strategy="afterInteractive">
      {analyticsScript(id, new URL(siteUrl()).hostname)}
    </Script>
  )
}
