import { h } from "vue";
import DefaultTheme from "vitepress/theme";
import { useData } from "vitepress";
import "./custom.css";

export default {
  extends: DefaultTheme,
  Layout() {
    const { frontmatter } = useData();
    return h(DefaultTheme.Layout, null, {
      // Use the existing localized search dialog and its keyboard handling.
      "home-hero-info-after": () =>
        h("button", {
          type: "button",
          class: "docs-search",
          onClick: () => document.querySelector(".VPNavBarSearch button")?.click(),
        }, [
          h("span", { class: "vp-icon DocSearch-Search-Icon", "aria-hidden": true }),
          frontmatter.value.searchLabel,
        ]),
    });
  },
};
