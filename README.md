# Política de Privacidad de GuineaDev

Sitio bilingüe para la política marco de BusinessControl, CattleMarket Mobile —incluidas sus versiones de prueba—, Bookit Mobile y futuras aplicaciones empresariales de GuineaDev.

## Datos del responsable

Los datos legales, domicilio y correo de privacidad se encuentran centralizados en el objeto policy de src/content.ts.

Si una nueva aplicación recopila datos o tiene finalidades diferentes a las descritas, debe añadir un aviso complementario y enlazar esta política.

## Idiomas

El contenido legal en español e inglés se encuentra en src/content.ts. Ambas versiones comparten los mismos componentes y estructura.

El selector guarda la preferencia en el navegador. También se puede enlazar directamente a cada idioma:

    /?lang=es
    /?lang=en

Cuando un equipo legal modifique una sección, se deben actualizar las dos entradas correspondientes dentro de translations.

## Desarrollo

    npm install
    npm run dev
    npm run lint
    npm run build

La aplicación se genera en dist/.
