import { Html, Head, Main, NextScript } from 'next/document'
export default function Document(){
  return (
    <Html lang="sv">
      <Head>
        <link rel="manifest" href="/manifest.webmanifest" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
        <meta name="theme-color" content="#0aa3b8" />
        <script dangerouslySetInnerHTML={{__html:`
          window.addEventListener('beforeinstallprompt',(e)=>{e.preventDefault();(window).deferredPrompt=e;});
        `}} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
