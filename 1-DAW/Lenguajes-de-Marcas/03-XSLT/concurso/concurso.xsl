<?xml version="1.0" encoding="UTF-8"?>

<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

  <xsl:output method="html" encoding="utf-8" indent="yes"/>
  <xsl:key name="provincia" match="participante" use="provincia"/>
  <xsl:template match="/">
    <html lang="es">
      <head>
        <meta charset="UTF-8"/>
        <title>Participantes</title>
        <link rel="stylesheet" href="estilos.css"/>
      </head>
      <body>
        <div class="header">
          <h1>Información del concurso</h1>
        </div>
        <main>
          <h2>Listado de Participantes</h2>
          <ol class="participantes">
            <xsl:for-each select="//participante">
              <li>
                <xsl:value-of select="apellidos"/>
                <xsl:text>, </xsl:text>
                <xsl:value-of select="nombre"/>
                <xsl:text>. (</xsl:text>
                <xsl:value-of select="@codigo"/>
                <xsl:text>) - </xsl:text>
                <xsl:value-of select="puntos"/>
                <xsl:text> puntos</xsl:text>
              </li>
            </xsl:for-each>
          </ol>
          <h2>5 - Mejores participantes con más de 20 puntos</h2>
          <table class="participantes-t ancho">
            <thead>
              <tr>
                <th>Posición</th>
                <th>Participante</th>
                <th>Puntos</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="//participante[puntos &gt; 20]">
                <xsl:sort select="puntos" data-type="number" order="descending"/>
                <xsl:if test="position()&lt;= 5">
                  <tr>
                    <td>
                      <xsl:value-of select="position()"/>
                    </td>
                    <td>
                      <xsl:value-of select="apellidos"/>
                      <xsl:text>, </xsl:text>
                      <xsl:value-of select="nombre"/>
                    </td>
                    <td>
                      <xsl:value-of select="puntos"/>
                    </td>
                  </tr>
                </xsl:if>
              </xsl:for-each>
            </tbody>
          </table>
          <div class="estad">
          <h2>Estadísticas</h2>
          <ul>
            <li>
              <span>Número total de participantes: </span>
              <span class="stats">
              <xsl:value-of select="count(//participante)"/>
              </span>
            </li>
            <li>
              <span>Puntuación media: </span>
              <span class="stats">
                <xsl:value-of select="format-number(sum(//participante/puntos) div count(//participante),'0.0')"/>
              </span>
            </li>
            <li>
              <span>Participantes de 18 a 35 años: </span>
              <span class="stats">
                <xsl:value-of select="count(//participante[edad &gt;= 18 and edad &lt;= 35])"/>
                <xsl:text> (</xsl:text>
                <xsl:value-of select="format-number(count(//participante[edad &gt;= 18 and edad &lt;= 35]) div count(//participante) * 100, '0.00')"/>
                <xsl:text>%)</xsl:text>
              </span>
            </li>
            <li>
              <span>Participantes de 36 a 55 años: </span>
              <span class="stats">
                <xsl:value-of select="count(//participante[edad &gt;= 36 and edad &lt;= 55])"/>
                <xsl:text> (</xsl:text>
                <xsl:value-of select="format-number(count(//participante[edad &gt;= 36 and edad &lt;= 55]) div count(//participante) * 100, '0.00')"/>
                <xsl:text>%)</xsl:text>
              </span>
            </li>
            <li>
              <span>Participantes de más de 55 años: </span>
              <span class="stats">
                <xsl:value-of select="count(//participante[edad &gt; 55])"/>
                <xsl:text> (</xsl:text>
                <xsl:value-of select="format-number(count(//participante[edad &gt; 55]) div count(//participante) * 100, '0.00')"/>
                <xsl:text>%)</xsl:text>
              </span>
            </li>
          </ul>
          <table class="participantes-t">
            <thead>
              <tr>
                <th>Provincia</th>
                <th>Nº Participantes</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="//participante[generate-id() = generate-id(key('provincia', provincia)[1])]">
                <tr>
                  <td>
                    <xsl:value-of select="provincia"/>
                  </td>
                  <td>
                    <xsl:value-of select="count(key('provincia', provincia))"/>
                  </td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>
        </div>
        </main>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>