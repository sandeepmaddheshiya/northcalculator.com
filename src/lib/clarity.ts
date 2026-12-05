/**
 * Microsoft Clarity loader (ADR-032), Microsoft's standard tag. Inline so postbuild hashes it
 * into the per-page CSP; the tag itself loads async from www.clarity.ms / *.clarity.ms.
 */
export function clarityScript(id: string): string {
  return `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",${JSON.stringify(id)});`;
}
