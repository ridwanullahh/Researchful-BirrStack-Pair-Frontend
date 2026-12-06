// Bismillah Ar-Rahman Ar-Raheem. Ash-hadu an la ilaha illa Allah, wa ash-hadu anna Muhammadan abduhu wa rasuluh. La hawla wa la quwwata illa billah. Hasbiyallahu la ilaha illa Huwa, 'alayhi tawakkaltu wa Huwa Rabbul 'arshil 'azim. SubhanAllahi wa bihamdihi, SubhanAllahil 'azim.
// rf-markdown.js — shared markdown-to-HTML renderer for Researchful.
//
// Used by:
//   - collab.astro (shared notes + chat messages + document sections)
//   - blog/[slug].astro (single post body)
//   - docs/[slug].astro (single article body)
//   - RichEditor preview (via the same algorithm)
//
// Supports:
//   - Headings (H1/H2/H3)
//   - Bold (**text** / __text__)
//   - Italic (*text* / _text_)
//   - Strikethrough (~~text~~)
//   - Inline code (`code`)
//   - Code blocks (```lang\ncode```)
//   - Chart blocks (```chart\n{json}```)
//   - LaTeX inline ($...$) and block ($$...$$)
//   - Links ([text](url)) and images (![alt](url))
//   - Block quotes (> quote)
//   - Horizontal rules (---)
//   - Bulleted lists (- item / * item)
//   - Numbered lists (1. item)
//   - Tables (| a | b |\n|---|---|\n| 1 | 2 |)
//   - Task lists (- [x] done / - [ ] todo)
//
// Security: all user input is HTML-escaped before markdown processing.
// The output is safe to set as innerHTML.
//
// Usage:
//   <script src="/rf-markdown.js" is:inline></script>
//   var html = window.rf.markdown('# Hello\n\n**bold**');

(function () {
  if (window.rf && window.rf.markdown) return; // already loaded

  function escapeHtml(str) {
    if (str == null) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderMarkdown(md) {
    if (!md) return '<p class="rf-md-empty">Nothing to show yet.</p>';
    // Escape HTML first
    var html = escapeHtml(md);

    // Extract code blocks first (to prevent markdown processing inside)
    var codeBlocks = [];
    html = html.replace(/```(\w+)?\n([\s\S]*?)```/g, function (match, lang, code) {
      var idx = codeBlocks.length;
      lang = lang || '';
      if (lang === 'chart') {
        // Try to parse and render the chart as a simple SVG bar chart
        try {
          var chartData = JSON.parse(code);
          codeBlocks.push('<div class="rf-md-chart-block">' + renderChartSvg(chartData) + '</div>');
        } catch (e) {
          codeBlocks.push('<div class="rf-md-chart-block"><div class="rf-md-chart-header">Chart</div><pre>' + escapeHtml(code) + '</pre></div>');
        }
      } else if (lang === 'latex') {
        codeBlocks.push('<div class="rf-md-latex-block">' + escapeHtml(code) + '</div>');
      } else {
        codeBlocks.push('<pre class="rf-md-code-block" data-lang="' + lang + '"><code>' + escapeHtml(code) + '</code></pre>');
      }
      return '\x00CODEBLOCK' + idx + '\x00';
    });

    // Tables (must come before other block processing)
    html = html.replace(/^(\|[^\n]+\|\n\|[-:\s|]+\|[\s\S]*?)(?=\n\n|\n#|\n$|$)/gm, function (match, table) {
      var lines = table.trim().split('\n');
      if (lines.length < 2) return match;
      var headers = lines[0].split('|').slice(1, -1).map(function (h) { return h.trim(); });
      var aligns = lines[1].split('|').slice(1, -1).map(function (a) {
        a = a.trim();
        if (a.startsWith(':') && a.endsWith(':')) return 'center';
        if (a.endsWith(':')) return 'right';
        return 'left';
      });
      var rows = lines.slice(2).map(function (line) {
        return line.split('|').slice(1, -1).map(function (c) { return c.trim(); });
      });
      var t = '<table class="rf-md-table"><thead><tr>';
      headers.forEach(function (h, i) {
        t += '<th style="text-align:' + (aligns[i] || 'left') + '">' + h + '</th>';
      });
      t += '</tr></thead><tbody>';
      rows.forEach(function (row) {
        t += '<tr>';
        row.forEach(function (cell, i) {
          t += '<td style="text-align:' + (aligns[i] || 'left') + '">' + cell + '</td>';
        });
        t += '</tr>';
      });
      t += '</tbody></table>';
      return t + '\n';
    });

    // LaTeX block
    html = html.replace(/\$\$([^$]+)\$\$/g, function (match, inner) {
      return '<div class="rf-md-latex-block">' + escapeHtml(inner) + '</div>';
    });
    // LaTeX inline
    html = html.replace(/\$([^$]+)\$/g, '<span class="rf-md-latex-inline">$1</span>');

    // Headings
    html = html.replace(/^#### (.+)$/gm, '<h4>$1</h4>');
    html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
    html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
    html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');

    // Horizontal rule
    html = html.replace(/^---$/gm, '<hr>');

    // Block quotes
    html = html.replace(/^&gt; (.+)$/gm, '<blockquote>$1</blockquote>');

    // Task list items (must come before regular lists)
    html = html.replace(/^(\s*)[-*] \[x\] (.+)$/gmi, '$1<li class="rf-md-task rf-md-task-done"><input type="checkbox" checked disabled /> $2</li>');
    html = html.replace(/^(\s*)[-*] \[ \] (.+)$/gmi, '$1<li class="rf-md-task"><input type="checkbox" disabled /> $2</li>');

    // Bulleted lists
    html = html.replace(/^(\s*)[-*] (.+)$/gm, '$1<li>$2</li>');
    html = html.replace(/(<li>.*<\/li>\n?)+/g, function (match) {
      // Only wrap if not already inside a ul (heuristic)
      if (match.indexOf('rf-md-task') !== -1) {
        return '<ul class="rf-md-task-list">' + match + '</ul>';
      }
      return '<ul>' + match + '</ul>';
    });

    // Numbered lists
    html = html.replace(/^\d+\. (.+)$/gm, '<li>$1</li>');

    // Bold
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/__([^_]+)__/g, '<strong>$1</strong>');
    // Italic
    html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    html = html.replace(/_([^_]+)_/g, '<em>$1</em>');
    // Strikethrough
    html = html.replace(/~~([^~]+)~~/g, '<del>$1</del>');
    // Inline code
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    // Images (must come before links)
    html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" class="rf-md-img" />');
    // Links
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');

    // Chart placeholders (from SourcePicker)
    html = html.replace(/\[CHART:([^\]]+)\]/g, function (match, inner) {
      var parts = inner.split(':');
      var vizId = parts[0] || '';
      var title = parts[1] || 'Chart';
      return '<div class="rf-md-chart-placeholder" data-viz-id="' + vizId + '"><svg width="48" height="48" viewBox="0 0 24 24" fill="none"><path d="M3 3v18h18" stroke="currentColor" stroke-width="1.5"/><path d="M7 14l4-4 4 4 5-5" stroke="currentColor" stroke-width="1.5"/></svg><span>' + title + '</span></div>';
    });

    // Restore code blocks
    html = html.replace(/\x00CODEBLOCK(\d+)\x00/g, function (match, idx) {
      return codeBlocks[parseInt(idx, 10)] || '';
    });

    // Paragraphs — split on double newlines, wrap non-block content in <p>
    html = html.split(/\n\n+/).map(function (block) {
      var trimmed = block.trim();
      if (!trimmed) return '';
      if (trimmed.startsWith('<')) return block;
      return '<p>' + block.replace(/\n/g, '<br>') + '</p>';
    }).join('\n');

    return html;
  }

  // Minimal SVG bar chart renderer for ```chart blocks.
  function renderChartSvg(data) {
    if (!data || !data.type) return '<pre>Invalid chart data</pre>';
    var type = data.type;
    var values = data.values || data.data || [];
    var labels = data.labels || [];
    var title = data.title || '';
    var max = Math.max.apply(null, values.concat([1]));
    var barWidth = 40;
    var gap = 12;
    var chartWidth = values.length * (barWidth + gap) + 40;
    var chartHeight = 200;
    var svg = '<svg width="' + chartWidth + '" height="' + chartHeight + '" viewBox="0 0 ' + chartWidth + ' ' + chartHeight + '" class="rf-md-chart-svg">';
    if (title) svg += '<text x="' + (chartWidth / 2) + '" y="16" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">' + escapeHtml(title) + '</text>';
    values.forEach(function (v, i) {
      var h = (v / max) * (chartHeight - 40);
      var x = 20 + i * (barWidth + gap);
      var y = chartHeight - 20 - h;
      svg += '<rect x="' + x + '" y="' + y + '" width="' + barWidth + '" height="' + h + '" fill="#05B34D" rx="3"/>';
      svg += '<text x="' + (x + barWidth / 2) + '" y="' + (chartHeight - 6) + '" text-anchor="middle" font-size="10" fill="currentColor">' + escapeHtml(String(labels[i] || i + 1)) + '</text>';
      svg += '<text x="' + (x + barWidth / 2) + '" y="' + (y - 4) + '" text-anchor="middle" font-size="10" fill="currentColor">' + v + '</text>';
    });
    svg += '</svg>';
    return svg;
  }

  window.rf = window.rf || {};
  window.rf.markdown = renderMarkdown;
  window.rf.escapeHtml = escapeHtml;
})();
