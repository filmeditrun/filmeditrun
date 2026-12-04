import React from "react";
import { defineConfig, wrapFieldsWithMeta } from "tinacms";

const RangeSlider = wrapFieldsWithMeta(({ input }: any) => {
  const val = input.value !== undefined && input.value !== null && input.value !== "" ? Number(input.value) : 50;
  return React.createElement(
    "div",
    { className: "flex items-center gap-3 py-1" },
    React.createElement("input", {
      type: "range",
      min: 0,
      max: 100,
      step: 5,
      value: val,
      onChange: (e: any) => input.onChange(Number(e.target.value)),
      className: "w-full accent-amber-500 cursor-pointer h-2 bg-neutral-700 rounded-lg",
    }),
    React.createElement(
      "span",
      { className: "font-mono text-sm font-semibold w-12 text-right text-amber-400" },
      `${val}%`
    )
  );
});

const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

export default defineConfig({
  branch,

  // Needed only when deploying Tina Cloud in production; leave empty for local visual editing
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID || "",
  token: process.env.TINA_TOKEN || "",

  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "",
      publicFolder: "public",
    },
  },
  cmsCallback: (cms) => {
    if (typeof document !== "undefined") {
      const styleId = "tina-custom-admin-theme";
      if (!document.getElementById(styleId)) {
        const style = document.createElement("style");
        style.id = styleId;
        style.textContent = `
          /* ===================================================================
             AUTHENTIC STUDIO DARK THEME (PURE NATIVE CSS - ZERO INVERT HACKS)
             Deep 35mm obsidian canvas with high-legibility white text
             =================================================================== */
          html, body {
            background-color: #0c0c0f !important;
            color: #f4f4f5 !important;
            color-scheme: dark !important;
          }

          /* 0. Root Layout & Base Canvas (Neutralize Tina's hardcoded #F6F6F9 inline styles) */
          #root,
          #root > div,
          .tina-tailwind,
          div[style*="z-index: 9999"],
          div[style*="zIndex: 9999"],
          div[style*="F6F6F9"],
          div[style*="f6f6f9"],
          div[style*="246, 246, 249"],
          .flex.items-stretch.h-dvh,
          .h-dvh,
          .h-screen,
          div.w-full.relative {
            background-color: #0c0c0f !important;
            background: #0c0c0f !important;
          }

          /* 1. Surfaces & Form Containers */
          #root,
          main,
          [data-test="form"],
          [data-test*="form:"],
          [data-test^="form:"],
          .bg-white,
          .bg-gray-50,
          .bg-gray-100,
          .bg-gray-200,
          .bg-gray-300,
          [class*="bg-gray-50"],
          [class*="bg-gray-100"],
          div.relative.left-0.w-full.h-full {
            background-color: #0c0c0f !important;
          }

          /* 2. Secondary Card Panels & Wrappers */
          .shadow-inner,
          div:has(> form) {
            background-color: #121216 !important;
          }

          /* 3. Sidebar Navigation & Top Bar */
          nav,
          aside,
          header,
          .py-2.w-full,
          [data-test="sidebar"],
          [class*="sidebar"],
          div.relative.left-0.w-full.h-full > div:first-child {
            background-color: #08080a !important;
            border-color: #1f1f23 !important;
          }
          aside a:hover,
          nav a:hover,
          [data-test="sidebar"] a:hover {
            background-color: rgba(255, 255, 255, 0.06) !important;
            color: #ffffff !important;
          }

          /* 4. Text Contrast & Typography */
          h1, h2, h3, h4, h5, h6,
          label,
          span.text-gray-900,
          span.text-gray-800,
          span.text-gray-700,
          .text-gray-900,
          .text-gray-800,
          .text-gray-700,
          .text-2xl.font-sans,
          h3.text-gray-700,
          h3.font-sans,
          [class*="text-gray-900"],
          [class*="text-gray-800"],
          [class*="text-gray-700"] {
            color: #ffffff !important;
          }

          /* Descriptions, welcome body, and sub-labels */
          p,
          span.text-gray-600,
          span.text-gray-500,
          span.text-gray-400,
          .text-gray-600,
          .text-gray-500,
          .text-gray-400,
          [class*="text-gray-600"],
          [class*="text-gray-500"],
          [class*="text-gray-400"] {
            color: #a1a1aa !important;
          }

          /* Welcome Screen / Dashboard Copy */
          div.p-6 {
            color: #a1a1aa !important;
            max-width: 680px !important;
            line-height: 1.6 !important;
          }

          /* 5. Borders & Dividers */
          .border,
          .border-t,
          .border-b,
          .border-l,
          .border-r,
          .border-gray-50,
          .border-gray-100,
          .border-gray-150,
          .border-gray-200,
          .border-gray-300,
          [class*="border-gray-"] {
            border-color: #1f1f23 !important;
          }

          /* 6. Form Controls: Deep Charcoal Box + Crisp White Text */
          input[type="text"],
          input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]),
          textarea,
          select,
          [data-test*="textarea"],
          [data-slate-editor="true"],
          .ProseMirror {
            background-color: #16161a !important;
            color: #ffffff !important;
            border: 1px solid #2e2e38 !important;
            border-radius: 6px !important;
            padding: 10px 14px !important;
            font-size: 14px !important;
            line-height: 1.5 !important;
            box-sizing: border-box !important;
            width: 100% !important;
          }

          input[type="text"]:focus,
          input:focus,
          textarea:focus,
          [data-slate-editor="true"]:focus {
            background-color: #1c1c22 !important;
            color: #ffffff !important;
            border-color: #f59e0b !important;
            outline: none !important;
            box-shadow: 0 0 0 2px rgba(245, 158, 11, 0.25) !important;
          }

          /* Placeholder text */
          ::placeholder,
          .placeholder-gray-300,
          .placeholder-gray-400 {
            color: #71717a !important;
          }

          /* 7. Collection List Tables */
          table,
          [role="table"],
          thead,
          tbody,
          tr,
          th,
          td {
            background-color: transparent !important;
            border-color: #1f1f23 !important;
            color: #f4f4f5 !important;
          }
          tr:hover {
            background-color: rgba(255, 255, 255, 0.04) !important;
          }

          /* Eliminate bright grey background gradients and pillars */
          :root {
            --tina-color-grey-1: #0c0c0f !important;
            --tina-color-grey-2: #0e0e12 !important;
            --tina-color-grey-3: #121216 !important;
          }
          .from-gray-50\/50,
          .to-gray-50,
          [class*="from-gray-"],
          [class*="to-gray-"],
          .bg-gradient-to-b,
          [class*="bg-gradient-"],
          .bg-gray-50,
          .bg-gray-100,
          .bg-white,
          div.relative.left-0.w-full.h-full {
            background-color: #0c0c0f !important;
            background-image: none !important;
            --tw-gradient-from: #0c0c0f !important;
            --tw-gradient-to: #0c0c0f !important;
            --tw-gradient-stops: #0c0c0f, #0c0c0f !important;
          }

          /* Full-Screen Form: Wrapper fills 100% width with dark canvas; inner form is comfortably left-aligned */
          [data-test^="form:"] {
            width: 100% !important;
            max-width: 100% !important;
            background-color: #0c0c0f !important;
          }
          body:not(.tina-split-mode) form,
          body:not(.tina-split-mode) form > div,
          body:not(.tina-split-mode) [data-test*="form"] > div,
          body:not(.tina-split-mode) .max-w-form,
          body:not(.tina-split-mode) div:has(> form) {
            max-width: 960px !important;
            margin-left: 0 !important;
            margin-right: auto !important;
            padding-left: 32px !important;
            padding-right: 32px !important;
            width: 100% !important;
            box-sizing: border-box !important;
          }

          /* Dynamic Split-Screen Layout: Left pane dynamically scales to fill available space */
          body.tina-split-mode {
            padding-right: 50vw !important;
            box-sizing: border-box !important;
            overflow-x: hidden !important;
          }
          body.tina-split-mode #root,
          body.tina-split-mode #root > div,
          body.tina-split-mode .h-dvh,
          body.tina-split-mode .h-screen {
            width: 50vw !important;
            max-width: 50vw !important;
            overflow-x: hidden !important;
            box-sizing: border-box !important;
          }

          /* The main content area next to the sidebar dynamically takes remaining space */
          body.tina-split-mode .h-dvh > div.relative,
          body.tina-split-mode .h-screen > div.relative,
          body.tina-split-mode div.relative.left-0.w-full.h-full {
            flex: 1 1 0% !important;
            min-width: 0 !important;
            max-width: 100% !important;
            overflow-x: hidden !important;
            box-sizing: border-box !important;
          }

          /* The form dynamically scales with 28px right gutter */
          body.tina-split-mode form,
          body.tina-split-mode form > div,
          body.tina-split-mode [data-test*="form"],
          body.tina-split-mode [data-test*="form"] > div,
          body.tina-split-mode [data-test^="form:"],
          body.tina-split-mode [data-test^="form:"] > div,
          body.tina-split-mode .max-w-form,
          body.tina-split-mode div:has(> form) {
            max-width: 100% !important;
            width: 100% !important;
            margin: 0 !important;
            padding-left: 16px !important;
            padding-right: 28px !important;
            box-sizing: border-box !important;
          }

          /* Input and textarea width constraints */
          body.tina-split-mode input[type="text"],
          body.tina-split-mode textarea,
          body.tina-split-mode select {
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
          }

          /* Grade Switcher collection specifically: wider layout (1280px) */
          body:not(.tina-split-mode) form:has([data-test*="theme"]),
          body:not(.tina-split-mode) [data-test*="theme"] form,
          body:not(.tina-split-mode) [data-test*="theme"] > div {
            max-width: 1280px !important;
            padding-left: 28px !important;
            padding-right: 28px !important;
          }
          body:not(.tina-split-mode) div:has(> [data-test*="theme"]) ~ div .max-w-form {
            max-width: 1280px !important;
          }

          /* Grade Switcher and Hero color swatches: 360px (half size extra) */
          button:has(> .swatch-inner),
          div.relative:has(> button > .swatch-inner),
          .swatch-inner {
            max-width: 360px !important;
          }

          /* Collection List Tables (Custom Pages, Portfolio Projects, Services) - scoped strictly to tables */
          div.relative.left-0.w-full.h-full:has(table),
          div.relative.left-0.w-full.h-full:has([role="table"]) {
            max-width: 1100px !important;
            margin-left: auto !important;
            margin-right: auto !important;
            width: 100% !important;
            padding-left: 24px !important;
            padding-right: 24px !important;
          }
          div.relative.left-0.w-full.h-full table,
          div.relative.left-0.w-full.h-full [role="table"] {
            width: 100% !important;
            table-layout: auto !important;
          }

          /* Top-left brand icon: clean white */
          svg.text-orange-500,
          svg.fill-tina-orange {
            color: #ffffff !important;
            fill: #ffffff !important;
          }
        `;
        document.head.appendChild(style);
      }

      // ─── DUAL-PANE LIVE PREVIEW DOCK INJECTION ────────────────────────
      const initPreviewDock = () => {
        if (document.getElementById("tina-preview-toggle-btn")) return;

        const getRouteForHash = (hash: string) => {
          if (!hash) return "/";
          if (hash.includes("/collections/home/")) return "/";
          if (hash.includes("/collections/cambridge/")) return "/cambridge";
          if (hash.includes("/collections/london/")) return "/london";
          if (hash.includes("/collections/services/")) return "/services";
          if (hash.includes("/collections/work/")) return "/work";
          if (hash.includes("/collections/about/")) return "/about";
          if (hash.includes("/collections/contact/")) return "/contact";
          if (hash.includes("/collections/thank-you/")) return "/thank-you";
          if (hash.includes("/collections/privacy/")) return "/privacy";
          if (hash.includes("/collections/theme/")) return "/";
          if (hash.includes("/collections/siteSettings/")) return "/";
          if (hash.includes("/collections/seoSettings/")) return "/";
          if (hash.includes("/collections/footerSettings/")) return "/";

          const serviceMatch = hash.match(/\/collections\/service\/([^\/?#]+)/);
          if (serviceMatch && serviceMatch[1]) {
            const slug = serviceMatch[1].replace(/^\d+-/, "");
            return `/services/${slug}`;
          }

          if (hash.includes("/collections/project/")) return "/work";

          const pageMatch = hash.match(/\/collections\/customPages\/([^\/?#]+)/);
          if (pageMatch && pageMatch[1]) {
            return `/${pageMatch[1]}`;
          }

          return "/";
        };

        // Create Toggle Button
        const toggleBtn = document.createElement("button");
        toggleBtn.id = "tina-preview-toggle-btn";
        toggleBtn.type = "button";
        toggleBtn.innerHTML = `<span>👁️</span> <span id="tina-preview-btn-label">Split Preview</span>`;
        Object.assign(toggleBtn.style, {
          position: "fixed",
          top: "10px",
          right: "20px",
          zIndex: "999999",
          background: "#18181b",
          color: "#f4f4f5",
          border: "1px solid #3f3f46",
          borderRadius: "9999px",
          padding: "6px 14px",
          fontSize: "12px",
          fontWeight: "600",
          fontFamily: "system-ui, sans-serif",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: "6px",
          boxShadow: "0 4px 14px rgba(0,0,0,0.4)",
          transition: "all 0.2s ease",
        });

        // Create Dock Container
        const dock = document.createElement("div");
        dock.id = "tina-preview-dock";
        Object.assign(dock.style, {
          position: "fixed",
          top: "0",
          right: "0",
          width: "50vw",
          height: "100vh",
          background: "#0a0a0c",
          borderLeft: "2px solid #27272a",
          zIndex: "999990",
          display: "none",
          flexDirection: "column",
          boxShadow: "-8px 0 24px rgba(0,0,0,0.5)",
          boxSizing: "border-box",
        });

        // Dock Header
        const header = document.createElement("div");
        Object.assign(header.style, {
          height: "46px",
          background: "#121215",
          borderBottom: "1px solid #27272a",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 12px",
          color: "#a1a1aa",
          fontSize: "12px",
          fontFamily: "system-ui, sans-serif",
          userSelect: "none",
        });

        header.innerHTML = `
          <div style="display:flex;align-items:center;gap:8px;overflow:hidden;">
            <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#22c55e;"></span>
            <span style="font-weight:600;color:#f4f4f5;">Live Preview</span>
            <span id="tina-preview-route-badge" style="background:#27272a;color:#e4e4e7;padding:2px 8px;border-radius:6px;font-family:monospace;font-size:11px;">/</span>
          </div>
          <div style="display:flex;align-items:center;gap:6px;">
            <button id="tina-preview-refresh-btn" type="button" title="Refresh Page Preview" style="background:#1f1f23;color:#e4e4e7;border:1px solid #3f3f46;border-radius:6px;padding:3px 8px;font-size:11px;cursor:pointer;">🔄 Refresh</button>
            <button id="tina-preview-mobile-btn" type="button" title="Toggle Mobile / Full Width" style="background:#1f1f23;color:#e4e4e7;border:1px solid #3f3f46;border-radius:6px;padding:3px 8px;font-size:11px;cursor:pointer;">📱 Viewport</button>
            <a id="tina-preview-open-link" href="/" target="_blank" rel="noopener noreferrer" title="Open Page in New Tab" style="background:#1f1f23;color:#e4e4e7;border:1px solid #3f3f46;border-radius:6px;padding:3px 8px;font-size:11px;text-decoration:none;display:inline-flex;align-items:center;">↗️</a>
            <button id="tina-preview-close-btn" type="button" title="Close Preview" style="background:transparent;color:#71717a;border:none;padding:4px 6px;font-size:14px;cursor:pointer;">✕</button>
          </div>
        `;

        // Dock Iframe Frame Area
        const frameArea = document.createElement("div");
        Object.assign(frameArea.style, {
          flex: "1",
          width: "100%",
          height: "calc(100vh - 46px)",
          background: "#0a0a0c",
          display: "flex",
          justifyContent: "center",
          alignItems: "stretch",
          overflow: "hidden",
        });

        const iframe = document.createElement("iframe");
        iframe.id = "tina-live-preview-iframe";
        iframe.src = "/";
        Object.assign(iframe.style, {
          width: "100%",
          height: "100%",
          border: "none",
          transition: "max-width 0.25s ease",
          background: "#0a0a0c",
        });

        frameArea.appendChild(iframe);
        dock.appendChild(header);
        dock.appendChild(frameArea);
        document.body.appendChild(toggleBtn);
        document.body.appendChild(dock);

        let isSplit = false;
        let isMobile = false;

        const updatePreviewRoute = () => {
          const targetRoute = getRouteForHash(window.location.hash);
          const badge = document.getElementById("tina-preview-route-badge");
          const openLink = document.getElementById("tina-preview-open-link") as HTMLAnchorElement | null;
          if (badge) badge.textContent = targetRoute;
          if (openLink) openLink.href = targetRoute;
          try {
            const currentSrc = iframe.contentWindow?.location.pathname;
            if (currentSrc !== targetRoute) {
              iframe.src = targetRoute;
            }
          } catch (e) {
            iframe.src = targetRoute;
          }
        };

        const setSplitMode = (active: boolean) => {
          isSplit = active;
          if (active) {
            dock.style.display = "flex";
            document.body.classList.add("tina-split-mode");
            toggleBtn.style.right = "calc(50vw + 20px)";
            toggleBtn.style.background = "#e11d48";
            toggleBtn.style.borderColor = "#f43f5e";
            toggleBtn.innerHTML = `<span>✕</span> <span>Close Preview</span>`;
            updatePreviewRoute();
          } else {
            dock.style.display = "none";
            document.body.classList.remove("tina-split-mode");
            toggleBtn.style.right = "20px";
            toggleBtn.style.background = "#18181b";
            toggleBtn.style.borderColor = "#3f3f46";
            toggleBtn.innerHTML = `<span>👁️</span> <span>Split Preview</span>`;
          }
        };

        toggleBtn.addEventListener("click", () => setSplitMode(!isSplit));

        const closeBtn = document.getElementById("tina-preview-close-btn");
        if (closeBtn) closeBtn.addEventListener("click", () => setSplitMode(false));

        const refreshBtn = document.getElementById("tina-preview-refresh-btn");
        if (refreshBtn) {
          refreshBtn.addEventListener("click", () => {
            try {
              iframe.contentWindow?.location.reload();
            } catch (e) {
              iframe.src = iframe.src;
            }
          });
        }

        const mobileBtn = document.getElementById("tina-preview-mobile-btn");
        if (mobileBtn) {
          mobileBtn.addEventListener("click", () => {
            isMobile = !isMobile;
            if (isMobile) {
              iframe.style.maxWidth = "390px";
              iframe.style.borderLeft = "1px solid #27272a";
              iframe.style.borderRight = "1px solid #27272a";
              iframe.style.boxShadow = "0 0 20px rgba(0,0,0,0.8)";
              mobileBtn.textContent = "🖥️ Desktop";
            } else {
              iframe.style.maxWidth = "100%";
              iframe.style.borderLeft = "none";
              iframe.style.borderRight = "none";
              iframe.style.boxShadow = "none";
              mobileBtn.textContent = "📱 Mobile";
            }
          });
        }

        window.addEventListener("hashchange", () => {
          if (isSplit) {
            updatePreviewRoute();
          }
        });
      };

      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initPreviewDock);
      } else {
        setTimeout(initPreviewDock, 500);
      }
    }
    return cms;
  },
  schema: {
    collections: [
      {
        name: "homepage",
        label: "Homepage",
        path: "src/content/pages",
        format: "json",
        match: {
          include: "home",
        },
        ui: {
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          // ─── 🔍 SEO & DISCOVERABILITY ──────────────────────────────────
          {
            type: "string",
            name: "seoTitle",
            label: "🔍 SEO Title (Google & Social)",
            description: "Optimal length: 50–60 characters. Include primary keywords & locations.",
            required: true,
          },
          {
            type: "string",
            name: "seoDescription",
            label: "🔍 SEO Meta Description",
            description: "Optimal length: 140–160 characters. Compelling summary for search snippets.",
            ui: {
              component: "textarea",
            },
            required: true,
          },

          // ─── 📌 SECTION 1: HERO & SHOWREEL ───────────────────────────────
          {
            type: "string",
            name: "locations",
            label: "Section 1: Hero Locations Tag",
            description: "e.g. London • Cambridge • UK Wide",
            required: true,
          },
          {
            type: "string",
            name: "heroHeading",
            label: "Section 1: Hero Heading",
            description: "Use *asterisks* to highlight with amber gradient (e.g. Deliver the *story.*). Use _underscores_ for underline. Press Enter for a line break.",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "string",
            name: "tagline",
            label: "Section 1: Hero Subtitle / Lead",
            ui: {
              component: "textarea",
            },
            required: true,
          },
          {
            type: "string",
            name: "heroVideoPath",
            label: "Section 1: Hero Video Path",
            description: "e.g. /showreel.mp4 (placed in public/ folder)",
            required: true,
          },
          {
            type: "image",
            name: "heroPosterPath",
            label: "Section 1: Hero Fallback Poster Image",
            description: "Poster frame displayed before video loads (e.g. /og-image.jpg)",
          },
          {
            type: "string",
            name: "heroOverlay",
            label: "Section 1: Hero Background Darkening",
            description: "Turn the darkening gradient overlay on or off.",
            options: [
              { value: "on", label: "On (Enabled - Default)" },
              { value: "off", label: "Off (Disabled)" },
            ],
            ui: {
              defaultValue: "on",
            },
          },
          {
            type: "number",
            name: "heroOverlayAmount",
            label: "Section 1: Darkening Amount",
            description: "Slide to adjust darkness (Default: 50% - Light / Eased).",
            ui: {
              component: RangeSlider,
              defaultValue: 50,
            },
          },
          {
            type: "string",
            name: "primaryCtaLabel",
            label: "Section 1: Primary Button Text",
            required: true,
          },
          {
            type: "string",
            name: "primaryCtaLink",
            label: "Section 1: Primary Button Link",
            required: true,
          },
          {
            type: "string",
            name: "secondaryCtaLabel",
            label: "Section 1: Secondary Button Text",
            required: true,
          },
          {
            type: "string",
            name: "secondaryCtaLink",
            label: "Section 1: Secondary Button Link",
            required: true,
          },
          // ─── 🎞️ SECTION 2: CAPABILITIES STRIP ───────────────────────────
          {
            type: "string",
            name: "brandName",
            label: "Section 2: Brand Label",
            required: true,
          },
          {
            type: "string",
            name: "expertiseList",
            label: "Section 2: Capabilities List",
            list: true,
          },

          // ─── 📊 SECTION 3: KEY METRICS ──────────────────────────────────
          {
            type: "object",
            name: "telemetryMetrics",
            label: "Section 3: Key Metrics",
            list: true,
            ui: {
              itemProps: (item) => ({
                label: item?.value ? `${item.value} : ${item?.label || ""}` : "Metric",
              }),
            },
            fields: [
              { type: "string", name: "value", label: "Metric Value (e.g. 100%, 48h)", required: true },
              { type: "string", name: "label", label: "Metric Title / Label", required: true },
              { type: "string", name: "description", label: "Short Description", ui: { component: "textarea" }, required: true },
            ],
          },

          // ─── 📝 SECTION 4: STATEMENT 1 (INTRO) ──────────────────────────
          {
            type: "string",
            name: "introHeading",
            label: "Section 4: Statement 1 Heading",
            description: "Default: A dedicated *on-location partner.* Wrap words in *asterisks* to highlight with amber gradient.",
            required: true,
          },
          {
            type: "string",
            name: "introBody",
            label: "Section 4: Statement 1 Body",
            ui: {
              component: "textarea",
            },
            required: true,
          },
          {
            type: "image",
            name: "introImage",
            label: "Section 4: Statement 1 Background Image",
            description: "Default: /work/onlocation.webp",
          },
          {
            type: "string",
            name: "introFraming",
            label: "Section 4: Framing Style",
            description: "Choose between desktop parallax scrolling (cinematic depth, crops top/bottom) or natural framing (preserves full image scale without zoom).",
            options: [
              { value: "parallax", label: "Parallax (Cinematic Depth)" },
              { value: "natural", label: "Natural Framing (Standard Scroll - No Zoom)" },
            ],
            ui: {
              defaultValue: "parallax",
            },
          },
          {
            type: "string",
            name: "introOverlay",
            label: "Section 4: Background Darkening",
            description: "Turn the background darkening overlay on or off.",
            options: [
              { value: "on", label: "On (Enabled - Default)" },
              { value: "off", label: "Off (Disabled)" },
            ],
            ui: {
              defaultValue: "on",
            },
          },
          {
            type: "number",
            name: "introOverlayAmount",
            label: "Section 4: Darkening Amount",
            description: "Slide to adjust darkness over the background image (Default: 50%).",
            ui: {
              component: RangeSlider,
              defaultValue: 50,
            },
          },

          // ─── 🎬 SECTION 5: FEATURED WORK ─────────────────────────────────
          {
            type: "string",
            name: "workSpotlightTag",
            label: "Section 5: Featured Work Tag",
            description: "Default: Work",
          },
          {
            type: "string",
            name: "workSpotlightHeading",
            label: "Section 5: Featured Work Heading",
            description: "Default: Stories *that connect.* Wrap words in *asterisks* to highlight with amber gradient.",
          },
          {
            type: "string",
            name: "workSpotlightDescription",
            label: "Section 5: Featured Work Description",
            ui: { component: "textarea" },
          },
          {
            type: "string",
            name: "workSpotlightLinkLabel",
            label: "Section 5: Featured Work Button Text",
            description: "Default: Explore Work →",
          },
          {
            type: "string",
            name: "workSpotlightLinkHref",
            label: "Section 5: Featured Work Button Link",
            description: "Default: /work",
          },

          // ─── 🌌 SECTION 6: STATEMENT 2 (SCALE) ───────────────────────────
          {
            type: "string",
            name: "scaleHeading",
            label: "Section 6: Statement 2 Heading",
            description: "Default: Driven by the task. *Not the tool.* Wrap words in *asterisks* to highlight with amber gradient.",
          },
          {
            type: "string",
            name: "scaleDescription",
            label: "Section 6: Statement 2 Body",
            ui: { component: "textarea" },
          },
          {
            type: "image",
            name: "scaleImage",
            label: "Section 6: Statement 2 Background Image",
            description: "Default: /cambridge/stage-wide.webp",
          },
          {
            type: "string",
            name: "scaleFraming",
            label: "Section 6: Framing Style",
            description: "Choose between desktop parallax scrolling (cinematic depth, crops top/bottom) or natural framing (preserves full image scale without zoom).",
            options: [
              { value: "parallax", label: "Parallax (Cinematic Depth)" },
              { value: "natural", label: "Natural Framing (Standard Scroll - No Zoom)" },
            ],
            ui: {
              defaultValue: "natural",
            },
          },
          {
            type: "string",
            name: "scaleOverlay",
            label: "Section 6: Background Darkening",
            description: "Turn the background darkening overlay on or off.",
            options: [
              { value: "on", label: "On (Enabled - Default)" },
              { value: "off", label: "Off (Disabled)" },
            ],
            ui: {
              defaultValue: "on",
            },
          },
          {
            type: "number",
            name: "scaleOverlayAmount",
            label: "Section 6: Darkening Amount",
            description: "Slide to adjust darkness over the background image (Default: 50%).",
            ui: {
              component: RangeSlider,
              defaultValue: 50,
            },
          },

          // ─── 🍱 SECTION 7: SERVICES OVERVIEW ─────────────────────────────
          {
            type: "string",
            name: "bentoTag",
            label: "Section 7: Services Overview Tag",
            description: "Default: Services",
          },
          {
            type: "string",
            name: "bentoHeading",
            label: "Section 7: Services Overview Heading",
            description: "Default: Services *engineered to deliver.* Wrap words in *asterisks* for the animated underline accent.",
          },
          {
            type: "string",
            name: "bentoDescription",
            label: "Section 7: Services Overview Description",
            ui: { component: "textarea" },
          },
          {
            type: "string",
            name: "bentoLinkLabel",
            label: "Section 7: Services Overview Link Text",
            description: "Default: Explore Services →",
          },
          {
            type: "string",
            name: "bentoLinkHref",
            label: "Section 7: Services Overview Link URL",
            description: "Default: /services",
          },

          // ─── ⚡ SECTION 8: 4-STAGE METHODOLOGY ───────────────────────────
          {
            type: "string",
            name: "pipelineTag",
            label: "Section 8: Methodology Tag",
            description: "Default: Methodology Pipeline",
          },
          {
            type: "string",
            name: "pipelineHeading",
            label: "Section 8: Methodology Heading",
            description: "Default: Clear collaboration *creates results.* Wrap words in *asterisks* for the animated underline accent.",
          },
          {
            type: "string",
            name: "pipelineDescription",
            label: "Section 8: Methodology Description",
            ui: { component: "textarea" },
          },
          {
            type: "string",
            name: "pipelineLinkLabel",
            label: "Section 8: Methodology Link Text",
            description: "Default: Discuss Your Timeline →",
          },
          {
            type: "string",
            name: "pipelineLinkHref",
            label: "Section 8: Methodology Link URL",
            description: "Default: /contact",
          },

          // ─── 🏛️ SECTION 9: REGIONAL HUBS ────────────────────────────────
          {
            type: "string",
            name: "hubsTag",
            label: "Section 9: Regional Hubs Tag",
            description: "Default: Dual Hubs",
          },
          {
            type: "string",
            name: "hubsHeading",
            label: "Section 9: Regional Hubs Heading",
            description: "Default: Based in *Cambridge.* On-location across *London.* Wrap words in *asterisks* for the animated underline accent.",
          },
          {
            type: "string",
            name: "hubsDescription",
            label: "Section 9: Regional Hubs Description",
            ui: { component: "textarea" },
          },

          // ─── 🎯 SECTION 10: CALL TO ACTION ──────────────────────────────
          {
            type: "string",
            name: "ctaBadge",
            label: "Section 10: Call to Action Tag",
            description: "Default: Direct Intake",
          },
          {
            type: "string",
            name: "ctaHeading",
            label: "Section 10: Call to Action Heading",
            description: "Default: Have an upcoming project *or live event?* Wrap words in *asterisks* to highlight with amber gradient.",
          },
          {
            type: "string",
            name: "ctaDescription",
            label: "Section 10: Call to Action Description",
            ui: { component: "textarea" },
          },
          {
            type: "string",
            name: "ctaPrimaryLabel",
            label: "Section 10: Call to Action Primary Button Text",
            description: "Default: Start Project Brief →",
          },
          {
            type: "string",
            name: "ctaPrimaryLink",
            label: "Section 10: Call to Action Primary Button Link",
            description: "Default: /contact",
          },
          {
            type: "string",
            name: "ctaSecondaryLabel",
            label: "Section 10: Call to Action Secondary Button Text",
            description: "Default: Explore Full Portfolio",
          },
          {
            type: "string",
            name: "ctaSecondaryLink",
            label: "Section 10: Call to Action Secondary Button Link",
            description: "Default: /work",
          },
        ],
      },
      {
        name: "cambridgePage",
        label: "Cambridge Page",
        path: "src/content/pages",
        format: "json",
        match: {
          include: "cambridge",
        },
        ui: {
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          // ─── 🔍 SEO & DISCOVERABILITY ──────────────────────────────────
          {
            type: "string",
            name: "seoTitle",
            label: "🔍 SEO Title (Google & Social)",
            description: "Optimal length: 50–60 characters",
            required: true,
          },
          {
            type: "string",
            name: "seoDescription",
            label: "🔍 SEO Meta Description",
            description: "Optimal length: 140–160 characters",
            ui: {
              component: "textarea",
            },
            required: true,
          },
          {
            type: "string",
            name: "canonicalURL",
            label: "🔍 Canonical URL",
            required: true,
          },

          // ─── 📌 SECTION 1: HERO ──────────────────────────────────────────
          {
            type: "string",
            name: "heroTag",
            label: "Section 1: Hero Tag",
            required: true,
          },
          {
            type: "string",
            name: "heroHeading",
            label: "Section 1: Hero Heading",
            description: "Use *asterisks* to highlight with amber gradient (e.g. *Cambridge*). Use _underscores_ for underline. Press Enter for a line break.",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "string",
            name: "heroSubtitle",
            label: "Section 1: Hero Lead",
            ui: {
              component: "textarea",
            },
            required: true,
          },
          {
            type: "string",
            name: "heroCtaLabel",
            label: "Section 1: Hero Button Text",
            required: true,
          },
          {
            type: "string",
            name: "heroCtaLink",
            label: "Section 1: Hero Button Link",
            required: true,
          },
          {
            type: "string",
            name: "displayAs",
            label: "Hero Background Media Type",
            options: [
              { label: "Local Video Loop (from /public)", value: "local-video" },
              { label: "External Cloud Video URL", value: "link-video" },
              { label: "Static Image Only", value: "image" },
            ],
          },
          {
            type: "string",
            name: "localVideoPath",
            label: "Local Video Path",
            description: "e.g. /showreel.mp4",
          },
          {
            type: "string",
            name: "cloudVideoUrl",
            label: "Cloud Video URL",
            description: "e.g. https://your-link.mp4",
          },
          {
            type: "image",
            name: "imagePath",
            label: "Hero Background Image / Fallback Poster",
          },
          {
            type: "string",
            name: "heroOverlay",
            label: "Hero Background Darkening",
            description: "Turn the darkening gradient overlay on or off.",
            options: [
              { value: "on", label: "On (Enabled - Default)" },
              { value: "off", label: "Off (Disabled)" },
            ],
            ui: {
              defaultValue: "on",
            },
          },
          {
            type: "number",
            name: "heroOverlayAmount",
            label: "Darkening Amount",
            description: "Slide to adjust darkness (Default: 50% - Light / Eased).",
            ui: {
              component: RangeSlider,
              defaultValue: 50,
            },
          },

          // ─── 📄 SECTION 2: OVERVIEW ──────────────────────────────────────
          {
            type: "string",
            name: "expertiseTag",
            label: "Section 2: Overview Tag",
            required: true,
          },
          {
            type: "string",
            name: "expertiseHeading",
            label: "Section 2: Overview Heading",
            required: true,
          },
          {
            type: "string",
            name: "expertiseDescription",
            label: "Section 2: Overview Description",
            ui: {
              component: "textarea",
            },
            required: true,
          },
          {
            type: "string",
            name: "expertiseBullets",
            label: "Section 2: Overview Bullet Points",
            list: true,
          },
          {
            type: "image",
            name: "expertiseImage",
            label: "Section 2: Production Still / Showcase Image",
            description: "16:10 production photograph displayed on the right of the overview",
          },

          // ─── 🖼️ SECTION 3: SHOWCASE ────────────────────────────────────
          {
            type: "string",
            name: "lookbookTag",
            label: "Section 3: Showcase Tag",
          },
          {
            type: "image",
            name: "lookbookHeroImage",
            label: "Section 3: Large Frame (Left)",
          },
          {
            type: "string",
            name: "lookbookHeroBadge",
            label: "Section 3: Large Frame Badge",
          },
          {
            type: "image",
            name: "lookbookDetail1Image",
            label: "Section 3: Detail Frame 1 (Top Right)",
          },
          {
            type: "string",
            name: "lookbookDetail1Badge",
            label: "Section 3: Detail Frame 1 Badge",
          },
          {
            type: "image",
            name: "lookbookDetail2Image",
            label: "Section 3: Detail Frame 2 (Bottom Right)",
          },
          {
            type: "string",
            name: "lookbookDetail2Badge",
            label: "Section 3: Detail Frame 2 Badge",
          },

          // ─── ❓ SECTION 4: FREQUENTLY ASKED QUESTIONS ────────────────────
          {
            type: "string",
            name: "faqHeading",
            label: "Section 4: FAQ Heading",
            required: true,
          },
          {
            type: "object",
            name: "faqs",
            label: "Section 4: FAQ Items",
            list: true,
            ui: {
              itemProps: (item) => ({
                label: item?.question || "FAQ Item",
              }),
            },
            fields: [
              {
                type: "string",
                name: "question",
                label: "Question",
                required: true,
              },
              {
                type: "string",
                name: "answer",
                label: "Answer",
                ui: {
                  component: "textarea",
                },
                required: true,
              },
            ],
          },

          // ─── 🎯 SECTION 5: CALL TO ACTION ────────────────────────────────
          {
            type: "string",
            name: "bottomCtaHeading",
            label: "Section 5: Call to Action Heading",
            description: "Default: Planning a shoot or event in *Cambridge?* Wrap words in *asterisks* to highlight with amber gradient.",
            required: true,
          },
          {
            type: "string",
            name: "bottomCtaBody",
            label: "Section 5: Call to Action Description",
            ui: {
              component: "textarea",
            },
            required: true,
          },
          {
            type: "string",
            name: "bottomCtaLabel",
            label: "Section 5: Call to Action Button Text",
            required: true,
          },
          {
            type: "string",
            name: "bottomCtaLink",
            label: "Section 5: Call to Action Button Link",
            required: true,
          },
        ],
      },
      {
        name: "londonPage",
        label: "London Page",
        path: "src/content/pages",
        format: "json",
        match: {
          include: "london",
        },
        ui: {
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          // ─── 🔍 SEO & DISCOVERABILITY ──────────────────────────────────
          {
            type: "string",
            name: "seoTitle",
            label: "🔍 SEO Title (Google & Social)",
            description: "Optimal length: 50–60 characters",
            required: true,
          },
          {
            type: "string",
            name: "seoDescription",
            label: "🔍 SEO Meta Description",
            description: "Optimal length: 140–160 characters",
            ui: {
              component: "textarea",
            },
            required: true,
          },
          {
            type: "string",
            name: "canonicalURL",
            label: "🔍 Canonical URL",
            required: true,
          },

          // ─── 📌 SECTION 1: HERO ──────────────────────────────────────────
          {
            type: "string",
            name: "heroTag",
            label: "Section 1: Hero Tag",
            required: true,
          },
          {
            type: "string",
            name: "heroHeading",
            label: "Section 1: Hero Heading",
            description: "Use *asterisks* to highlight with amber gradient (e.g. *London*). Use _underscores_ for underline. Press Enter for a line break.",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "string",
            name: "heroSubtitle",
            label: "Section 1: Hero Lead",
            ui: {
              component: "textarea",
            },
            required: true,
          },
          {
            type: "string",
            name: "heroCtaLabel",
            label: "Section 1: Hero Button Text",
            required: true,
          },
          {
            type: "string",
            name: "heroCtaLink",
            label: "Section 1: Hero Button Link",
            required: true,
          },
          {
            type: "string",
            name: "displayAs",
            label: "Hero Background Media Type",
            description: "Select whether the hero displays a looping video, photo, or solid background",
            options: [
              { value: "local-video", label: "Local Video Loop (e.g. /showreel.mp4)" },
              { value: "link-video", label: "Hosted Video URL (.mp4 / cloud stream)" },
              { value: "image", label: "Static Photograph" },
              { value: "none", label: "Pure Minimalist (No Media)" },
            ],
          },
          {
            type: "string",
            name: "localVideoPath",
            label: "Local Video File Path",
            description: "Default: /showreel.mp4",
          },
          {
            type: "string",
            name: "cloudVideoUrl",
            label: "External Video File URL (.mp4)",
          },
          {
            type: "image",
            name: "imagePath",
            label: "Static Background Image / Fallback Poster",
            description: "High-resolution photo used as background or video poster",
          },
          {
            type: "string",
            name: "heroOverlay",
            label: "Hero Background Darkening",
            description: "Turn the darkening gradient overlay on or off.",
            options: [
              { value: "on", label: "On (Enabled - Default)" },
              { value: "off", label: "Off (Disabled)" },
            ],
            ui: {
              defaultValue: "on",
            },
          },
          {
            type: "number",
            name: "heroOverlayAmount",
            label: "Darkening Amount",
            description: "Slide to adjust darkness (Default: 50% - Light / Eased).",
            ui: {
              component: RangeSlider,
              defaultValue: 50,
            },
          },

          // ─── 📄 SECTION 2: OVERVIEW ──────────────────────────────────────
          {
            type: "string",
            name: "expertiseTag",
            label: "Section 2: Overview Tag",
            required: true,
          },
          {
            type: "string",
            name: "expertiseHeading",
            label: "Section 2: Overview Heading",
            required: true,
          },
          {
            type: "string",
            name: "expertiseDescription",
            label: "Section 2: Overview Description",
            ui: {
              component: "textarea",
            },
            required: true,
          },
          {
            type: "string",
            name: "expertiseBullets",
            label: "Section 2: Overview Bullet Points",
            list: true,
          },
          {
            type: "image",
            name: "expertiseImage",
            label: "Section 2: Production Still / Showcase Image",
            description: "16:10 production photograph displayed on the right of the overview",
          },

          // ─── 🖼️ SECTION 3: SHOWCASE ────────────────────────────────────
          {
            type: "string",
            name: "lookbookTag",
            label: "Section 3: Showcase Tag",
          },
          {
            type: "image",
            name: "lookbookHeroImage",
            label: "Section 3: Large Frame (Left)",
          },
          {
            type: "string",
            name: "lookbookHeroBadge",
            label: "Section 3: Large Frame Badge",
          },
          {
            type: "image",
            name: "lookbookDetail1Image",
            label: "Section 3: Detail Frame 1 (Top Right)",
          },
          {
            type: "string",
            name: "lookbookDetail1Badge",
            label: "Section 3: Detail Frame 1 Badge",
          },
          {
            type: "image",
            name: "lookbookDetail2Image",
            label: "Section 3: Detail Frame 2 (Bottom Right)",
          },
          {
            type: "string",
            name: "lookbookDetail2Badge",
            label: "Section 3: Detail Frame 2 Badge",
          },

          // ─── ❓ SECTION 4: FREQUENTLY ASKED QUESTIONS ────────────────────
          {
            type: "string",
            name: "faqHeading",
            label: "Section 4: FAQ Heading",
            required: true,
          },
          {
            type: "object",
            name: "faqs",
            label: "Section 4: FAQ Items",
            list: true,
            ui: {
              itemProps: (item) => ({
                label: item?.question || "FAQ Item",
              }),
            },
            fields: [
              {
                type: "string",
                name: "question",
                label: "Question",
                required: true,
              },
              {
                type: "string",
                name: "answer",
                label: "Answer",
                ui: {
                  component: "textarea",
                },
                required: true,
              },
            ],
          },

          // ─── 🎯 SECTION 5: CALL TO ACTION ────────────────────────────────
          {
            type: "string",
            name: "bottomCtaHeading",
            label: "Section 5: Call to Action Heading",
            description: "Default: Planning a conference or shoot in *London?* Wrap words in *asterisks* to highlight with amber gradient.",
            required: true,
          },
          {
            type: "string",
            name: "bottomCtaBody",
            label: "Section 5: Call to Action Description",
            ui: {
              component: "textarea",
            },
            required: true,
          },
          {
            type: "string",
            name: "bottomCtaLabel",
            label: "Section 5: Call to Action Button Text",
            required: true,
          },
          {
            type: "string",
            name: "bottomCtaLink",
            label: "Section 5: Call to Action Button Link",
            required: true,
          },
        ],
      },
      {
        name: "customPages",
        label: "Custom Pages",
        path: "src/content/pages/custom",
        format: "json",
        fields: [
          // ─── 🔍 SEO & ROUTING ──────────────────────────────────────────
          {
            type: "string",
            name: "slug",
            label: "🔗 Page URL Slug",
            description: "Unique URL pathname (e.g. 'london' creates /london, 'pricing' creates /pricing)",
            required: true,
          },
          {
            type: "string",
            name: "seoTitle",
            label: "🔍 SEO Title (Browser Tab & Google)",
            description: "Optimal length: 50–60 characters",
            isTitle: true,
            required: true,
          },
          {
            type: "string",
            name: "seoDescription",
            label: "🔍 SEO Meta Description",
            description: "Optimal length: 140–160 characters",
            ui: {
              component: "textarea",
            },
            required: true,
          },
          {
            type: "string",
            name: "canonicalURL",
            label: "🔍 Canonical URL (Optional)",
            description: "Defaults to https://filmeditrun.co.uk/{slug}",
          },
          {
            type: "string",
            name: "privacyStatus",
            label: "🔒 Privacy & Google Search Indexing",
            description: "Choose whether this page is a private client proposal (hidden from Google) or a public webpage.",
            options: [
              { label: "🔒 Private Proposal (Hidden from Google / Noindex)", value: "private" },
              { label: "🌍 Public Page (Indexed by Google & Search Engines)", value: "public" },
            ],
          },

          // ─── 📌 SECTION 1: HERO ──────────────────────────────────────────
          {
            type: "string",
            name: "heroTag",
            label: "Section 1: Hero Tag",
            description: "Small uppercase category tag above the headline",
          },
          {
            type: "string",
            name: "heroHeading",
            label: "Section 1: Hero Heading",
            description: "Use *asterisks* to highlight with amber gradient. Use _underscores_ for underline. Press Enter for a line break.",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "string",
            name: "heroSubtitle",
            label: "Section 1: Hero Lead",
            description: "Supports *highlight* formatting",
            ui: {
              component: "textarea",
            },
            required: true,
          },
          {
            type: "string",
            name: "heroCtaLabel",
            label: "Section 1: Hero Button Text",
          },
          {
            type: "string",
            name: "heroCtaLink",
            label: "Section 1: Hero Button Link",
          },
          {
            type: "string",
            name: "displayAs",
            label: "Hero Background Media Type",
            options: [
              { label: "Video Loop", value: "local-video" },
              { label: "Static Photograph / Image", value: "image" },
              { label: "Dual-Tone Gradient Background", value: "gradient" },
              { label: "External Cloud Video URL", value: "link-video" },
              { label: "Minimalist (No Media)", value: "none" },
            ],
          },
          {
            type: "string",
            name: "localVideoPath",
            label: "Local Video Path (When Video selected)",
            description: "e.g. /showreel.mp4 (placed in public/ folder)",
          },
          {
            type: "string",
            name: "cloudVideoUrl",
            label: "Cloud Video URL (When External Video selected)",
            description: "e.g. https://your-link.mp4",
          },
          {
            type: "image",
            name: "imagePath",
            label: "Hero Background Photo / Video Fallback Poster",
          },
          {
            type: "string",
            name: "heroOverlay",
            label: "Hero Background Darkening",
            description: "Turn the darkening gradient overlay on or off.",
            options: [
              { value: "on", label: "On (Enabled - Default)" },
              { value: "off", label: "Off (Disabled)" },
            ],
            ui: {
              defaultValue: "on",
            },
          },
          {
            type: "number",
            name: "heroOverlayAmount",
            label: "Darkening Amount",
            description: "Slide to adjust darkness (Default: 50% - Light / Eased).",
            ui: {
              component: RangeSlider,
              defaultValue: 50,
            },
          },
          {
            type: "string",
            name: "heroGradientDirection",
            label: "Gradient Direction (When Gradient selected)",
            options: [
              { value: "to bottom right", label: "Diagonal (Top-Left to Bottom-Right)" },
              { value: "to bottom", label: "Vertical (Top to Bottom)" },
              { value: "to right", label: "Horizontal (Left to Right)" },
              { value: "to top right", label: "Reverse Diagonal (Bottom-Left to Top-Right)" },
              { value: "to bottom left", label: "Opposite Diagonal (Top-Right to Bottom-Left)" },
              { value: "radial", label: "Center Spotlight (Radial)" },
            ],
          },
          {
            type: "string",
            name: "heroGradientColor1",
            label: "Gradient First Color (Hex)",
            description: "First color or spotlight center",
            ui: {
              component: "color",
            },
          },
          {
            type: "string",
            name: "heroGradientColor2",
            label: "Gradient Second Color (Hex)",
            description: "Second color or gradient base",
            ui: {
              component: "color",
            },
          },

          // ─── 📌 SECTION 2: OVERVIEW ───────────────────────────────────────
          {
            type: "string",
            name: "section1Tag",
            label: "Section 2: Overview Tag",
            description: "e.g. Our Approach, Scope Overview",
          },
          {
            type: "string",
            name: "section1Heading",
            label: "Section 2: Overview Heading",
            description: "Main section title. Wrap in *asterisks* to highlight text with theme gradient color.",
            required: true,
          },
          {
            type: "string",
            name: "section1Description",
            label: "Section 2: Overview Body Copy",
            description: "Editorial paragraph. Supports **bold**, <u>underline</u>, and *highlight*.",
            ui: {
              component: "textarea",
            },
            required: true,
          },
          {
            type: "string",
            name: "section1Bullets",
            label: "Section 2: Key Deliverable / Bullet Point",
            description: "Key deliverable or assurance with studio amber dot (1 bullet recommended)",
            list: true,
          },
          {
            type: "image",
            name: "section1CardImage",
            label: "Section 2: Production Still / Showcase Image",
            description: "16:10 production photograph displayed on the right of the story",
          },
          {
            type: "string",
            name: "section1CardImageCaption",
            label: "Section 2: Showcase Photo Caption (Optional)",
          },

          // ─── 📌 SECTION 3: DETAILS ────────────────────────────────────────
          {
            type: "string",
            name: "section2Tag",
            label: "Section 3: Details Tag",
            description: "e.g. Technical Standards, Core Capabilities",
          },
          {
            type: "string",
            name: "section2Heading",
            label: "Section 3: Details Heading",
            description: "Main section title. Wrap in *asterisks* to highlight text with theme gradient color.",
          },
          {
            type: "string",
            name: "section2Description",
            label: "Section 3: Details Body Copy",
            description: "Editorial paragraph. Supports **bold**, <u>underline</u>, and *highlight*.",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "string",
            name: "section2Bullets",
            label: "Section 3: Key Deliverable / Bullet Point",
            description: "Key deliverable or assurance with studio amber dot (1 bullet recommended)",
            list: true,
          },
          {
            type: "image",
            name: "section2CardImage",
            label: "Section 3: Production Still / Showcase Image",
            description: "16:10 production photograph displayed on the left of the story (flipped)",
          },
          {
            type: "string",
            name: "section2CardImageCaption",
            label: "Section 3: Showcase Photo Caption (Optional)",
          },

          // ─── 📌 SECTION 4: CALL TO ACTION ─────────────────────────────────
          {
            type: "string",
            name: "bottomCtaHeading",
            label: "Section 4: Call to Action Heading",
          },
          {
            type: "string",
            name: "bottomCtaBody",
            label: "Section 4: Call to Action Description",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "string",
            name: "bottomCtaLabel",
            label: "Section 4: Call to Action Button Text",
          },
          {
            type: "string",
            name: "bottomCtaLink",
            label: "Section 4: Call to Action Button Link",
          },
        ],
      },
      {
        name: "siteSettings",
        label: "Header & Site Branding",
        path: "src/content/settings",
        format: "json",
        match: {
          include: "site",
        },
        ui: {
          global: true,
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          // ─── 🏷️ SECTION 1: BRANDING & LOGO ──────────────────────────────
          {
            type: "string",
            name: "siteName",
            label: "Section 1: Site Name (Metadata & Copyright)",
            required: true,
          },
          {
            type: "string",
            name: "logoText",
            label: "Section 1: Text Logo",
            required: true,
          },
          {
            type: "boolean",
            name: "useImageLogo",
            label: "Section 1: Use Image Logo Instead of Text?",
          },
          {
            type: "image",
            name: "logoImagePath",
            label: "Section 1: Logo Image",
          },
          // ─── 🧭 SECTION 2: NAVIGATION LINKS ──────────────────────────────
          {
            type: "object",
            name: "navLinks",
            label: "Section 2: Header Navigation Links",
            description: "Manage and reorder menu links in the top header",
            list: true,
            ui: {
              itemProps: (item) => ({
                label: item?.label ? `${item.label} (${item?.href || ""})` : "Nav Link",
              }),
            },
            fields: [
              {
                type: "string",
                name: "label",
                label: "Menu Label",
                required: true,
              },
              {
                type: "string",
                name: "href",
                label: "Link URL / Path (e.g. /work, /services, /contact)",
                required: true,
              },
            ],
          },

        ],
      },
      {
        name: "servicesPage",
        label: "Services Page",
        path: "src/content/pages",
        format: "json",
        match: {
          include: "services",
        },
        ui: {
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          // ─── 🔍 SEO & HEADER ───────────────────────────────────────────
          {
            type: "string",
            name: "seoTitle",
            label: "SEO Page Title",
            required: true,
          },
          {
            type: "string",
            name: "seoDescription",
            label: "SEO Meta Description (Optimal: 140–160 chars)",
            description: "Concise summary for search engine snippets and social sharing",
            ui: {
              component: "textarea",
            },
          },
          // ─── 📌 SECTION 1: HERO ──────────────────────────────────────────
          {
            type: "string",
            name: "headerTag",
            label: "Section 1: Hero Tag",
            description: "e.g. Expert Solutions",
            required: true,
          },
          {
            type: "string",
            name: "heading",
            label: "Section 1: Hero Heading",
            description: "Use *asterisks* to highlight with amber gradient. Use _underscores_ for underline. Press Enter for a line break.",
            ui: {
              component: "textarea",
            },
            required: true,
          },
          {
            type: "string",
            name: "description",
            label: "Section 1: Hero Lead",
            ui: {
              component: "textarea",
            },
            required: true,
          },
          {
            type: "string",
            name: "displayAs",
            label: "Hero Background Media Type",
            description: "Choose whether the Services Hero displays a photograph, video, Tech Grid, duo-tone gradient, or solid color",
            options: [
              { label: "Static Photograph / Image", value: "image" },
              { label: "Video Loop", value: "local-video" },
              { label: "Tech Grid (Blueprint Grid & Colour Wash)", value: "tech-grid" },
              { label: "Duo-Tone Gradient Background", value: "gradient" },
              { label: "Solid Background Color", value: "solid" },
              { label: "Solid Background (No Media)", value: "none" },
            ],
          },
          {
            type: "image",
            name: "imagePath",
            label: "Poster / Background Image",
            description: "Photograph displayed when 'Image' is selected, or as video poster",
          },
          {
            type: "string",
            name: "heroOverlay",
            label: "Hero Background Darkening",
            description: "Turn the darkening gradient overlay on or off.",
            options: [
              { value: "on", label: "On (Enabled - Default)" },
              { value: "off", label: "Off (Disabled)" },
            ],
            ui: {
              defaultValue: "on",
            },
          },
          {
            type: "number",
            name: "heroOverlayAmount",
            label: "Darkening Amount",
            description: "Slide to adjust darkness (Default: 50% - Light / Eased).",
            ui: {
              component: RangeSlider,
              defaultValue: 50,
            },
          },
          {
            type: "string",
            name: "localVideoPath",
            label: "Local Video Path",
            description: "e.g. /showreel.mp4",
          },
          {
            type: "string",
            name: "heroSolidColor",
            label: "Solid Background Color (Hex)",
            description: "Pick a hex color when Solid option is selected (e.g. #09090c)",
            ui: {
              component: "color",
            },
          },
          {
            type: "string",
            name: "heroGradientDirection",
            label: "Gradient Direction",
            options: [
              { value: "to bottom right", label: "Diagonal (Top-Left to Bottom-Right)" },
              { value: "to bottom", label: "Vertical (Top to Bottom)" },
              { value: "to right", label: "Horizontal (Left to Right)" },
              { value: "to top right", label: "Reverse Diagonal (Bottom-Left to Top-Right)" },
              { value: "to bottom left", label: "Opposite Diagonal (Top-Right to Bottom-Left)" },
              { value: "radial", label: "Center Spotlight (Radial)" },
            ],
          },
          {
            type: "string",
            name: "heroGradientColor1",
            label: "Gradient First Color (Hex)",
            description: "First color or spotlight center",
            ui: {
              component: "color",
            },
          },
          {
            type: "string",
            name: "heroGradientColor2",
            label: "Gradient Second Color (Hex)",
            description: "Second color or gradient base",
            ui: {
              component: "color",
            },
          },

          // ─── ⚙️ SECTION 2: 4-STAGE METHODOLOGY ──────────────────────────
          {
            type: "string",
            name: "processTag",
            label: "Section 2: Methodology Tag",
            description: "Default: Workflow Architecture",
          },
          {
            type: "string",
            name: "processHeading",
            label: "Section 2: Methodology Heading",
            description: "Default: Designed for clarity. *Delivered with confidence.* Wrap words in *asterisks* for the animated underline accent.",
          },
          {
            type: "string",
            name: "processDescription",
            label: "Section 2: Methodology Description",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "object",
            list: true,
            name: "processSteps",
            label: "Section 2: Process Steps",
            ui: {
              itemProps: (item) => ({
                label: item?.step && item?.title ? `${item.step}. ${item.title}` : "Process Step",
              }),
            },
            fields: [
              {
                type: "string",
                name: "step",
                label: "Step Number (e.g. 01)",
                required: true,
              },
              {
                type: "string",
                name: "title",
                label: "Step Title",
                required: true,
              },
              {
                type: "string",
                name: "tag",
                label: "Stage Category Tag (e.g. Discovery, Review)",
                required: true,
              },
              {
                type: "string",
                name: "description",
                label: "Step Description",
                ui: {
                  component: "textarea",
                },
                required: true,
              },
            ],
          },
          // ─── 🎯 SECTION 3: CALL TO ACTION ────────────────────────────────
          {
            type: "string",
            name: "ctaTag",
            label: "Section 3: Call to Action Tag",
            description: "Default: READY FOR NEXT STEPS?",
          },
          {
            type: "string",
            name: "ctaHeading",
            label: "Section 3: Call to Action Heading",
            description: "Default: Have an Upcoming Project or Brief?",
          },
          {
            type: "string",
            name: "ctaText",
            label: "Section 3: Call to Action Description",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "string",
            name: "ctaButtonLabel",
            label: "Section 3: Call to Action Button Text",
            description: "Default: Start Project Brief",
          },
          {
            type: "string",
            name: "ctaButtonLink",
            label: "Section 3: Call to Action Button Link",
            description: "Default: /contact",
          },
        ],
      },
      {
        name: "service",
        label: "Services",
        path: "src/content/services",
        format: "json",
        ui: {
          filename: {
            slugify: (values) => {
              const order = values?.order ? `${values.order}-` : "";
              const slug = values?.slug || values?.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'service';
              return `${order}${slug}`;
            },
          },
        },
        fields: [
          // ─── 🏷️ SERVICE IDENTITY ─────────────────────────────────────
          {
            type: "string",
            name: "order",
            label: "🏷️ Service Number (01, 02, etc.)",
            description: "Controls the grid sequence in the Services directory",
            required: true,
          },
          {
            type: "string",
            name: "title",
            label: "🏷️ Service Title",
            isTitle: true,
            required: true,
          },
          {
            type: "string",
            name: "tag",
            label: "🏷️ Category Badge (e.g. Conference & Event Filming)",
            description: "Category badge displayed on cards and Schema.org metadata",
          },
          {
            type: "string",
            name: "slug",
            label: "URL Slug",
            description: "e.g. conference-event-filming, post-production",
            required: true,
          },
          {
            type: "string",
            name: "seoTitle",
            label: "SEO Page Title",
            required: true,
          },
          {
            type: "string",
            name: "seoDescription",
            label: "SEO Meta Description",
            ui: {
              component: "textarea",
            },
            required: true,
          },

          // ─── 📌 SERVICE CARD DISPLAY (Overview Grid & Homepage) ──────
          {
            type: "string",
            name: "cardDisplayAs",
            label: "Card Media Type",
            description: "Choose how this card displays in the 6-service grid on /services and homepage",
            options: [
              { label: "Tech Grid (Blueprint Grid & Colour Wash)", value: "gradient" },
              { label: "Static Photograph / Image", value: "image" },
              { label: "Video Loop", value: "video" },
              { label: "Solid Background Color", value: "solid" },
            ],
          },
          {
            type: "string",
            name: "cardGradientColor1",
            label: "Card Tech Grid Colour",
            description: "Colour wash behind the 24px blueprint grid when Tech Grid is selected (default: #253b6e)",
            ui: {
              component: "color",
            },
          },
          {
            type: "string",
            name: "cardGradientColor2",
            label: "Card Top Edge Colour",
            description: "Optional custom top rim edge colour (leave blank to use signature yellow #e8c547)",
            ui: {
              component: "color",
            },
          },
          {
            type: "string",
            name: "cardSolidColor",
            label: "Card Base Background Colour",
            description: "Optional base background colour behind the Tech Grid (leave blank for #000000)",
            ui: {
              component: "color",
            },
          },
          {
            type: "image",
            name: "cardImage",
            label: "Card Photo",
            description: "Photograph displayed on this service card when Image mode is active (or as video poster)",
          },
          {
            type: "string",
            name: "cardVideoPath",
            label: "Card Video Path",
            description: "e.g. /showreel.mp4",
          },

          // ─── 🎬 SECTION 1: HERO (Service Subpage Banner) ─────────────
          {
            type: "string",
            name: "heroTag",
            label: "Section 1: Hero Tag",
            description: "Category badge displayed above the main heading (e.g. Multi-Camera Filming)",
            required: true,
          },
          {
            type: "string",
            name: "heroHeading",
            label: "Section 1: Hero Heading",
            description: "Use *asterisks* to highlight with amber gradient. Use _underscores_ for underline. Press Enter for a line break.",
            ui: {
              component: "textarea",
            },
            required: true,
          },
          {
            type: "string",
            name: "heroLead",
            label: "Section 1: Hero Lead",
            description: "Primary opening paragraph on the service page",
            ui: {
              component: "textarea",
            },
            required: true,
          },
          {
            type: "string",
            name: "heroDisplayAs",
            label: "Hero Media Type",
            description: "Choose how the full-width Hero banner displays on this service's own page",
            options: [
              { label: "Video Loop", value: "video" },
              { label: "Static Photograph / Image", value: "image" },
              { label: "Tech Grid (Blueprint Grid & Colour Wash)", value: "tech-grid" },
              { label: "Duo-Tone Gradient Background", value: "gradient" },
              { label: "Solid Background Color", value: "solid" },
            ],
          },
          {
            type: "string",
            name: "heroGradientColor1",
            label: "🎬 Hero Tech Grid Colour (When Tech Grid selected)",
            description: "Colour wash behind the 24px blueprint grid in the Hero banner (default: #253b6e)",
            ui: {
              component: "color",
            },
          },
          {
            type: "string",
            name: "heroGradientColor2",
            label: "🎬 Hero Top Edge Colour (Optional)",
            description: "Optional custom top rim edge colour for the Hero banner (default: #e8c547)",
            ui: {
              component: "color",
            },
          },
          {
            type: "string",
            name: "heroVideoPath",
            label: "🎬 Hero Video Path (When Video selected)",
            description: "e.g. /showreel.mp4",
          },
          {
            type: "image",
            name: "heroImage",
            label: "🎬 Hero Photo",
            description: "Photograph displayed in the Hero banner when Image mode is active (or as video poster)",
          },
          {
            type: "string",
            name: "heroOverlay",
            label: "Hero Background Darkening",
            description: "Turn the darkening gradient overlay on or off.",
            options: [
              { value: "on", label: "On (Enabled - Default)" },
              { value: "off", label: "Off (Disabled)" },
            ],
            ui: {
              defaultValue: "on",
            },
          },
          {
            type: "number",
            name: "heroOverlayAmount",
            label: "Darkening Amount",
            description: "Slide to adjust darkness (Default: 50% - Light / Eased).",
            ui: {
              component: RangeSlider,
              defaultValue: 50,
            },
          },

          // ─── 📄 SECTION 2: OVERVIEW ──────────────────────────────────
          {
            type: "string",
            name: "breakdownHeading",
            label: "Section 2: Overview Heading",
            description: "Subheading explaining the service approach. Wrap words in *asterisks* for the animated underline accent.",
          },
          {
            type: "string",
            name: "breakdownBody",
            label: "Section 2: Overview Body",
            description: "Paragraph explaining how the service is delivered",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "image",
            name: "breakdownImage",
            label: "Section 2: Production Still / Showcase Image",
            description: "16:10 production photograph displayed on the right of the service approach",
          },

          // ─── 📦 SECTION 3: DELIVERABLES ──────────────────────────────
          {
            type: "object",
            list: true,
            name: "deliverables",
            label: "Section 3: Deliverables",
            ui: {
              itemProps: (item) => ({
                label: item?.title || "Deliverable",
              }),
            },
            fields: [
              {
                type: "string",
                name: "tag",
                label: "Deliverable Tag",
                required: true,
              },
              {
                type: "string",
                name: "title",
                label: "Deliverable Title",
                required: true,
              },
              {
                type: "string",
                name: "description",
                label: "Deliverable Description",
                ui: {
                  component: "textarea",
                },
                required: true,
              },
            ],
          },

          // ─── 🎯 SECTION 4: CALL TO ACTION ────────────────────────────
          {
            type: "string",
            name: "ctaHeading",
            label: "Section 4: Call to Action Heading",
            required: true,
          },
          {
            type: "string",
            name: "ctaDescription",
            label: "Section 4: Call to Action Description",
            ui: {
              component: "textarea",
            },
            required: true,
          },
          {
            type: "string",
            name: "ctaButtonLabel",
            label: "Section 4: Call to Action Button Text",
            required: true,
          },
        ],
      },
      {
        name: "workPage",
        label: "Work Page",
        path: "src/content/pages",
        format: "json",
        match: {
          include: "work",
        },
        ui: {
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          // ─── 🔍 SEO & DISCOVERABILITY ──────────────────────────────────
          {
            type: "string",
            name: "seoTitle",
            label: "🔍 SEO Title (Google & Social)",
            description: "Optimal length: 50–60 characters",
            required: true,
          },
          {
            type: "string",
            name: "seoDescription",
            label: "🔍 SEO Meta Description",
            description: "Optimal length: 140–160 characters",
            ui: {
              component: "textarea",
            },
            required: true,
          },

          // ─── 📌 SECTION 1: HERO & SHOWREEL ───────────────────────────────
          {
            type: "string",
            name: "headerTag",
            label: "Section 1: Hero Tag",
            description: "e.g. Selected Portfolio",
            required: true,
          },
          {
            type: "string",
            name: "heading",
            label: "Section 1: Hero Heading",
            description: "Use *asterisks* to highlight with amber gradient. Use _underscores_ for underline. Press Enter for a line break.",
            ui: {
              component: "textarea",
            },
            required: true,
          },
          {
            type: "string",
            name: "description",
            label: "Section 1: Hero Lead",
            ui: {
              component: "textarea",
            },
            required: true,
          },
          {
            type: "string",
            name: "heroVideoPath",
            label: "Section 1: Hero Video Path",
            description: "Default: /showreel.mp4",
          },
          {
            type: "image",
            name: "heroPosterPath",
            label: "Section 1: Hero Fallback Poster Frame",
            description: "Image displayed while video loads (e.g. /og-image.jpg)",
          },
          {
            type: "string",
            name: "heroOverlay",
            label: "Section 1: Hero Background Darkening",
            description: "Turn the darkening gradient overlay on or off.",
            options: [
              { value: "on", label: "On (Enabled - Default)" },
              { value: "off", label: "Off (Disabled)" },
            ],
            ui: {
              defaultValue: "on",
            },
          },
          {
            type: "number",
            name: "heroOverlayAmount",
            label: "Section 1: Darkening Amount",
            description: "Slide to adjust darkness (Default: 50% - Light / Eased).",
            ui: {
              component: RangeSlider,
              defaultValue: 50,
            },
          },
          {
            type: "string",
            name: "videoButtonLabel",
            label: "Section 1: Hero Play Button Label",
            description: "e.g. WATCH SHOWREEL ➔",
            required: true,
          },
          {
            type: "string",
            name: "scrollIndicatorText",
            label: "Section 1: Hero Scroll Indicator Text",
            description: "e.g. EXPLORE WORK",
            required: true,
          },
          // ─── 🎞️ SECTION 2: ARCHIVE GRID & FILTERS ────────────────────────
          {
            type: "boolean",
            name: "showArchive",
            label: "Section 2: Display Archive Grid?",
            description: "Toggle ON to display the archive grid and category filter.",
          },
          {
            type: "string",
            name: "archiveTag",
            label: "Section 2: Archive Tag",
            description: "e.g. Archive",
            required: true,
          },
          {
            type: "string",
            name: "archiveHeading",
            label: "Section 2: Archive Heading",
            description: "Default: Explore our *work.* Wrap words in *asterisks* for the animated underline accent.",
            required: true,
          },
          {
            type: "string",
            name: "filterAllLabel",
            label: "Section 2: Filter All Button Label",
            description: "e.g. All Work",
            required: true,
          },
          {
            type: "string",
            name: "closeModalLabel",
            label: "Section 2: Modal Close Button Text",
            description: "e.g. ESC ✕ CLOSE",
            required: true,
          },

          // ─── 🎬 SECTION 3: PORTFOLIO PROJECTS ────────────────────────────
          {
            type: "object",
            name: "projects",
            label: "Section 3: Portfolio Projects",
            description: "Curated portfolio projects displayed in the interactive grid. Drag items to reorder.",
            list: true,
            ui: {
              itemProps: (item) => ({
                label: item?.title ? `${item.title}${item?.client ? ` (${item.client})` : ""}` : "Portfolio Project",
              }),
            },
            fields: [
              {
                type: "string",
                name: "title",
                label: "Project Title",
                required: true,
              },
              {
                type: "string",
                name: "client",
                label: "Client / Eyebrow Label",
                description: "e.g. Commercial Production & Field Capture",
                required: true,
              },
              {
                type: "string",
                name: "category",
                label: "Category",
                description: "Select the category filter tab for this project",
                options: [
                  { label: "Conferences & Live Events", value: "Conferences & Live Events" },
                  { label: "Customer Case Studies", value: "Customer Case Studies" },
                  { label: "Corporate & Brand Films", value: "Corporate & Brand Films" },
                  { label: "Video Podcasts", value: "Video Podcasts" },
                  { label: "Post-Production", value: "Post-Production" },
                  { label: "Animation & Motion Design", value: "Animation & Motion Design" },
                ],
                required: true,
              },
              {
                type: "image",
                name: "thumbnail",
                label: "Thumbnail / Cover Still Image",
                required: true,
              },
              {
                type: "string",
                name: "videoUrl",
                label: "Vimeo Player URL",
                description: "e.g. https://player.vimeo.com/video/828757840",
                required: true,
              },
            ],
          },
        ],
      },
      {
        name: "aboutPage",
        label: "About Page",
        path: "src/content/pages",
        format: "json",
        match: {
          include: "about",
        },
        ui: {
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          // ─── 🔍 SEO & DISCOVERABILITY ──────────────────────────────────
          {
            type: "string",
            name: "seoTitle",
            label: "🔍 SEO Title (Google & Social)",
            description: "Optimal length: 50–60 characters",
            required: true,
          },
          {
            type: "string",
            name: "seoDescription",
            label: "🔍 SEO Meta Description",
            description: "Optimal length: 140–160 characters",
            ui: {
              component: "textarea",
            },
            required: true,
          },

          // ─── 📌 SECTION 1: HERO ──────────────────────────────────────────
          {
            type: "string",
            name: "headline",
            label: "Section 1: Hero Heading",
            description: "Use *asterisks* to highlight with amber gradient. Use _underscores_ for underline. Press Enter for a line break.",
            ui: {
              component: "textarea",
            },
            required: true,
          },
          {
            type: "string",
            name: "manifestoLead",
            label: "Section 1: Hero Lead",
            ui: {
              component: "textarea",
            },
            required: true,
          },
          {
            type: "string",
            name: "heroBackgroundType",
            label: "Hero Background Type",
            description: "Choose between video loop, photo image, or dual-tone gradient",
            options: [
              { value: "video", label: "Video Loop" },
              { value: "image", label: "Static Photograph / Image" },
              { value: "gradient", label: "Dual-Tone Gradient Background" },
            ],
          },
          {
            type: "string",
            name: "heroVideoPath",
            label: "Hero Background Video Path (When Video selected)",
            description: "e.g. /showreel.mp4",
          },
          {
            type: "image",
            name: "heroImagePath",
            label: "Hero Background Photo / Image (When Image selected)",
            description: "High-resolution photo for the hero backdrop",
          },
          {
            type: "string",
            name: "heroImagePosition",
            label: "Hero Image Position",
            options: [
              { label: "Center (Default)", value: "center" },
              { label: "Top", value: "top" },
              { label: "Bottom", value: "bottom" },
            ],
            ui: { defaultValue: "center" },
          },
          {
            type: "string",
            name: "heroGradientDirection",
            label: "Gradient Direction (When Gradient selected)",
            options: [
              { value: "to bottom right", label: "Diagonal (Top-Left to Bottom-Right)" },
              { value: "to bottom", label: "Vertical (Top to Bottom)" },
              { value: "to right", label: "Horizontal (Left to Right)" },
              { value: "to top right", label: "Reverse Diagonal (Bottom-Left to Top-Right)" },
              { value: "to bottom left", label: "Opposite Diagonal (Top-Right to Bottom-Left)" },
              { value: "radial", label: "Center Spotlight (Radial)" },
            ],
          },
          {
            type: "string",
            name: "heroGradientColor1",
            label: "Gradient First Color (Hex)",
            description: "First color or spotlight center",
            ui: {
              component: "color",
            },
          },
          {
            type: "string",
            name: "heroGradientColor2",
            label: "Gradient Second Color (Hex)",
            description: "Second color or outer edge",
            ui: {
              component: "color",
            },
          },
          {
            type: "string",
            name: "heroOverlay",
            label: "Hero Background Darkening",
            description: "Turn the darkening gradient overlay on or off.",
            options: [
              { value: "on", label: "On (Enabled - Default)" },
              { value: "off", label: "Off (Disabled)" },
            ],
            ui: {
              defaultValue: "on",
            },
          },
          {
            type: "number",
            name: "heroOverlayAmount",
            label: "Darkening Amount",
            description: "Slide to adjust darkness (Default: 50% - Light / Eased).",
            ui: {
              component: RangeSlider,
              defaultValue: 50,
            },
          },
          {
            type: "string",
            name: "rotatingPrefix",
            label: "Hero Spec Bar: Prefix Label",
            description: "Optional eyebrow prefix before the rotating words (e.g. ON-LOCATION & IN THE EDIT)",
          },
          {
            type: "string",
            name: "rotatingWords",
            label: "Hero Spec Bar: Rotating Disciplines",
            description: "List of service phrases that cycle smoothly in the bottom hero spec bar.",
            list: true,
          },
          {
            type: "string",
            name: "rotatingSuffix",
            label: "Hero Spec Bar: Ending Location Text",
            description: "Static trailing text after the rotating discipline (e.g. across Cambridge, London & the UK.)",
          },
          // ─── 📄 SECTION 3: OVERVIEW & APPROACH ──────────────────────────
          {
            type: "string",
            name: "approachTag",
            label: "Section 3: Overview Tag",
          },
          {
            type: "string",
            name: "approachHeading",
            label: "Section 3: Overview Heading",
            description: "Use *asterisks* to highlight with amber gradient.",
            required: true,
          },
          {
            type: "string",
            name: "approachBody",
            label: "Section 3: Overview Body",
            ui: {
              component: "textarea",
            },
            required: true,
          },
          {
            type: "string",
            name: "approachPrimaryLinkLabel",
            label: "Section 3: Primary Link Text",
          },
          {
            type: "string",
            name: "approachPrimaryLinkHref",
            label: "Section 3: Primary Link URL",
          },
          {
            type: "string",
            name: "approachSecondaryLinkLabel",
            label: "Section 3: Secondary Link Text",
          },
          {
            type: "string",
            name: "approachSecondaryLinkHref",
            label: "Section 3: Secondary Link URL",
          },

          // ─── ⏱️ SECTION 4: TIMELINE ─────────────────────────────────────
          {
            type: "string",
            name: "timelineHeading",
            label: "Section 4: Timeline Heading",
            description: "Default: Ten years behind the lens. *Built for today.* Wrap words in *asterisks* for the animated underline accent.",
            required: true,
          },
          {
            type: "string",
            name: "timelineTag",
            label: "Section 4: Timeline Tag",
          },
          {
            type: "string",
            name: "timelineDescription",
            label: "Section 4: Timeline Description",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "object",
            name: "milestones",
            label: "Section 4: Timeline Milestones",
            list: true,
            ui: {
              itemProps: (item) => ({
                label: `${item?.year || ""} - ${item?.title || "Milestone"}`,
              }),
            },
            fields: [
              { type: "string", name: "year", label: "Year (e.g. 2016)", required: true },
              { type: "string", name: "title", label: "Milestone Title", required: true },
              { type: "string", name: "description", label: "Milestone Description", ui: { component: "textarea" }, required: true },
              { type: "string", name: "draftLabel", label: "Draft Label (Optional Legacy)" },
              { type: "string", name: "takeNumber", label: "Take Number (Optional Legacy)" },
              { type: "string", name: "badge", label: "Badge Label (Optional Legacy)" },
            ],
          },
          // ─── 🎯 SECTION 5: CALL TO ACTION ────────────────────────────────
          {
            type: "string",
            name: "ctaTag",
            label: "Section 5: Call to Action Tag",
          },
          {
            type: "string",
            name: "ctaHeading",
            label: "Section 5: Call to Action Heading",
            required: true,
          },
          {
            type: "string",
            name: "ctaText",
            label: "Section 5: Call to Action Description",
            ui: {
              component: "textarea",
            },
            required: true,
          },
          {
            type: "string",
            name: "ctaButtonLabel",
            label: "Section 5: Call to Action Button Text",
            required: true,
          },
          {
            type: "string",
            name: "ctaButtonLink",
            label: "Section 5: Call to Action Button Link",
            required: true,
          },
          {
            type: "string",
            name: "ctaSecondaryButtonLabel",
            label: "Section 5: Call to Action Secondary Button Text",
          },
          {
            type: "string",
            name: "ctaSecondaryButtonLink",
            label: "Section 5: Call to Action Secondary Button Link",
          },
          {
            type: "string",
            name: "ctaTrustSignals",
            label: "Section 5: Call to Action Trust Signals",
            list: true,
          },
        ],
      },
      {
        name: "aboutSlider",
        label: "About: Team Carousel",
        path: "src/content/pages",
        format: "json",
        match: {
          include: "slider",
        },
        ui: {
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          {
            type: "string",
            name: "heading",
            label: "Section 2: Carousel Heading",
            required: true,
          },
          {
            type: "string",
            name: "tag",
            label: "Section 2: Carousel Tag",
          },
          {
            type: "string",
            name: "description",
            label: "Section 2: Carousel Description",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "object",
            name: "slides",
            label: "Section 2: Carousel Slides",
            description: "Showcase slides for team members and key capabilities.",
            list: true,
            ui: {
              itemProps: (item) => ({
                label: `${item?.badge ? `[${item.badge}] ` : ""}${item?.name || "Slide"}`,
              }),
            },
            fields: [
              { type: "string", name: "name", label: "Title / Name", required: true },
              { type: "string", name: "badge", label: "Category Badge (e.g. Leadership, Team)" },
              { type: "image", name: "avatar", label: "Slide Image" },
              { type: "string", name: "videoLoop", label: "Video Loop URL/Path (Optional, e.g. /showreel.mp4)" },
            ],
          },
        ],
      },
      {
        name: "contactPage",
        label: "Contact Page",
        path: "src/content/pages",
        format: "json",
        match: {
          include: "contact",
        },
        ui: {
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          // ─── 🔍 SEO & DISCOVERABILITY ──────────────────────────────────
          {
            type: "string",
            name: "seoTitle",
            label: "🔍 SEO Title (Google & Social)",
            description: "Optimal length: 50–60 characters. Primary keywords & brand name.",
            required: true,
          },
          {
            type: "string",
            name: "seoDescription",
            label: "🔍 SEO Meta Description",
            description: "Optimal length: 140–160 characters. Compelling summary for search snippets.",
            ui: {
              component: "textarea",
            },
            required: true,
          },

          // ─── 📌 SECTION 1: HERO ──────────────────────────────────────────
          {
            type: "string",
            name: "headerTag",
            label: "Section 1: Hero Live Status Badge",
            description: "Default: Live Help Desk: Enquiries Reviewed Within 2 Hours",
          },
          {
            type: "string",
            name: "heading",
            label: "Section 1: Hero Heading",
            description: "Use *asterisks* to highlight with amber gradient. Use _underscores_ for underline. Press Enter for a line break.",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "string",
            name: "description",
            label: "Section 1: Hero Lead",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "string",
            name: "trustSignals",
            label: "Section 1: Trust Reassurance Bullets",
            list: true,
          },
          {
            type: "string",
            name: "displayAs",
            label: "Hero Background Media Type",
            options: [
              { label: "Duo-Tone Gradient Background", value: "gradient" },
              { label: "Video Loop", value: "local-video" },
              { label: "Static Photograph / Image", value: "image" },
              { label: "Solid Background Color", value: "solid" },
              { label: "Solid Background (No Media)", value: "none" },
            ],
          },
          {
            type: "string",
            name: "localVideoPath",
            label: "Local Video Path (When Video selected)",
            description: "e.g. /showreel.mp4",
          },
          {
            type: "image",
            name: "imagePath",
            label: "Poster / Background Image",
          },
          {
            type: "string",
            name: "heroOverlay",
            label: "Hero Background Darkening",
            description: "Turn the darkening gradient overlay on or off.",
            options: [
              { value: "on", label: "On (Enabled - Default)" },
              { value: "off", label: "Off (Disabled)" },
            ],
            ui: {
              defaultValue: "on",
            },
          },
          {
            type: "number",
            name: "heroOverlayAmount",
            label: "Darkening Amount",
            description: "Slide to adjust darkness (Default: 50% - Light / Eased).",
            ui: {
              component: RangeSlider,
              defaultValue: 50,
            },
          },
          {
            type: "string",
            name: "heroSolidColor",
            label: "⬛ Solid Background Color (Hex)",
            description: "Pick a hex color when Solid option is selected (e.g. #09090c)",
            ui: {
              component: "color",
            },
          },
          {
            type: "string",
            name: "heroGradientDirection",
            label: "Gradient Direction (When Gradient selected)",
            options: [
              { value: "to bottom right", label: "Diagonal (Top-Left to Bottom-Right)" },
              { value: "to bottom", label: "Vertical (Top to Bottom)" },
              { value: "to right", label: "Horizontal (Left to Right)" },
              { value: "to top right", label: "Reverse Diagonal (Bottom-Left to Top-Right)" },
              { value: "to bottom left", label: "Opposite Diagonal (Top-Right to Bottom-Left)" },
              { value: "radial", label: "Center Spotlight (Radial)" },
            ],
          },
          {
            type: "string",
            name: "heroGradientColor1",
            label: "Gradient First Color (Hex)",
            description: "First color or spotlight center",
            ui: {
              component: "color",
            },
          },
          {
            type: "string",
            name: "heroGradientColor2",
            label: "Gradient Second Color (Hex)",
            description: "Second color or gradient base",
            ui: {
              component: "color",
            },
          },

          // ─── 📝 SECTION 2: 5-STEP INQUIRIES FORM FLOW ─────────────────────
          {
            type: "string",
            name: "step1Tag",
            label: "Section 2: Step 1 Tagline",
            description: "e.g. 01 ➔ Introduce Yourself",
          },
          {
            type: "string",
            name: "step1Title",
            label: "Section 2: Step 1 Question Title",
            description: "e.g. What is your *name* and *company* or organisation? * (Wrap words in *asterisks* for the animated underline accent)",
            required: true,
          },
          {
            type: "string",
            name: "step1Placeholder",
            label: "Section 2: Step 1 Name Placeholder",
            description: "e.g. Your full name *",
          },
          {
            type: "string",
            name: "step1CompanyPlaceholder",
            label: "Section 2: Step 1 Company Placeholder",
            description: "e.g. Company or organisation name (optional)",
          },
          {
            type: "string",
            name: "step2Tag",
            label: "Section 2: Step 2 Tagline",
            description: "e.g. 02 ➔ Project Requirement",
          },
          {
            type: "string",
            name: "step2Title",
            label: "Section 2: Step 2 Question Title",
            description: "e.g. Which services are you looking for? *",
            required: true,
          },
          {
            type: "object",
            name: "serviceOptions",
            label: "Section 2: Step 2 Requirement Options",
            description: "Service options users can select for their project brief",
            list: true,
            ui: {
              itemProps: (item) => ({
                label: item?.label || "Service Option",
              }),
            },
            fields: [
              {
                type: "string",
                name: "label",
                label: "Option Label (Visible in Form)",
                required: true,
              },
              {
                type: "string",
                name: "value",
                label: "Option Value (Sent in Email Notification)",
                required: true,
              },
            ],
          },
          {
            type: "string",
            name: "step3Tag",
            label: "Section 2: Step 3 Tagline",
            description: "e.g. 03 ➔ Reachable Contact",
          },
          {
            type: "string",
            name: "step3Title",
            label: "Section 2: Step 3 Question Title",
            description: "e.g. What is your business email address? *",
            required: true,
          },
          {
            type: "string",
            name: "step3Placeholder",
            label: "Section 2: Step 3 Field Placeholder",
            description: "e.g. name@company.com",
          },
          {
            type: "string",
            name: "step3HelpText",
            label: "Section 2: Step 3 Business Email Requirement Note",
            description: "Helper note clarifying business email requirement (e.g. personal accounts not accepted)",
          },
          {
            type: "string",
            name: "step4Tag",
            label: "Section 2: Step 4 Tagline",
            description: "e.g. 04 ➔ Project Brief",
          },
          {
            type: "string",
            name: "step4Title",
            label: "Section 2: Step 4 Question Title",
            description: "e.g. How can we help? *",
            required: true,
          },
          {
            type: "string",
            name: "step4Placeholder",
            label: "Section 2: Step 4 Field Placeholder",
            description: "e.g. Tell us about your event, dates, or visual goals...",
          },
          {
            type: "string",
            name: "step4HelpText",
            label: "Section 2: Step 4 Guidance / AI Brief Tip Banner",
            description: "Helpful tip banner displayed above the brief input",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "string",
            name: "step5Tag",
            label: "Section 2: Step 5 Tagline",
            description: "e.g. 05 ➔ Verification & Consent",
          },
          {
            type: "string",
            name: "step5Title",
            label: "Section 2: Step 5 Question Title",
            description: "e.g. Final Step *",
          },
          {
            type: "string",
            name: "gdprText",
            label: "Section 2: GDPR Consent Statement",
            description: "Consent text shown next to the verification checkbox",
            ui: {
              component: "textarea",
            },
            required: true,
          },
          {
            type: "string",
            name: "submitButtonLabel",
            label: "Section 2: Submit Button Text",
            description: "e.g. Submit Brief",
            required: true,
          },

          // ─── ⚙️ SECTION 3: FORM CONFIGURATION ─────────────────────────────
          {
            type: "string",
            name: "formEndpoint",
            label: "Section 3: FormTorch Endpoint URL",
            description: "Paste your unique FormTorch endpoint here (e.g. https://formtorch.com/f/your-key)",
            required: true,
          },
          {
            type: "string",
            name: "redirectUrl",
            label: "Section 3: Redirect URL After Submission",
            description: "Optional custom thank-you page URL (e.g. /thank-you).",
          },
          {
            type: "boolean",
            name: "enableTurnstile",
            label: "Section 3: Enable Cloudflare Turnstile Anti-Spam",
            description: "Turn on if you want Cloudflare bot verification before submission.",
          },
          {
            type: "string",
            name: "turnstileSiteKey",
            label: "Section 3: Cloudflare Turnstile Site Key",
            description: "Site Key from your Cloudflare Turnstile dashboard.",
          },

        ],
      },
      {
        name: "thankYouPage",
        label: "Thank You Page",
        path: "src/content/pages",
        format: "json",
        match: {
          include: "thank-you",
        },
        ui: {
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          // ─── 🔍 SEO & DISCOVERABILITY ──────────────────────────────────
          {
            type: "string",
            name: "seoTitle",
            label: "🔍 SEO Title (Google & Social)",
            description: "Optimal length: 50–60 characters.",
            required: true,
          },
          {
            type: "string",
            name: "seoDescription",
            label: "🔍 SEO Meta Description",
            description: "Optimal length: 140–160 characters.",
            ui: {
              component: "textarea",
            },
            required: true,
          },

          // ─── 📌 SECTION 1: HERO & CONFIRMATION ────────────────────────────
          {
            type: "string",
            name: "statusBadge",
            label: "Section 1: Status Badge Text",
            description: "Default: Brief Dispatch Confirmed • 24hr Response",
          },
          {
            type: "string",
            name: "heading",
            label: "Section 1: Main Headline",
            description: "Default: We've received your *project brief.* Wrap words in *asterisks* to highlight with amber gradient. Press Enter for a line break.",
            ui: {
              component: "textarea",
            },
            required: true,
          },
          {
            type: "string",
            name: "description",
            label: "Section 1: Subtitle Reassurance Note",
            ui: {
              component: "textarea",
            },
          },

          // ─── 📌 SECTION 2: 3-PHASE ROADMAP ────────────────────────────────
          {
            type: "string",
            name: "phase1Tag",
            label: "Section 2: Phase 1 Eyebrow Tag",
            description: "e.g. Phase 01 // Discovery",
          },
          {
            type: "string",
            name: "phase1Title",
            label: "Section 2: Phase 1 Title",
            description: "e.g. Review & Needs",
          },
          {
            type: "string",
            name: "phase1Desc",
            label: "Section 2: Phase 1 Description",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "string",
            name: "phase2Tag",
            label: "Section 2: Phase 2 Eyebrow Tag",
            description: "e.g. Phase 02 // Scoping",
          },
          {
            type: "string",
            name: "phase2Title",
            label: "Section 2: Phase 2 Title",
            description: "e.g. Proposal & Quote",
          },
          {
            type: "string",
            name: "phase2Desc",
            label: "Section 2: Phase 2 Description",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "string",
            name: "phase3Tag",
            label: "Section 2: Phase 3 Eyebrow Tag",
            description: "e.g. Phase 03 // Launch",
          },
          {
            type: "string",
            name: "phase3Title",
            label: "Section 2: Phase 3 Title",
            description: "e.g. Calendar Lock",
          },
          {
            type: "string",
            name: "phase3Desc",
            label: "Section 2: Phase 3 Description",
            ui: {
              component: "textarea",
            },
          },

          // ─── 📌 SECTION 3: ACTION BUTTONS ─────────────────────────────────
          {
            type: "string",
            name: "primaryBtnLabel",
            label: "Section 3: Primary Button Text",
            description: "Default: Explore Recent Work",
          },
          {
            type: "string",
            name: "primaryBtnLink",
            label: "Section 3: Primary Button Link",
            description: "Default: /work",
          },
          {
            type: "string",
            name: "secondaryBtnLabel",
            label: "Section 3: Secondary Button Text",
            description: "Default: Back to Homepage",
          },
          {
            type: "string",
            name: "secondaryBtnLink",
            label: "Section 3: Secondary Button Link",
            description: "Default: /",
          },
        ],
      },
      {
        name: "privacyPage",
        label: "Privacy & Cookie Policy",
        path: "src/content/pages",
        format: "json",
        match: {
          include: "privacy",
        },
        ui: {
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          // ─── 🔍 SEO & DISCOVERABILITY ──────────────────────────────────
          {
            type: "string",
            name: "seoTitle",
            label: "🔍 SEO Title (Google & Social)",
            description: "Optimal length: 50–60 characters.",
            required: true,
          },
          {
            type: "string",
            name: "seoDescription",
            label: "🔍 SEO Meta Description",
            description: "Optimal length: 140–160 characters.",
            ui: {
              component: "textarea",
            },
            required: true,
          },

          // ─── 📌 SECTION 1: HEADER & PREAMBLE ─────────────────────────────
          {
            type: "string",
            name: "heroTag",
            label: "Section 1: Eyebrow Tag",
            description: "Default: Legal & Compliance",
          },
          {
            type: "string",
            name: "heading",
            label: "Section 1: Main Heading",
            description: "Default: Privacy & Cookie Policy",
            required: true,
          },
          {
            type: "string",
            name: "lastUpdated",
            label: "Section 1: Last Updated Date / Version Badge",
            description: "e.g. Updated June 2026 (DUAA 2025 Compliant)",
          },
          {
            type: "string",
            name: "introText",
            label: "Section 1: Introductory Statement",
            ui: {
              component: "textarea",
            },
          },

          // ─── 📌 SECTION 2: POLICY ARTICLES ────────────────────────────────
          {
            type: "object",
            name: "sections",
            label: "Section 2: Policy Articles & Clauses",
            description: "Add, reorder, or edit the individual clauses of the privacy policy.",
            list: true,
            ui: {
              itemProps: (item) => ({
                label: `${item?.number || "Clause"} - ${item?.title || "Section"}`,
              }),
            },
            fields: [
              {
                type: "string",
                name: "id",
                label: "Section Anchor ID (slug)",
                description: "e.g. controller, data-collected, lawful-basis, cookies",
                required: true,
              },
              {
                type: "string",
                name: "number",
                label: "Clause Number",
                description: "e.g. 01, 02, 03...",
                required: true,
              },
              {
                type: "string",
                name: "title",
                label: "Clause Title",
                required: true,
              },
              {
                type: "string",
                name: "content",
                label: "Clause Content (Supports Markdown: **bold**, * bullet lists, 1. numbered lists)",
                ui: {
                  component: "textarea",
                },
                required: true,
              },
            ],
          },

          // ─── 📌 SECTION 3: COMPLIANCE DESK ────────────────────────────────
          {
            type: "string",
            name: "deskTag",
            label: "Section 3: Compliance Desk Eyebrow Tag",
            description: "Default: Direct Data Rights & DUAA Enquiries",
          },
          {
            type: "string",
            name: "deskTitle",
            label: "Section 3: Compliance Desk Box Title",
            description: "Default: Need to exercise your statutory data rights?",
          },
          {
            type: "string",
            name: "deskDescription",
            label: "Section 3: Compliance Desk Subtitle / Description",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "string",
            name: "deskEmailLabel",
            label: "Section 3: Compliance Desk Email Button Label",
            description: "Default: Email Data Desk",
          },
          {
            type: "string",
            name: "deskCustomEmail",
            label: "Section 3: Compliance Desk Dedicated Email (Optional)",
            description: "Leave empty to use main contact email (contact@filmeditrun.co.uk)",
          },
          {
            type: "string",
            name: "deskCustomPhone",
            label: "Section 3: Compliance Desk Dedicated Telephone (Optional)",
            description: "Leave empty to use main contact telephone",
          },
        ],
      },
      {
        name: "seoSettings",
        label: "SEO & Local Citations",
        path: "src/content/settings",
        format: "json",
        match: {
          include: "seo",
        },
        ui: {
          global: true,
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          // ─── 📌 SECTION 1: BUSINESS DETAILS & SCHEMA.ORG ─────────────────
          {
            type: "string",
            name: "legalName",
            label: "Section 1: Legal Business Entity Name",
            description: "Official registered name (e.g. FilmEditRun Ltd)",
          },
          {
            type: "string",
            name: "companyNumber",
            label: "Section 1: UK Companies House Number",
            description: "Registered company number (e.g. 17576533)",
          },
          {
            type: "string",
            name: "companyRegistration",
            label: "Section 1: Statutory Registration Notice",
            description: "Displayed in the footer legal strip (e.g. Registered in England & Wales (No. 17576533))",
          },
          {
            type: "string",
            name: "tradeMarkNumber",
            label: "Section 1: UK IPO Trade Mark Number",
            description: "Registered trade mark number (e.g. UK00004427732)",
          },
          {
            type: "string",
            name: "telephone",
            label: "Section 1: Contact Telephone Number (Optional)",
            description: "Leave empty to prevent cold calls and phone spam. Google Schema does NOT require a phone number.",
          },
          {
            type: "string",
            name: "email",
            label: "Section 1: Primary Contact Email (Optional)",
            description: "Optional email for Schema.org structured data. Leave empty if you only want inquiries through your contact form.",
          },
          {
            type: "string",
            name: "priceRange",
            label: "Section 1: Price Range Tier",
            description: "Standard Schema tier (e.g. ££-£££)",
          },
          {
            type: "string",
            name: "addressLocality",
            label: "Section 1: Primary City / Locality",
            description: "e.g. Cambridge",
          },
          {
            type: "string",
            name: "addressRegion",
            label: "Section 1: County / Region",
            description: "e.g. Cambridgeshire",
          },
          {
            type: "string",
            name: "postalCode",
            label: "Section 1: Postal Code",
            description: "e.g. CB1 2JW",
          },
          {
            type: "string",
            name: "addressCountry",
            label: "Section 1: Country Code",
            description: "Default: GB",
          },
          {
            type: "string",
            name: "googleMapsUrl",
            label: "Section 1: Google Business Profile / Maps URL",
            description: "Direct link to your verified Google Maps listing",
          },
          {
            type: "number",
            name: "geoLatitude",
            label: "Section 1: Geo Latitude (Optional Pinpoint)",
            description: "e.g. 52.2053 for Cambridge",
          },
          {
            type: "number",
            name: "geoLongitude",
            label: "Section 1: Geo Longitude (Optional Pinpoint)",
            description: "e.g. 0.1218 for Cambridge",
          },

          // ─── 📌 SECTION 2: CITATION PROFILES & DIRECTORY LINKS ────────────
          {
            type: "object",
            name: "backlinkProfiles",
            label: "Section 2: Verified Citation Profiles & Directory Links",
            description: "Manage authoritative backlink profiles (Cambridge Network, Google Business, Vimeo, GitHub, etc.) for both Schema.org entity linking and the sub-footer citation strip",
            list: true,
            ui: {
              itemProps: (item) => ({
                label: item?.name ? `${item.name} (${item?.badgeText || item?.url || ""})` : "Citation Profile",
              }),
            },
            fields: [
              {
                type: "string",
                name: "name",
                label: "Profile / Platform Name",
                required: true,
                description: "e.g. Cambridge Network, Google Business Profile, Vimeo, LinkedIn",
              },
              {
                type: "string",
                name: "url",
                label: "Target Profile URL",
                required: true,
                description: "e.g. https://www.cambridgenetwork.co.uk",
              },
              {
                type: "string",
                name: "badgeText",
                label: "Sub-Badge Text (Optional)",
                description: "Short label displayed next to the link (e.g. Member, Verified, Portfolio, Company)",
              },
              {
                type: "boolean",
                name: "showInFooter",
                label: "Show Link in Sub-Footer Citation Strip?",
                description: "Toggle on to display in the visible footer. (Unchecked profiles are still included in Google Schema.org sameAs)",
              },
            ],
          },
        ],
      },
      {
        name: "gradeSettings",
        label: "Grade Switcher",
        path: "src/content/settings",
        format: "json",
        match: {
          include: "theme",
        },
        ui: {
          global: true,
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          // ─── 📌 SECTION 1: DEFAULT GRADE & FLOATING DOCK ─────────────────
          {
            type: "string",
            name: "defaultTheme",
            label: "Section 1: Default Global Aesthetic / Grade",
            description: "Baseline visual grade for visitors (Dark Noir, High-Key Light, or Supernova Gradient)",
            options: [
              { value: "dark-noir", label: "Dark Noir (Obsidian Low-Key)" },
              { value: "high-key", label: "High-Key Light (Crisp Minimalist)" },
              { value: "supernova", label: "Supernova Gradient (Cosmic Duotone Mesh)" },
            ],
          },
          {
            type: "boolean",
            name: "enableThemeSwitcher",
            label: "Section 1: Enable Floating Grade Switcher Dock?",
            description: "Show the slide-out Grade Switcher dock on the right edge of the viewport",
          },
          {
            type: "string",
            name: "themeSwitcherTitle",
            label: "Section 1: Grade Switcher Dock Title (Optional)",
            description: "Header label for the compact grade dock (default: GRADE)",
          },

          // ─── 📌 SECTION 2: GRADE 1 - DARK NOIR ────────────────────────────
          {
            type: "string",
            name: "darkNoirTitle",
            label: "Section 2: Dark Noir Display Name",
            description: "Display title in the floating grade switcher dock (e.g. Dark Noir)",
          },
          {
            type: "string",
            name: "darkNoirAccentColor",
            label: "Section 2: Dark Noir Accent Color (Hex)",
            description: "Default: #e8c547 (Warm Amber)",
            ui: {
              component: "color",
            },
          },

          // ─── 📌 SECTION 3: GRADE 2 - HIGH-KEY LIGHT ───────────────────────
          {
            type: "string",
            name: "highKeyTitle",
            label: "Section 3: High-Key Light Display Name",
            description: "Display title in the floating grade switcher dock (e.g. High-Key Light)",
          },
          {
            type: "string",
            name: "highKeyAccentColor",
            label: "Section 3: High-Key Light Accent Color (Hex)",
            description: "Default: #e11d48 (Accent Red)",
            ui: {
              component: "color",
            },
          },
          {
            type: "string",
            name: "highKeyBgColor",
            label: "Section 3: High-Key Light Canvas Background (Hex)",
            description: "Default: #ffffff (Pure White)",
            ui: {
              component: "color",
            },
          },

          // ─── 📌 SECTION 4: GRADE 3 - SUPERNOVA DUOTONE ────────────────────
          {
            type: "string",
            name: "supernovaTitle",
            label: "Section 4: Supernova Display Name",
            description: "Display title in the floating grade switcher dock (e.g. Supernova)",
          },
          {
            type: "string",
            name: "supernovaAccentColor",
            label: "Section 4: Supernova Primary Accent (Hex)",
            description: "Primary neon gradient glow (Default: #f43f5e)",
            ui: {
              component: "color",
            },
          },
          {
            type: "string",
            name: "supernovaSecondaryColor",
            label: "Section 4: Supernova Secondary Mesh Color (Hex)",
            description: "Secondary mesh duotone glow (Default: #8b5cf6)",
            ui: {
              component: "color",
            },
          },
        ],
      },
      {
        name: "footerSettings",
        label: "Footer",
        path: "src/content/settings",
        format: "json",
        match: {
          include: "footer",
        },
        ui: {
          global: true,
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          // ─── 📌 SECTION 1: TOP BAR & TAGLINE ─────────────────────────────
          {
            type: "string",
            name: "studioTagline",
            label: "Section 1: Tagline",
            description: "Descriptive sentence under the brand wordmark",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "string",
            name: "commissionButtonLabel",
            label: "Section 1: Button Label",
          },
          {
            type: "string",
            name: "commissionButtonLink",
            label: "Section 1: Button Link",
          },

          // ─── 📌 SECTION 2: COLUMN 1 - SERVICES ────────────────────────────
          {
            type: "string",
            name: "capabilitiesHeading",
            label: "Section 2: Column 1 - Heading",
          },
          {
            type: "string",
            name: "servicesLinkLabel",
            label: "Section 2: Column 1 - Link Label",
            description: "e.g. All Services & Specs →",
          },
          {
            type: "string",
            name: "servicesLinkUrl",
            label: "Section 2: Column 1 - Link URL",
            description: "e.g. /services",
          },

          // ─── 📌 SECTION 3: COLUMN 2 - NAVIGATION ──────────────────────────
          {
            type: "string",
            name: "studioHeading",
            label: "Section 3: Column 2 - Heading",
          },
          {
            type: "object",
            name: "studioLinks",
            label: "Section 3: Column 2 - Links",
            list: true,
            ui: {
              itemProps: (item) => ({
                label: item?.label ? `${item.label} (${item?.href || ""})` : "Navigation Link",
              }),
            },
            fields: [
              { type: "string", name: "label", label: "Link Label", required: true },
              { type: "string", name: "href", label: "Link URL", required: true },
            ],
          },

          // ─── 📌 SECTION 4: COLUMN 3 - LOCATIONS ───────────────────────────
          {
            type: "string",
            name: "presenceHeading",
            label: "Section 4: Column 3 - Heading",
          },
          {
            type: "string",
            name: "cambridgeTitle",
            label: "Section 4: Column 3 - Cambridge Title",
            description: "Default: Cambridge",
          },
          {
            type: "string",
            name: "cambridgeSubtitle",
            label: "Section 4: Column 3 - Cambridge Subtitle",
          },
          {
            type: "string",
            name: "cambridgeLink",
            label: "Section 4: Column 3 - Cambridge Link URL",
          },
          {
            type: "string",
            name: "londonTitle",
            label: "Section 4: Column 3 - London Title",
            description: "Default: London",
          },
          {
            type: "string",
            name: "londonSubtitle",
            label: "Section 4: Column 3 - London Subtitle",
          },
          {
            type: "string",
            name: "londonLink",
            label: "Section 4: Column 3 - London Link URL",
            description: "Default: /london",
          },
          {
            type: "string",
            name: "worldwideTitle",
            label: "Section 4: Column 3 - Worldwide Title",
            description: "Default: UK-Wide & Worldwide",
          },
          {
            type: "string",
            name: "worldwideSubtitle",
            label: "Section 4: Column 3 - Worldwide Subtitle",
          },

          // ─── 📌 SECTION 5: COLUMN 4 - CONTACT & STATUS ────────────────────
          {
            type: "string",
            name: "directHeading",
            label: "Section 5: Column 4 - Heading",
          },
          {
            type: "string",
            name: "inquiriesLabel",
            label: "Section 5: Column 4 - Item 1 Label",
            description: "Default: Inquiries",
          },
          {
            type: "string",
            name: "inquiriesActionText",
            label: "Section 5: Column 4 - Item 1 Action Text",
            description: "Default: Start Project Brief →",
          },
          {
            type: "string",
            name: "inquiriesActionLink",
            label: "Section 5: Column 4 - Item 1 Action Link",
            description: "Default: /contact",
          },
          {
            type: "string",
            name: "productionHubLabel",
            label: "Section 5: Column 4 - Item 2 Label",
            description: "Default: Hubs",
          },
          {
            type: "string",
            name: "productionHub",
            label: "Section 5: Column 4 - Item 2 Text",
          },
          {
            type: "string",
            name: "studioStatusLabel",
            label: "Section 5: Column 4 - Status Badge Label",
            description: "Default: Status",
          },
          {
            type: "string",
            name: "studioStatus",
            label: "Section 5: Column 4 - Status Badge Text",
            description: "Default: Available",
          },

          // ─── 📌 SECTION 6: COPYRIGHT & LEGAL ──────────────────────────────
          {
            type: "string",
            name: "copyrightTagline",
            label: "Section 6: Copyright Tagline",
          },
          {
            type: "string",
            name: "backToTopLabel",
            label: "Section 6: Back to Top Label",
            description: "Default: Back to top",
          },
        ],
      },
    ],
  },
});
