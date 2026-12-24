import type { DefaultTheme } from "vitepress";

// VitePress prints this config into every page. Google reads "/proxy" there as
// a page of its own when its folder is only in `base`, so links go out whole.
export function withFullLinks(
  items: Array<DefaultTheme.SidebarItem>,
  parentBase = "",
): Array<DefaultTheme.SidebarItem> {
  return items.map(({ base = parentBase, link, items: children, ...item }) => ({
    ...item,
    ...(link ? { link: base + link } : {}),
    ...(children ? { items: withFullLinks(children, base) } : {}),
  }));
}
