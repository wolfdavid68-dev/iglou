import { ScrollViewStyleReset, useServerDocumentContext } from 'expo-router/html';
import { type PropsWithChildren } from 'react';

/**
 * Page HTML de la version web (rendue au moment de l'export, jamais dans le
 * navigateur). Les balises Apple permettent d'ajouter l'app à l'écran
 * d'accueil d'un iPhone et de l'ouvrir en plein écran, comme une vraie app ;
 * le manifeste fait de même pour Chrome.
 *
 * `headNodes` et `bodyNodes` portent les styles et les scripts de l'app : sans
 * eux, l'export réussit mais la page reste blanche (depuis le SDK 58).
 */
export default function Root({ children }: PropsWithChildren) {
  const { bodyAttributes, bodyNodes, htmlAttributes, headNodes } = useServerDocumentContext();

  return (
    <html lang="fr" {...htmlAttributes}>
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no, viewport-fit=cover" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-title" content="Iglou" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="theme-color" content="#F7F9FB" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#0B1220" media="(prefers-color-scheme: dark)" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        {/* Chrome (Android, ordinateur) : rend l'app installable. */}
        <link rel="manifest" href="/manifest.webmanifest" />
        <ScrollViewStyleReset />
        {headNodes}
      </head>
      <body {...bodyAttributes}>
        {children}
        {bodyNodes}
      </body>
    </html>
  );
}
