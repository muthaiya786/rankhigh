<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet
  version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
>
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes" />
  <xsl:template match="/">
    <html lang="en">
      <head>
        <title>XML Sitemap — RankHigh Agency</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="robots" content="noindex, follow" />
        <style>
          *, *::before, *::after { box-sizing: border-box; }
          body {
            margin: 0;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            background: #f7f8fa;
            color: #0f172a;
            line-height: 1.5;
          }
          .wrap {
            max-width: 1040px;
            margin: 0 auto;
            padding: 2.5rem 1.25rem 3.5rem;
          }
          h1 {
            margin: 0 0 0.5rem;
            font-size: 1.75rem;
            font-weight: 700;
            letter-spacing: -0.02em;
          }
          .lead {
            margin: 0 0 1.5rem;
            color: #475569;
            font-size: 0.95rem;
          }
          .lead a {
            color: #1d4ed8;
            text-decoration: underline;
            text-underline-offset: 2px;
          }
          .summary {
            display: flex;
            flex-wrap: wrap;
            gap: 1.5rem;
            padding: 1rem 1.25rem;
            margin-bottom: 1.5rem;
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            font-size: 0.9rem;
            color: #334155;
          }
          .summary strong {
            color: #0f172a;
          }
          .table-wrap {
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            overflow-x: auto;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            text-align: left;
            font-size: 0.9rem;
          }
          th {
            padding: 0.75rem 1rem;
            background: #f1f5f9;
            border-bottom: 1px solid #e2e8f0;
            font-weight: 600;
            color: #334155;
            white-space: nowrap;
          }
          td {
            padding: 0.75rem 1rem;
            border-bottom: 1px solid #e2e8f0;
            vertical-align: top;
            color: #334155;
          }
          tr:last-child td {
            border-bottom: none;
          }
          td a {
            color: #1d4ed8;
            text-decoration: none;
            word-break: break-word;
          }
          td a:hover {
            text-decoration: underline;
          }
          .num {
            font-variant-numeric: tabular-nums;
            white-space: nowrap;
          }
          .note {
            margin-top: 1.25rem;
            font-size: 0.85rem;
            color: #475569;
          }
        </style>
      </head>
      <body>
        <main class="wrap">
          <h1>XML Sitemap — RankHigh Agency</h1>
          <p class="lead">
            Generated for <a href="https://rankhigh-gamma.vercel.app/">rankhigh-gamma.vercel.app</a> to help
            Google and other search engines discover every page and image.
          </p>
          <div class="summary">
            <span><strong>Total URLs:</strong> <xsl:value-of select="count(sitemap:urlset/sitemap:url)" /></span>
            <span><strong>Total Images:</strong> <xsl:value-of select="count(sitemap:urlset/sitemap:url/image:image)" /></span>
            <span><strong>Format:</strong> Sitemap 0.9 + Google Image Sitemap 1.1</span>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>URL</th>
                  <th>Images</th>
                  <th>Priority</th>
                  <th>Change Freq</th>
                  <th>Last Modified</th>
                </tr>
              </thead>
              <tbody>
                <xsl:for-each select="sitemap:urlset/sitemap:url">
                  <tr>
                    <td>
                      <a href="{sitemap:loc}">
                        <xsl:value-of select="sitemap:loc" />
                      </a>
                    </td>
                    <td class="num">
                      <xsl:value-of select="count(image:image)" />
                    </td>
                    <td class="num">
                      <xsl:value-of select="sitemap:priority" />
                    </td>
                    <td>
                      <xsl:value-of select="sitemap:changefreq" />
                    </td>
                    <td class="num">
                      <xsl:value-of select="sitemap:lastmod" />
                    </td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </div>
          <p class="note">
            Submit <strong>https://rankhigh-gamma.vercel.app/sitemap.xml</strong> inside Google Search
            Console under <em>Indexing &gt; Sitemaps</em>. Search engines read the underlying XML
            directly; this stylesheet only formats the view in a web browser.
          </p>
        </main>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
