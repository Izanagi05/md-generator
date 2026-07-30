import CheatSheet from "./cheatsheet";

function cssPropToJs(prop: string) {
  return prop
    .trim()
    .replace(/-([a-z])/g, (_, c) => c.toUpperCase());
}

function applyCssDeclaration(style: any, declaration: string) {
  const parts = declaration.split(":");
  if (parts.length < 2) return;

  const prop = cssPropToJs(parts[0]);
  const value = parts.slice(1).join(":").replace(";", "").trim();

  style[prop] = value;
}
export function tailwindToStyle(classes: string[] = []) {
  const style: any = {};

  const classSet = new Set(classes);

  CheatSheet.forEach((group) => {
    group.content.forEach((content) => {
      content.table.forEach((row) => {
        const twClass = row[0];
        const cssValue = row[1];

        if (classSet.has(twClass)) {
          applyCssDeclaration(style, cssValue);
        }
      });
    });
  });

  return style;
}
// export function tailwindToStyle(classes: string[] = []) {
//   const style: any = {};

//   for (const cls of classes) {
//     switch (cls) {
//       case "flex":
//         style.display = "flex";
//         break;
//       case "flex-col":
//         style.flexDirection = "column";
//         break;

//       case "items-center":
//         style.alignItems = "center";
//         break;

//       case "justify-center":
//         style.justifyContent = "center";
//         break;

//       case "text-center":
//         style.textAlign = "center";
//         break;

//       case "bg-white":
//         style.background = "#ffffff";
//         break;

//       case "text-white":
//         style.color = "#ffffff";
//         break;

//       case "text-slate-900":
//         style.color = "#0f172a";
//         break;

//       case "font-bold":
//         style.fontWeight = 700;
//         break;

//       case "font-semibold":
//         style.fontWeight = 600;
//         break;
//       case "gap-4":
//         style.gap = "16px";
//         break;
//       case "rounded-lg":
//         style.borderRadius = "8px";
//         break;
//       case "bg-indigo-600":
//         style.background = "#4f46e5";
//         break;
//       case "border":
//         style.borderWidth = "1px";
//         break;
//       case "border-slate-300":
//         style.border = "1px solid #cbd5e1";
//         break;
//       case "px-6":
//         style.paddingLeft = "24px";
//         style.paddingRight = "24px";
//         break;
//       case "py-3":
//         style.paddingTop = "12px";
//         style.paddingBottom = "12px";
//         break;

//       // Display
//       case "block":
//         style.display = "block";
//         break;

//       case "inline-block":
//         style.display = "inline-block";
//         break;

//       case "inline":
//         style.display = "inline";
//         break;

//       case "hidden":
//         style.display = "none";
//         break;

//       case "inline-flex":
//         style.display = "inline-flex";
//         break;

//       case "grid":
//         style.display = "grid";
//         break;

//       case "inline-grid":
//         style.display = "inline-grid";
//         break;

//       case "flow-root":
//         style.display = "flow-root";
//         break;

//       case "contents":
//         style.display = "contents";
//         break;

//       case "table":
//         style.display = "table";
//         break;

//       case "inline-table":
//         style.display = "inline-table";
//         break;

//       case "table-caption":
//         style.display = "table-caption";
//         break;

//       case "table-cell":
//         style.display = "table-cell";
//         break;

//       case "table-column":
//         style.display = "table-column";
//         break;

//       case "table-column-group":
//         style.display = "table-column-group";
//         break;

//       case "table-footer-group":
//         style.display = "table-footer-group";
//         break;

//       case "table-header-group":
//         style.display = "table-header-group";
//         break;

//       case "table-row-group":
//         style.display = "table-row-group";
//         break;

//       case "table-row":
//         style.display = "table-row";
//         break;

//       case "list-item":
//         style.display = "list-item";
//         break;

//       // Flex direction
//       case "flex-row":
//         style.flexDirection = "row";
//         break;

//       case "flex-row-reverse":
//         style.flexDirection = "row-reverse";
//         break;

//       case "flex-col-reverse":
//         style.flexDirection = "column-reverse";
//         break;

//       // Flex wrap
//       case "flex-wrap":
//         style.flexWrap = "wrap";
//         break;

//       case "flex-nowrap":
//         style.flexWrap = "nowrap";
//         break;

//       case "flex-wrap-reverse":
//         style.flexWrap = "wrap-reverse";
//         break;

//       // Flex
//       case "flex-1":
//         style.flex = "1 1 0%";
//         break;

//       case "flex-auto":
//         style.flex = "1 1 auto";
//         break;

//       case "flex-initial":
//         style.flex = "0 1 auto";
//         break;

//       case "flex-none":
//         style.flex = "none";
//         break;

//       // Flex grow
//       case "grow":
//         style.flexGrow = 1;
//         break;

//       case "grow-0":
//         style.flexGrow = 0;
//         break;

//       // Flex shrink
//       case "shrink":
//         style.flexShrink = 1;
//         break;

//       case "shrink-0":
//         style.flexShrink = 0;
//         break;

//       // Align items
//       case "items-start":
//         style.alignItems = "flex-start";
//         break;

//       case "items-end":
//         style.alignItems = "flex-end";
//         break;

//       case "items-baseline":
//         style.alignItems = "baseline";
//         break;

//       case "items-stretch":
//         style.alignItems = "stretch";
//         break;

//       // Justify content
//       case "justify-start":
//         style.justifyContent = "flex-start";
//         break;

//       case "justify-end":
//         style.justifyContent = "flex-end";
//         break;

//       case "justify-between":
//         style.justifyContent = "space-between";
//         break;

//       case "justify-around":
//         style.justifyContent = "space-around";
//         break;

//       case "justify-evenly":
//         style.justifyContent = "space-evenly";
//         break;

//       case "justify-stretch":
//         style.justifyContent = "stretch";
//         break;

//       case "justify-normal":
//         style.justifyContent = "normal";
//         break;

//       // Align content
//       case "content-normal":
//         style.alignContent = "normal";
//         break;

//       case "content-center":
//         style.alignContent = "center";
//         break;

//       case "content-start":
//         style.alignContent = "flex-start";
//         break;

//       case "content-end":
//         style.alignContent = "flex-end";
//         break;

//       case "content-between":
//         style.alignContent = "space-between";
//         break;

//       case "content-around":
//         style.alignContent = "space-around";
//         break;

//       case "content-evenly":
//         style.alignContent = "space-evenly";
//         break;

//       case "content-baseline":
//         style.alignContent = "baseline";
//         break;

//       case "content-stretch":
//         style.alignContent = "stretch";
//         break;

//       // Align self
//       case "self-auto":
//         style.alignSelf = "auto";
//         break;

//       case "self-start":
//         style.alignSelf = "flex-start";
//         break;

//       case "self-end":
//         style.alignSelf = "flex-end";
//         break;

//       case "self-center":
//         style.alignSelf = "center";
//         break;

//       case "self-stretch":
//         style.alignSelf = "stretch";
//         break;

//       case "self-baseline":
//         style.alignSelf = "baseline";
//         break;

//       // Order
//       case "order-first":
//         style.order = -9999;
//         break;

//       case "order-last":
//         style.order = 9999;
//         break;

//       case "order-none":
//         style.order = 0;
//         break;

//       case "order-1":
//         style.order = 1;
//         break;

//       case "order-2":
//         style.order = 2;
//         break;

//       case "order-3":
//         style.order = 3;
//         break;

//       case "order-4":
//         style.order = 4;
//         break;

//       case "order-5":
//         style.order = 5;
//         break;

//       case "order-6":
//         style.order = 6;
//         break;

//       case "order-7":
//         style.order = 7;
//         break;

//       case "order-8":
//         style.order = 8;
//         break;

//       case "order-9":
//         style.order = 9;
//         break;

//       case "order-10":
//         style.order = 10;
//         break;

//       case "order-11":
//         style.order = 11;
//         break;

//       case "order-12":
//         style.order = 12;
//         break;

//       // Place content
//       case "place-content-center":
//         style.placeContent = "center";
//         break;

//       case "place-content-start":
//         style.placeContent = "start";
//         break;

//       case "place-content-end":
//         style.placeContent = "end";
//         break;

//       case "place-content-between":
//         style.placeContent = "space-between";
//         break;

//       case "place-content-around":
//         style.placeContent = "space-around";
//         break;

//       case "place-content-evenly":
//         style.placeContent = "space-evenly";
//         break;

//       case "place-content-baseline":
//         style.placeContent = "baseline";
//         break;

//       case "place-content-stretch":
//         style.placeContent = "stretch";
//         break;

//       // Place items
//       case "place-items-start":
//         style.placeItems = "start";
//         break;

//       case "place-items-end":
//         style.placeItems = "end";
//         break;

//       case "place-items-center":
//         style.placeItems = "center";
//         break;

//       case "place-items-baseline":
//         style.placeItems = "baseline";
//         break;

//       case "place-items-stretch":
//         style.placeItems = "stretch";
//         break;

//       // Place self
//       case "place-self-auto":
//         style.placeSelf = "auto";
//         break;

//       case "place-self-start":
//         style.placeSelf = "start";
//         break;

//       case "place-self-end":
//         style.placeSelf = "end";
//         break;

//       case "place-self-center":
//         style.placeSelf = "center";
//         break;

//       case "place-self-stretch":
//         style.placeSelf = "stretch";
//         break;

//       // =====================================================
//       // PADDING
//       // =====================================================

//       case "p-0":
//         style.padding = "0";
//         break;

//       case "p-px":
//         style.padding = "1px";
//         break;

//       case "p-0.5":
//         style.padding = "0.125rem";
//         break;

//       case "p-1":
//         style.padding = "0.25rem";
//         break;

//       case "p-1.5":
//         style.padding = "0.375rem";
//         break;

//       case "p-2":
//         style.padding = "0.5rem";
//         break;

//       case "p-2.5":
//         style.padding = "0.625rem";
//         break;

//       case "p-3":
//         style.padding = "0.75rem";
//         break;

//       case "p-3.5":
//         style.padding = "0.875rem";
//         break;

//       case "p-4":
//         style.padding = "1rem";
//         break;

//       case "p-5":
//         style.padding = "1.25rem";
//         break;

//       case "p-6":
//         style.padding = "1.5rem";
//         break;

//       case "p-7":
//         style.padding = "1.75rem";
//         break;

//       case "p-8":
//         style.padding = "2rem";
//         break;

//       case "p-9":
//         style.padding = "2.25rem";
//         break;

//       case "p-10":
//         style.padding = "2.5rem";
//         break;

//       case "p-11":
//         style.padding = "2.75rem";
//         break;

//       case "p-12":
//         style.padding = "3rem";
//         break;

//       case "p-14":
//         style.padding = "3.5rem";
//         break;

//       case "p-16":
//         style.padding = "4rem";
//         break;

//       case "p-20":
//         style.padding = "5rem";
//         break;

//       case "p-24":
//         style.padding = "6rem";
//         break;

//       case "p-28":
//         style.padding = "7rem";
//         break;

//       case "p-32":
//         style.padding = "8rem";
//         break;

//       case "p-36":
//         style.padding = "9rem";
//         break;

//       case "p-40":
//         style.padding = "10rem";
//         break;

//       case "p-44":
//         style.padding = "11rem";
//         break;

//       case "p-48":
//         style.padding = "12rem";
//         break;

//       case "p-52":
//         style.padding = "13rem";
//         break;

//       case "p-56":
//         style.padding = "14rem";
//         break;

//       case "p-60":
//         style.padding = "15rem";
//         break;

//       case "p-64":
//         style.padding = "16rem";
//         break;

//       case "p-72":
//         style.padding = "18rem";
//         break;

//       case "p-80":
//         style.padding = "20rem";
//         break;

//       case "p-96":
//         style.padding = "24rem";
//         break;

//       // =====================================================
//       // PADDING X
//       // =====================================================

//       case "px-0":
//         style.paddingLeft = "0";
//         style.paddingRight = "0";
//         break;

//       case "px-px":
//         style.paddingLeft = "1px";
//         style.paddingRight = "1px";
//         break;

//       case "px-0.5":
//         style.paddingLeft = "0.125rem";
//         style.paddingRight = "0.125rem";
//         break;

//       case "px-1":
//         style.paddingLeft = "0.25rem";
//         style.paddingRight = "0.25rem";
//         break;

//       case "px-1.5":
//         style.paddingLeft = "0.375rem";
//         style.paddingRight = "0.375rem";
//         break;

//       case "px-2":
//         style.paddingLeft = "0.5rem";
//         style.paddingRight = "0.5rem";
//         break;

//       case "px-2.5":
//         style.paddingLeft = "0.625rem";
//         style.paddingRight = "0.625rem";
//         break;

//       case "px-3":
//         style.paddingLeft = "0.75rem";
//         style.paddingRight = "0.75rem";
//         break;

//       case "px-3.5":
//         style.paddingLeft = "0.875rem";
//         style.paddingRight = "0.875rem";
//         break;

//       case "px-4":
//         style.paddingLeft = "1rem";
//         style.paddingRight = "1rem";
//         break;

//       case "px-5":
//         style.paddingLeft = "1.25rem";
//         style.paddingRight = "1.25rem";
//         break;

//       case "px-6":
//         style.paddingLeft = "1.5rem";
//         style.paddingRight = "1.5rem";
//         break;

//       case "px-7":
//         style.paddingLeft = "1.75rem";
//         style.paddingRight = "1.75rem";
//         break;

//       case "px-8":
//         style.paddingLeft = "2rem";
//         style.paddingRight = "2rem";
//         break;

//       case "px-9":
//         style.paddingLeft = "2.25rem";
//         style.paddingRight = "2.25rem";
//         break;

//       case "px-10":
//         style.paddingLeft = "2.5rem";
//         style.paddingRight = "2.5rem";
//         break;

//       case "px-11":
//         style.paddingLeft = "2.75rem";
//         style.paddingRight = "2.75rem";
//         break;

//       case "px-12":
//         style.paddingLeft = "3rem";
//         style.paddingRight = "3rem";
//         break;

//       case "px-14":
//         style.paddingLeft = "3.5rem";
//         style.paddingRight = "3.5rem";
//         break;

//       case "px-16":
//         style.paddingLeft = "4rem";
//         style.paddingRight = "4rem";
//         break;

//       case "px-20":
//         style.paddingLeft = "5rem";
//         style.paddingRight = "5rem";
//         break;

//       case "px-24":
//         style.paddingLeft = "6rem";
//         style.paddingRight = "6rem";
//         break;

//       case "px-28":
//         style.paddingLeft = "7rem";
//         style.paddingRight = "7rem";
//         break;

//       case "px-32":
//         style.paddingLeft = "8rem";
//         style.paddingRight = "8rem";
//         break;

//       case "px-36":
//         style.paddingLeft = "9rem";
//         style.paddingRight = "9rem";
//         break;

//       case "px-40":
//         style.paddingLeft = "10rem";
//         style.paddingRight = "10rem";
//         break;

//       case "px-44":
//         style.paddingLeft = "11rem";
//         style.paddingRight = "11rem";
//         break;

//       case "px-48":
//         style.paddingLeft = "12rem";
//         style.paddingRight = "12rem";
//         break;

//       case "px-52":
//         style.paddingLeft = "13rem";
//         style.paddingRight = "13rem";
//         break;

//       case "px-56":
//         style.paddingLeft = "14rem";
//         style.paddingRight = "14rem";
//         break;

//       case "px-60":
//         style.paddingLeft = "15rem";
//         style.paddingRight = "15rem";
//         break;

//       case "px-64":
//         style.paddingLeft = "16rem";
//         style.paddingRight = "16rem";
//         break;

//       case "px-72":
//         style.paddingLeft = "18rem";
//         style.paddingRight = "18rem";
//         break;

//       case "px-80":
//         style.paddingLeft = "20rem";
//         style.paddingRight = "20rem";
//         break;

//       case "px-96":
//         style.paddingLeft = "24rem";
//         style.paddingRight = "24rem";
//         break;

//       // =====================================================
//       // PADDING Y
//       // =====================================================

//       case "py-0":
//         style.paddingTop = "0";
//         style.paddingBottom = "0";
//         break;

//       case "py-px":
//         style.paddingTop = "1px";
//         style.paddingBottom = "1px";
//         break;

//       case "py-0.5":
//         style.paddingTop = "0.125rem";
//         style.paddingBottom = "0.125rem";
//         break;

//       case "py-1":
//         style.paddingTop = "0.25rem";
//         style.paddingBottom = "0.25rem";
//         break;

//       case "py-1.5":
//         style.paddingTop = "0.375rem";
//         style.paddingBottom = "0.375rem";
//         break;

//       case "py-2":
//         style.paddingTop = "0.5rem";
//         style.paddingBottom = "0.5rem";
//         break;

//       case "py-2.5":
//         style.paddingTop = "0.625rem";
//         style.paddingBottom = "0.625rem";
//         break;

//       case "py-3":
//         style.paddingTop = "0.75rem";
//         style.paddingBottom = "0.75rem";
//         break;

//       case "py-3.5":
//         style.paddingTop = "0.875rem";
//         style.paddingBottom = "0.875rem";
//         break;

//       case "py-4":
//         style.paddingTop = "1rem";
//         style.paddingBottom = "1rem";
//         break;

//       case "py-5":
//         style.paddingTop = "1.25rem";
//         style.paddingBottom = "1.25rem";
//         break;

//       case "py-6":
//         style.paddingTop = "1.5rem";
//         style.paddingBottom = "1.5rem";
//         break;

//       case "py-7":
//         style.paddingTop = "1.75rem";
//         style.paddingBottom = "1.75rem";
//         break;

//       case "py-8":
//         style.paddingTop = "2rem";
//         style.paddingBottom = "2rem";
//         break;

//       case "py-9":
//         style.paddingTop = "2.25rem";
//         style.paddingBottom = "2.25rem";
//         break;

//       case "py-10":
//         style.paddingTop = "2.5rem";
//         style.paddingBottom = "2.5rem";
//         break;

//       case "py-11":
//         style.paddingTop = "2.75rem";
//         style.paddingBottom = "2.75rem";
//         break;

//       case "py-12":
//         style.paddingTop = "3rem";
//         style.paddingBottom = "3rem";
//         break;

//       case "py-14":
//         style.paddingTop = "3.5rem";
//         style.paddingBottom = "3.5rem";
//         break;

//       case "py-16":
//         style.paddingTop = "4rem";
//         style.paddingBottom = "4rem";
//         break;

//       case "py-20":
//         style.paddingTop = "5rem";
//         style.paddingBottom = "5rem";
//         break;

//       case "py-24":
//         style.paddingTop = "6rem";
//         style.paddingBottom = "6rem";
//         break;

//       case "py-28":
//         style.paddingTop = "7rem";
//         style.paddingBottom = "7rem";
//         break;

//       case "py-32":
//         style.paddingTop = "8rem";
//         style.paddingBottom = "8rem";
//         break;

//       case "py-36":
//         style.paddingTop = "9rem";
//         style.paddingBottom = "9rem";
//         break;

//       case "py-40":
//         style.paddingTop = "10rem";
//         style.paddingBottom = "10rem";
//         break;

//       case "py-44":
//         style.paddingTop = "11rem";
//         style.paddingBottom = "11rem";
//         break;

//       case "py-48":
//         style.paddingTop = "12rem";
//         style.paddingBottom = "12rem";
//         break;

//       case "py-52":
//         style.paddingTop = "13rem";
//         style.paddingBottom = "13rem";
//         break;

//       case "py-56":
//         style.paddingTop = "14rem";
//         style.paddingBottom = "14rem";
//         break;

//       case "py-60":
//         style.paddingTop = "15rem";
//         style.paddingBottom = "15rem";
//         break;

//       case "py-64":
//         style.paddingTop = "16rem";
//         style.paddingBottom = "16rem";
//         break;

//       case "py-72":
//         style.paddingTop = "18rem";
//         style.paddingBottom = "18rem";
//         break;

//       case "py-80":
//         style.paddingTop = "20rem";
//         style.paddingBottom = "20rem";
//         break;

//       case "py-96":
//         style.paddingTop = "24rem";
//         style.paddingBottom = "24rem";
//         break;

//       // =====================================================
//       // PADDING TOP
//       // =====================================================

//       case "pt-0":
//         style.paddingTop = "0";
//         break;

//       case "pt-px":
//         style.paddingTop = "1px";
//         break;

//       case "pt-0.5":
//         style.paddingTop = "0.125rem";
//         break;

//       case "pt-1":
//         style.paddingTop = "0.25rem";
//         break;

//       case "pt-1.5":
//         style.paddingTop = "0.375rem";
//         break;

//       case "pt-2":
//         style.paddingTop = "0.5rem";
//         break;

//       case "pt-2.5":
//         style.paddingTop = "0.625rem";
//         break;

//       case "pt-3":
//         style.paddingTop = "0.75rem";
//         break;

//       case "pt-3.5":
//         style.paddingTop = "0.875rem";
//         break;

//       case "pt-4":
//         style.paddingTop = "1rem";
//         break;

//       case "pt-5":
//         style.paddingTop = "1.25rem";
//         break;

//       case "pt-6":
//         style.paddingTop = "1.5rem";
//         break;

//       case "pt-7":
//         style.paddingTop = "1.75rem";
//         break;

//       case "pt-8":
//         style.paddingTop = "2rem";
//         break;

//       case "pt-9":
//         style.paddingTop = "2.25rem";
//         break;

//       case "pt-10":
//         style.paddingTop = "2.5rem";
//         break;

//       case "pt-11":
//         style.paddingTop = "2.75rem";
//         break;

//       case "pt-12":
//         style.paddingTop = "3rem";
//         break;

//       case "pt-14":
//         style.paddingTop = "3.5rem";
//         break;

//       case "pt-16":
//         style.paddingTop = "4rem";
//         break;

//       case "pt-20":
//         style.paddingTop = "5rem";
//         break;

//       case "pt-24":
//         style.paddingTop = "6rem";
//         break;

//       case "pt-28":
//         style.paddingTop = "7rem";
//         break;

//       case "pt-32":
//         style.paddingTop = "8rem";
//         break;

//       case "pt-36":
//         style.paddingTop = "9rem";
//         break;

//       case "pt-40":
//         style.paddingTop = "10rem";
//         break;

//       case "pt-44":
//         style.paddingTop = "11rem";
//         break;

//       case "pt-48":
//         style.paddingTop = "12rem";
//         break;

//       case "pt-52":
//         style.paddingTop = "13rem";
//         break;

//       case "pt-56":
//         style.paddingTop = "14rem";
//         break;

//       case "pt-60":
//         style.paddingTop = "15rem";
//         break;

//       case "pt-64":
//         style.paddingTop = "16rem";
//         break;

//       case "pt-72":
//         style.paddingTop = "18rem";
//         break;

//       case "pt-80":
//         style.paddingTop = "20rem";
//         break;

//       case "pt-96":
//         style.paddingTop = "24rem";
//         break;

//       // =====================================================
//       // PADDING RIGHT
//       // =====================================================

//       case "pr-0":
//         style.paddingRight = "0";
//         break;

//       case "pr-px":
//         style.paddingRight = "1px";
//         break;

//       case "pr-0.5":
//         style.paddingRight = "0.125rem";
//         break;

//       case "pr-1":
//         style.paddingRight = "0.25rem";
//         break;

//       case "pr-1.5":
//         style.paddingRight = "0.375rem";
//         break;

//       case "pr-2":
//         style.paddingRight = "0.5rem";
//         break;

//       case "pr-2.5":
//         style.paddingRight = "0.625rem";
//         break;

//       case "pr-3":
//         style.paddingRight = "0.75rem";
//         break;

//       case "pr-3.5":
//         style.paddingRight = "0.875rem";
//         break;

//       case "pr-4":
//         style.paddingRight = "1rem";
//         break;

//       case "pr-5":
//         style.paddingRight = "1.25rem";
//         break;

//       case "pr-6":
//         style.paddingRight = "1.5rem";
//         break;

//       case "pr-7":
//         style.paddingRight = "1.75rem";
//         break;

//       case "pr-8":
//         style.paddingRight = "2rem";
//         break;

//       case "pr-9":
//         style.paddingRight = "2.25rem";
//         break;

//       case "pr-10":
//         style.paddingRight = "2.5rem";
//         break;

//       case "pr-11":
//         style.paddingRight = "2.75rem";
//         break;

//       case "pr-12":
//         style.paddingRight = "3rem";
//         break;

//       case "pr-14":
//         style.paddingRight = "3.5rem";
//         break;

//       case "pr-16":
//         style.paddingRight = "4rem";
//         break;

//       case "pr-20":
//         style.paddingRight = "5rem";
//         break;

//       case "pr-24":
//         style.paddingRight = "6rem";
//         break;

//       case "pr-28":
//         style.paddingRight = "7rem";
//         break;

//       case "pr-32":
//         style.paddingRight = "8rem";
//         break;

//       case "pr-36":
//         style.paddingRight = "9rem";
//         break;

//       case "pr-40":
//         style.paddingRight = "10rem";
//         break;

//       case "pr-44":
//         style.paddingRight = "11rem";
//         break;

//       case "pr-48":
//         style.paddingRight = "12rem";
//         break;

//       case "pr-52":
//         style.paddingRight = "13rem";
//         break;

//       case "pr-56":
//         style.paddingRight = "14rem";
//         break;

//       case "pr-60":
//         style.paddingRight = "15rem";
//         break;

//       case "pr-64":
//         style.paddingRight = "16rem";
//         break;

//       case "pr-72":
//         style.paddingRight = "18rem";
//         break;

//       case "pr-80":
//         style.paddingRight = "20rem";
//         break;

//       case "pr-96":
//         style.paddingRight = "24rem";
//         break;

//       // =====================================================
//       // PADDING BOTTOM
//       // =====================================================

//       case "pb-0":
//         style.paddingBottom = "0";
//         break;

//       case "pb-px":
//         style.paddingBottom = "1px";
//         break;

//       case "pb-0.5":
//         style.paddingBottom = "0.125rem";
//         break;

//       case "pb-1":
//         style.paddingBottom = "0.25rem";
//         break;

//       case "pb-1.5":
//         style.paddingBottom = "0.375rem";
//         break;

//       case "pb-2":
//         style.paddingBottom = "0.5rem";
//         break;

//       case "pb-2.5":
//         style.paddingBottom = "0.625rem";
//         break;

//       case "pb-3":
//         style.paddingBottom = "0.75rem";
//         break;

//       case "pb-3.5":
//         style.paddingBottom = "0.875rem";
//         break;

//       case "pb-4":
//         style.paddingBottom = "1rem";
//         break;

//       case "pb-5":
//         style.paddingBottom = "1.25rem";
//         break;

//       case "pb-6":
//         style.paddingBottom = "1.5rem";
//         break;

//       case "pb-7":
//         style.paddingBottom = "1.75rem";
//         break;

//       case "pb-8":
//         style.paddingBottom = "2rem";
//         break;

//       case "pb-9":
//         style.paddingBottom = "2.25rem";
//         break;

//       case "pb-10":
//         style.paddingBottom = "2.5rem";
//         break;

//       case "pb-11":
//         style.paddingBottom = "2.75rem";
//         break;

//       case "pb-12":
//         style.paddingBottom = "3rem";
//         break;

//       case "pb-14":
//         style.paddingBottom = "3.5rem";
//         break;

//       case "pb-16":
//         style.paddingBottom = "4rem";
//         break;

//       case "pb-20":
//         style.paddingBottom = "5rem";
//         break;

//       case "pb-24":
//         style.paddingBottom = "6rem";
//         break;

//       case "pb-28":
//         style.paddingBottom = "7rem";
//         break;

//       case "pb-32":
//         style.paddingBottom = "8rem";
//         break;

//       case "pb-36":
//         style.paddingBottom = "9rem";
//         break;

//       case "pb-40":
//         style.paddingBottom = "10rem";
//         break;

//       case "pb-44":
//         style.paddingBottom = "11rem";
//         break;

//       case "pb-48":
//         style.paddingBottom = "12rem";
//         break;

//       case "pb-52":
//         style.paddingBottom = "13rem";
//         break;

//       case "pb-56":
//         style.paddingBottom = "14rem";
//         break;

//       case "pb-60":
//         style.paddingBottom = "15rem";
//         break;

//       case "pb-64":
//         style.paddingBottom = "16rem";
//         break;

//       case "pb-72":
//         style.paddingBottom = "18rem";
//         break;

//       case "pb-80":
//         style.paddingBottom = "20rem";
//         break;

//       case "pb-96":
//         style.paddingBottom = "24rem";
//         break;

//       // =====================================================
//       // PADDING LEFT
//       // =====================================================

//       case "pl-0":
//         style.paddingLeft = "0";
//         break;

//       case "pl-px":
//         style.paddingLeft = "1px";
//         break;

//       case "pl-0.5":
//         style.paddingLeft = "0.125rem";
//         break;

//       case "pl-1":
//         style.paddingLeft = "0.25rem";
//         break;

//       case "pl-1.5":
//         style.paddingLeft = "0.375rem";
//         break;

//       case "pl-2":
//         style.paddingLeft = "0.5rem";
//         break;

//       case "pl-2.5":
//         style.paddingLeft = "0.625rem";
//         break;

//       case "pl-3":
//         style.paddingLeft = "0.75rem";
//         break;

//       case "pl-3.5":
//         style.paddingLeft = "0.875rem";
//         break;

//       case "pl-4":
//         style.paddingLeft = "1rem";
//         break;

//       case "pl-5":
//         style.paddingLeft = "1.25rem";
//         break;

//       case "pl-6":
//         style.paddingLeft = "1.5rem";
//         break;

//       case "pl-7":
//         style.paddingLeft = "1.75rem";
//         break;

//       case "pl-8":
//         style.paddingLeft = "2rem";
//         break;

//       case "pl-9":
//         style.paddingLeft = "2.25rem";
//         break;

//       case "pl-10":
//         style.paddingLeft = "2.5rem";
//         break;

//       case "pl-11":
//         style.paddingLeft = "2.75rem";
//         break;

//       case "pl-12":
//         style.paddingLeft = "3rem";
//         break;

//       case "pl-14":
//         style.paddingLeft = "3.5rem";
//         break;

//       case "pl-16":
//         style.paddingLeft = "4rem";
//         break;

//       case "pl-20":
//         style.paddingLeft = "5rem";
//         break;

//       case "pl-24":
//         style.paddingLeft = "6rem";
//         break;

//       case "pl-28":
//         style.paddingLeft = "7rem";
//         break;

//       case "pl-32":
//         style.paddingLeft = "8rem";
//         break;

//       case "pl-36":
//         style.paddingLeft = "9rem";
//         break;

//       case "pl-40":
//         style.paddingLeft = "10rem";
//         break;

//       case "pl-44":
//         style.paddingLeft = "11rem";
//         break;

//       case "pl-48":
//         style.paddingLeft = "12rem";
//         break;

//       case "pl-52":
//         style.paddingLeft = "13rem";
//         break;

//       case "pl-56":
//         style.paddingLeft = "14rem";
//         break;

//       case "pl-60":
//         style.paddingLeft = "15rem";
//         break;

//       case "pl-64":
//         style.paddingLeft = "16rem";
//         break;

//       case "pl-72":
//         style.paddingLeft = "18rem";
//         break;

//       case "pl-80":
//         style.paddingLeft = "20rem";
//         break;

//       case "pl-96":
//         style.paddingLeft = "24rem";
//         break;

//       // Grid template columns
//       case "grid-cols-none":
//         style.gridTemplateColumns = "none";
//         break;

//       case "grid-cols-1":
//         style.gridTemplateColumns = "repeat(1, minmax(0, 1fr))";
//         break;

//       case "grid-cols-2":
//         style.gridTemplateColumns = "repeat(2, minmax(0, 1fr))";
//         break;

//       case "grid-cols-3":
//         style.gridTemplateColumns = "repeat(3, minmax(0, 1fr))";
//         break;

//       case "grid-cols-4":
//         style.gridTemplateColumns = "repeat(4, minmax(0, 1fr))";
//         break;

//       case "grid-cols-5":
//         style.gridTemplateColumns = "repeat(5, minmax(0, 1fr))";
//         break;

//       case "grid-cols-6":
//         style.gridTemplateColumns = "repeat(6, minmax(0, 1fr))";
//         break;

//       case "grid-cols-7":
//         style.gridTemplateColumns = "repeat(7, minmax(0, 1fr))";
//         break;

//       case "grid-cols-8":
//         style.gridTemplateColumns = "repeat(8, minmax(0, 1fr))";
//         break;

//       case "grid-cols-9":
//         style.gridTemplateColumns = "repeat(9, minmax(0, 1fr))";
//         break;

//       case "grid-cols-10":
//         style.gridTemplateColumns = "repeat(10, minmax(0, 1fr))";
//         break;

//       case "grid-cols-11":
//         style.gridTemplateColumns = "repeat(11, minmax(0, 1fr))";
//         break;

//       case "grid-cols-12":
//         style.gridTemplateColumns = "repeat(12, minmax(0, 1fr))";
//         break;

//       // Grid template rows
//       case "grid-rows-none":
//         style.gridTemplateRows = "none";
//         break;

//       case "grid-rows-1":
//         style.gridTemplateRows = "repeat(1, minmax(0, 1fr))";
//         break;

//       case "grid-rows-2":
//         style.gridTemplateRows = "repeat(2, minmax(0, 1fr))";
//         break;

//       case "grid-rows-3":
//         style.gridTemplateRows = "repeat(3, minmax(0, 1fr))";
//         break;

//       case "grid-rows-4":
//         style.gridTemplateRows = "repeat(4, minmax(0, 1fr))";
//         break;

//       case "grid-rows-5":
//         style.gridTemplateRows = "repeat(5, minmax(0, 1fr))";
//         break;

//       case "grid-rows-6":
//         style.gridTemplateRows = "repeat(6, minmax(0, 1fr))";
//         break;

//       case "grid-rows-7":
//         style.gridTemplateRows = "repeat(7, minmax(0, 1fr))";
//         break;

//       case "grid-rows-8":
//         style.gridTemplateRows = "repeat(8, minmax(0, 1fr))";
//         break;

//       case "grid-rows-9":
//         style.gridTemplateRows = "repeat(9, minmax(0, 1fr))";
//         break;

//       case "grid-rows-10":
//         style.gridTemplateRows = "repeat(10, minmax(0, 1fr))";
//         break;

//       case "grid-rows-11":
//         style.gridTemplateRows = "repeat(11, minmax(0, 1fr))";
//         break;

//       case "grid-rows-12":
//         style.gridTemplateRows = "repeat(12, minmax(0, 1fr))";
//         break;

//       // Grid auto flow
//       case "grid-flow-row":
//         style.gridAutoFlow = "row";
//         break;

//       case "grid-flow-col":
//         style.gridAutoFlow = "column";
//         break;

//       case "grid-flow-dense":
//         style.gridAutoFlow = "dense";
//         break;

//       case "grid-flow-row-dense":
//         style.gridAutoFlow = "row dense";
//         break;

//       case "grid-flow-col-dense":
//         style.gridAutoFlow = "column dense";
//         break;

//       // Grid auto columns
//       case "auto-cols-auto":
//         style.gridAutoColumns = "auto";
//         break;

//       case "auto-cols-min":
//         style.gridAutoColumns = "min-content";
//         break;

//       case "auto-cols-max":
//         style.gridAutoColumns = "max-content";
//         break;

//       case "auto-cols-fr":
//         style.gridAutoColumns = "minmax(0, 1fr)";
//         break;

//       // Grid auto rows
//       case "auto-rows-auto":
//         style.gridAutoRows = "auto";
//         break;

//       case "auto-rows-min":
//         style.gridAutoRows = "min-content";
//         break;

//       case "auto-rows-max":
//         style.gridAutoRows = "max-content";
//         break;

//       case "auto-rows-fr":
//         style.gridAutoRows = "minmax(0, 1fr)";
//         break;

//       // Grid column span
//       case "col-auto":
//         style.gridColumn = "auto";
//         break;

//       case "col-span-1":
//         style.gridColumn = "span 1 / span 1";
//         break;

//       case "col-span-2":
//         style.gridColumn = "span 2 / span 2";
//         break;

//       case "col-span-3":
//         style.gridColumn = "span 3 / span 3";
//         break;

//       case "col-span-4":
//         style.gridColumn = "span 4 / span 4";
//         break;

//       case "col-span-5":
//         style.gridColumn = "span 5 / span 5";
//         break;

//       case "col-span-6":
//         style.gridColumn = "span 6 / span 6";
//         break;

//       case "col-span-7":
//         style.gridColumn = "span 7 / span 7";
//         break;

//       case "col-span-8":
//         style.gridColumn = "span 8 / span 8";
//         break;

//       case "col-span-9":
//         style.gridColumn = "span 9 / span 9";
//         break;

//       case "col-span-10":
//         style.gridColumn = "span 10 / span 10";
//         break;

//       case "col-span-11":
//         style.gridColumn = "span 11 / span 11";
//         break;

//       case "col-span-12":
//         style.gridColumn = "span 12 / span 12";
//         break;

//       case "col-span-full":
//         style.gridColumn = "1 / -1";
//         break;

//       // Grid column start
//       case "col-start-auto":
//         style.gridColumnStart = "auto";
//         break;

//       case "col-start-1":
//         style.gridColumnStart = 1;
//         break;

//       case "col-start-2":
//         style.gridColumnStart = 2;
//         break;

//       case "col-start-3":
//         style.gridColumnStart = 3;
//         break;

//       case "col-start-4":
//         style.gridColumnStart = 4;
//         break;

//       case "col-start-5":
//         style.gridColumnStart = 5;
//         break;

//       case "col-start-6":
//         style.gridColumnStart = 6;
//         break;

//       case "col-start-7":
//         style.gridColumnStart = 7;
//         break;

//       case "col-start-8":
//         style.gridColumnStart = 8;
//         break;

//       case "col-start-9":
//         style.gridColumnStart = 9;
//         break;

//       case "col-start-10":
//         style.gridColumnStart = 10;
//         break;

//       case "col-start-11":
//         style.gridColumnStart = 11;
//         break;

//       case "col-start-12":
//         style.gridColumnStart = 12;
//         break;

//       case "col-start-13":
//         style.gridColumnStart = 13;
//         break;

//       // Grid column end
//       case "col-end-auto":
//         style.gridColumnEnd = "auto";
//         break;

//       case "col-end-1":
//         style.gridColumnEnd = 1;
//         break;

//       case "col-end-2":
//         style.gridColumnEnd = 2;
//         break;

//       case "col-end-3":
//         style.gridColumnEnd = 3;
//         break;

//       case "col-end-4":
//         style.gridColumnEnd = 4;
//         break;

//       case "col-end-5":
//         style.gridColumnEnd = 5;
//         break;

//       case "col-end-6":
//         style.gridColumnEnd = 6;
//         break;

//       case "col-end-7":
//         style.gridColumnEnd = 7;
//         break;

//       case "col-end-8":
//         style.gridColumnEnd = 8;
//         break;

//       case "col-end-9":
//         style.gridColumnEnd = 9;
//         break;

//       case "col-end-10":
//         style.gridColumnEnd = 10;
//         break;

//       case "col-end-11":
//         style.gridColumnEnd = 11;
//         break;

//       case "col-end-12":
//         style.gridColumnEnd = 12;
//         break;

//       case "col-end-13":
//         style.gridColumnEnd = 13;
//         break;

//       // Grid row span
//       case "row-auto":
//         style.gridRow = "auto";
//         break;

//       case "row-span-1":
//         style.gridRow = "span 1 / span 1";
//         break;

//       case "row-span-2":
//         style.gridRow = "span 2 / span 2";
//         break;

//       case "row-span-3":
//         style.gridRow = "span 3 / span 3";
//         break;

//       case "row-span-4":
//         style.gridRow = "span 4 / span 4";
//         break;

//       case "row-span-5":
//         style.gridRow = "span 5 / span 5";
//         break;

//       case "row-span-6":
//         style.gridRow = "span 6 / span 6";
//         break;

//       case "row-span-7":
//         style.gridRow = "span 7 / span 7";
//         break;

//       case "row-span-8":
//         style.gridRow = "span 8 / span 8";
//         break;

//       case "row-span-9":
//         style.gridRow = "span 9 / span 9";
//         break;

//       case "row-span-10":
//         style.gridRow = "span 10 / span 10";
//         break;

//       case "row-span-11":
//         style.gridRow = "span 11 / span 11";
//         break;

//       case "row-span-12":
//         style.gridRow = "span 12 / span 12";
//         break;

//       case "row-span-full":
//         style.gridRow = "1 / -1";
//         break;

//       // Grid row start
//       case "row-start-auto":
//         style.gridRowStart = "auto";
//         break;

//       case "row-start-1":
//         style.gridRowStart = 1;
//         break;

//       case "row-start-2":
//         style.gridRowStart = 2;
//         break;

//       case "row-start-3":
//         style.gridRowStart = 3;
//         break;

//       case "row-start-4":
//         style.gridRowStart = 4;
//         break;

//       case "row-start-5":
//         style.gridRowStart = 5;
//         break;

//       case "row-start-6":
//         style.gridRowStart = 6;
//         break;

//       case "row-start-7":
//         style.gridRowStart = 7;
//         break;

//       case "row-start-8":
//         style.gridRowStart = 8;
//         break;

//       case "row-start-9":
//         style.gridRowStart = 9;
//         break;

//       case "row-start-10":
//         style.gridRowStart = 10;
//         break;

//       case "row-start-11":
//         style.gridRowStart = 11;
//         break;

//       case "row-start-12":
//         style.gridRowStart = 12;
//         break;

//       case "row-start-13":
//         style.gridRowStart = 13;
//         break;

//       // Grid row end
//       case "row-end-auto":
//         style.gridRowEnd = "auto";
//         break;

//       case "row-end-1":
//         style.gridRowEnd = 1;
//         break;

//       case "row-end-2":
//         style.gridRowEnd = 2;
//         break;

//       case "row-end-3":
//         style.gridRowEnd = 3;
//         break;

//       case "row-end-4":
//         style.gridRowEnd = 4;
//         break;

//       case "row-end-5":
//         style.gridRowEnd = 5;
//         break;

//       case "row-end-6":
//         style.gridRowEnd = 6;
//         break;

//       case "row-end-7":
//         style.gridRowEnd = 7;
//         break;

//       case "row-end-8":
//         style.gridRowEnd = 8;
//         break;

//       case "row-end-9":
//         style.gridRowEnd = 9;
//         break;

//       case "row-end-10":
//         style.gridRowEnd = 10;
//         break;

//       case "row-end-11":
//         style.gridRowEnd = 11;
//         break;

//       case "row-end-12":
//         style.gridRowEnd = 12;
//         break;

//       case "row-end-13":
//         style.gridRowEnd = 13;
//         break;

//       // =====================================================
//       // PADDING
//       // =====================================================

//       case "p-0":
//         style.padding = "0";
//         break;

//       case "p-px":
//         style.padding = "1px";
//         break;

//       case "p-0.5":
//         style.padding = "0.125rem";
//         break;

//       case "p-1":
//         style.padding = "0.25rem";
//         break;

//       case "p-1.5":
//         style.padding = "0.375rem";
//         break;

//       case "p-2":
//         style.padding = "0.5rem";
//         break;

//       case "p-2.5":
//         style.padding = "0.625rem";
//         break;

//       case "p-3":
//         style.padding = "0.75rem";
//         break;

//       case "p-3.5":
//         style.padding = "0.875rem";
//         break;

//       case "p-4":
//         style.padding = "1rem";
//         break;

//       case "p-5":
//         style.padding = "1.25rem";
//         break;

//       case "p-6":
//         style.padding = "1.5rem";
//         break;

//       case "p-7":
//         style.padding = "1.75rem";
//         break;

//       case "p-8":
//         style.padding = "2rem";
//         break;

//       case "p-9":
//         style.padding = "2.25rem";
//         break;

//       case "p-10":
//         style.padding = "2.5rem";
//         break;

//       case "p-11":
//         style.padding = "2.75rem";
//         break;

//       case "p-12":
//         style.padding = "3rem";
//         break;

//       case "p-14":
//         style.padding = "3.5rem";
//         break;

//       case "p-16":
//         style.padding = "4rem";
//         break;

//       case "p-20":
//         style.padding = "5rem";
//         break;

//       case "p-24":
//         style.padding = "6rem";
//         break;

//       case "p-28":
//         style.padding = "7rem";
//         break;

//       case "p-32":
//         style.padding = "8rem";
//         break;

//       case "p-36":
//         style.padding = "9rem";
//         break;

//       case "p-40":
//         style.padding = "10rem";
//         break;

//       case "p-44":
//         style.padding = "11rem";
//         break;

//       case "p-48":
//         style.padding = "12rem";
//         break;

//       case "p-52":
//         style.padding = "13rem";
//         break;

//       case "p-56":
//         style.padding = "14rem";
//         break;

//       case "p-60":
//         style.padding = "15rem";
//         break;

//       case "p-64":
//         style.padding = "16rem";
//         break;

//       case "p-72":
//         style.padding = "18rem";
//         break;

//       case "p-80":
//         style.padding = "20rem";
//         break;

//       case "p-96":
//         style.padding = "24rem";
//         break;

//       // =====================================================
//       // PADDING X
//       // =====================================================

//       case "px-0":
//         style.paddingLeft = "0";
//         style.paddingRight = "0";
//         break;

//       case "px-px":
//         style.paddingLeft = "1px";
//         style.paddingRight = "1px";
//         break;

//       case "px-0.5":
//         style.paddingLeft = "0.125rem";
//         style.paddingRight = "0.125rem";
//         break;

//       case "px-1":
//         style.paddingLeft = "0.25rem";
//         style.paddingRight = "0.25rem";
//         break;

//       case "px-1.5":
//         style.paddingLeft = "0.375rem";
//         style.paddingRight = "0.375rem";
//         break;

//       case "px-2":
//         style.paddingLeft = "0.5rem";
//         style.paddingRight = "0.5rem";
//         break;

//       case "px-2.5":
//         style.paddingLeft = "0.625rem";
//         style.paddingRight = "0.625rem";
//         break;

//       case "px-3":
//         style.paddingLeft = "0.75rem";
//         style.paddingRight = "0.75rem";
//         break;

//       case "px-3.5":
//         style.paddingLeft = "0.875rem";
//         style.paddingRight = "0.875rem";
//         break;

//       case "px-4":
//         style.paddingLeft = "1rem";
//         style.paddingRight = "1rem";
//         break;

//       case "px-5":
//         style.paddingLeft = "1.25rem";
//         style.paddingRight = "1.25rem";
//         break;

//       case "px-6":
//         style.paddingLeft = "1.5rem";
//         style.paddingRight = "1.5rem";
//         break;

//       case "px-7":
//         style.paddingLeft = "1.75rem";
//         style.paddingRight = "1.75rem";
//         break;

//       case "px-8":
//         style.paddingLeft = "2rem";
//         style.paddingRight = "2rem";
//         break;

//       case "px-9":
//         style.paddingLeft = "2.25rem";
//         style.paddingRight = "2.25rem";
//         break;

//       case "px-10":
//         style.paddingLeft = "2.5rem";
//         style.paddingRight = "2.5rem";
//         break;

//       case "px-11":
//         style.paddingLeft = "2.75rem";
//         style.paddingRight = "2.75rem";
//         break;

//       case "px-12":
//         style.paddingLeft = "3rem";
//         style.paddingRight = "3rem";
//         break;

//       case "px-14":
//         style.paddingLeft = "3.5rem";
//         style.paddingRight = "3.5rem";
//         break;

//       case "px-16":
//         style.paddingLeft = "4rem";
//         style.paddingRight = "4rem";
//         break;

//       case "px-20":
//         style.paddingLeft = "5rem";
//         style.paddingRight = "5rem";
//         break;

//       case "px-24":
//         style.paddingLeft = "6rem";
//         style.paddingRight = "6rem";
//         break;

//       case "px-28":
//         style.paddingLeft = "7rem";
//         style.paddingRight = "7rem";
//         break;

//       case "px-32":
//         style.paddingLeft = "8rem";
//         style.paddingRight = "8rem";
//         break;

//       case "px-36":
//         style.paddingLeft = "9rem";
//         style.paddingRight = "9rem";
//         break;

//       case "px-40":
//         style.paddingLeft = "10rem";
//         style.paddingRight = "10rem";
//         break;

//       case "px-44":
//         style.paddingLeft = "11rem";
//         style.paddingRight = "11rem";
//         break;

//       case "px-48":
//         style.paddingLeft = "12rem";
//         style.paddingRight = "12rem";
//         break;

//       case "px-52":
//         style.paddingLeft = "13rem";
//         style.paddingRight = "13rem";
//         break;

//       case "px-56":
//         style.paddingLeft = "14rem";
//         style.paddingRight = "14rem";
//         break;

//       case "px-60":
//         style.paddingLeft = "15rem";
//         style.paddingRight = "15rem";
//         break;

//       case "px-64":
//         style.paddingLeft = "16rem";
//         style.paddingRight = "16rem";
//         break;

//       case "px-72":
//         style.paddingLeft = "18rem";
//         style.paddingRight = "18rem";
//         break;

//       case "px-80":
//         style.paddingLeft = "20rem";
//         style.paddingRight = "20rem";
//         break;

//       case "px-96":
//         style.paddingLeft = "24rem";
//         style.paddingRight = "24rem";
//         break;

//       // =====================================================
//       // PADDING Y
//       // =====================================================

//       case "py-0":
//         style.paddingTop = "0";
//         style.paddingBottom = "0";
//         break;

//       case "py-px":
//         style.paddingTop = "1px";
//         style.paddingBottom = "1px";
//         break;

//       case "py-0.5":
//         style.paddingTop = "0.125rem";
//         style.paddingBottom = "0.125rem";
//         break;

//       case "py-1":
//         style.paddingTop = "0.25rem";
//         style.paddingBottom = "0.25rem";
//         break;

//       case "py-1.5":
//         style.paddingTop = "0.375rem";
//         style.paddingBottom = "0.375rem";
//         break;

//       case "py-2":
//         style.paddingTop = "0.5rem";
//         style.paddingBottom = "0.5rem";
//         break;

//       case "py-2.5":
//         style.paddingTop = "0.625rem";
//         style.paddingBottom = "0.625rem";
//         break;

//       case "py-3":
//         style.paddingTop = "0.75rem";
//         style.paddingBottom = "0.75rem";
//         break;

//       case "py-3.5":
//         style.paddingTop = "0.875rem";
//         style.paddingBottom = "0.875rem";
//         break;

//       case "py-4":
//         style.paddingTop = "1rem";
//         style.paddingBottom = "1rem";
//         break;

//       case "py-5":
//         style.paddingTop = "1.25rem";
//         style.paddingBottom = "1.25rem";
//         break;

//       case "py-6":
//         style.paddingTop = "1.5rem";
//         style.paddingBottom = "1.5rem";
//         break;

//       case "py-7":
//         style.paddingTop = "1.75rem";
//         style.paddingBottom = "1.75rem";
//         break;

//       case "py-8":
//         style.paddingTop = "2rem";
//         style.paddingBottom = "2rem";
//         break;

//       case "py-9":
//         style.paddingTop = "2.25rem";
//         style.paddingBottom = "2.25rem";
//         break;

//       case "py-10":
//         style.paddingTop = "2.5rem";
//         style.paddingBottom = "2.5rem";
//         break;

//       case "py-11":
//         style.paddingTop = "2.75rem";
//         style.paddingBottom = "2.75rem";
//         break;

//       case "py-12":
//         style.paddingTop = "3rem";
//         style.paddingBottom = "3rem";
//         break;

//       case "py-14":
//         style.paddingTop = "3.5rem";
//         style.paddingBottom = "3.5rem";
//         break;

//       case "py-16":
//         style.paddingTop = "4rem";
//         style.paddingBottom = "4rem";
//         break;

//       case "py-20":
//         style.paddingTop = "5rem";
//         style.paddingBottom = "5rem";
//         break;

//       case "py-24":
//         style.paddingTop = "6rem";
//         style.paddingBottom = "6rem";
//         break;

//       case "py-28":
//         style.paddingTop = "7rem";
//         style.paddingBottom = "7rem";
//         break;

//       case "py-32":
//         style.paddingTop = "8rem";
//         style.paddingBottom = "8rem";
//         break;

//       case "py-36":
//         style.paddingTop = "9rem";
//         style.paddingBottom = "9rem";
//         break;

//       case "py-40":
//         style.paddingTop = "10rem";
//         style.paddingBottom = "10rem";
//         break;

//       case "py-44":
//         style.paddingTop = "11rem";
//         style.paddingBottom = "11rem";
//         break;

//       case "py-48":
//         style.paddingTop = "12rem";
//         style.paddingBottom = "12rem";
//         break;

//       case "py-52":
//         style.paddingTop = "13rem";
//         style.paddingBottom = "13rem";
//         break;

//       case "py-56":
//         style.paddingTop = "14rem";
//         style.paddingBottom = "14rem";
//         break;

//       case "py-60":
//         style.paddingTop = "15rem";
//         style.paddingBottom = "15rem";
//         break;

//       case "py-64":
//         style.paddingTop = "16rem";
//         style.paddingBottom = "16rem";
//         break;

//       case "py-72":
//         style.paddingTop = "18rem";
//         style.paddingBottom = "18rem";
//         break;

//       case "py-80":
//         style.paddingTop = "20rem";
//         style.paddingBottom = "20rem";
//         break;

//       case "py-96":
//         style.paddingTop = "24rem";
//         style.paddingBottom = "24rem";
//         break;

//       // =====================================================
//       // PADDING TOP
//       // =====================================================

//       case "pt-0":
//         style.paddingTop = "0";
//         break;

//       case "pt-px":
//         style.paddingTop = "1px";
//         break;

//       case "pt-0.5":
//         style.paddingTop = "0.125rem";
//         break;

//       case "pt-1":
//         style.paddingTop = "0.25rem";
//         break;

//       case "pt-1.5":
//         style.paddingTop = "0.375rem";
//         break;

//       case "pt-2":
//         style.paddingTop = "0.5rem";
//         break;

//       case "pt-2.5":
//         style.paddingTop = "0.625rem";
//         break;

//       case "pt-3":
//         style.paddingTop = "0.75rem";
//         break;

//       case "pt-3.5":
//         style.paddingTop = "0.875rem";
//         break;

//       case "pt-4":
//         style.paddingTop = "1rem";
//         break;

//       case "pt-5":
//         style.paddingTop = "1.25rem";
//         break;

//       case "pt-6":
//         style.paddingTop = "1.5rem";
//         break;

//       case "pt-7":
//         style.paddingTop = "1.75rem";
//         break;

//       case "pt-8":
//         style.paddingTop = "2rem";
//         break;

//       case "pt-9":
//         style.paddingTop = "2.25rem";
//         break;

//       case "pt-10":
//         style.paddingTop = "2.5rem";
//         break;

//       case "pt-11":
//         style.paddingTop = "2.75rem";
//         break;

//       case "pt-12":
//         style.paddingTop = "3rem";
//         break;

//       case "pt-14":
//         style.paddingTop = "3.5rem";
//         break;

//       case "pt-16":
//         style.paddingTop = "4rem";
//         break;

//       case "pt-20":
//         style.paddingTop = "5rem";
//         break;

//       case "pt-24":
//         style.paddingTop = "6rem";
//         break;

//       case "pt-28":
//         style.paddingTop = "7rem";
//         break;

//       case "pt-32":
//         style.paddingTop = "8rem";
//         break;

//       case "pt-36":
//         style.paddingTop = "9rem";
//         break;

//       case "pt-40":
//         style.paddingTop = "10rem";
//         break;

//       case "pt-44":
//         style.paddingTop = "11rem";
//         break;

//       case "pt-48":
//         style.paddingTop = "12rem";
//         break;

//       case "pt-52":
//         style.paddingTop = "13rem";
//         break;

//       case "pt-56":
//         style.paddingTop = "14rem";
//         break;

//       case "pt-60":
//         style.paddingTop = "15rem";
//         break;

//       case "pt-64":
//         style.paddingTop = "16rem";
//         break;

//       case "pt-72":
//         style.paddingTop = "18rem";
//         break;

//       case "pt-80":
//         style.paddingTop = "20rem";
//         break;

//       case "pt-96":
//         style.paddingTop = "24rem";
//         break;

//       // =====================================================
//       // PADDING RIGHT
//       // =====================================================

//       case "pr-0":
//         style.paddingRight = "0";
//         break;

//       case "pr-px":
//         style.paddingRight = "1px";
//         break;

//       case "pr-0.5":
//         style.paddingRight = "0.125rem";
//         break;

//       case "pr-1":
//         style.paddingRight = "0.25rem";
//         break;

//       case "pr-1.5":
//         style.paddingRight = "0.375rem";
//         break;

//       case "pr-2":
//         style.paddingRight = "0.5rem";
//         break;

//       case "pr-2.5":
//         style.paddingRight = "0.625rem";
//         break;

//       case "pr-3":
//         style.paddingRight = "0.75rem";
//         break;

//       case "pr-3.5":
//         style.paddingRight = "0.875rem";
//         break;

//       case "pr-4":
//         style.paddingRight = "1rem";
//         break;

//       case "pr-5":
//         style.paddingRight = "1.25rem";
//         break;

//       case "pr-6":
//         style.paddingRight = "1.5rem";
//         break;

//       case "pr-7":
//         style.paddingRight = "1.75rem";
//         break;

//       case "pr-8":
//         style.paddingRight = "2rem";
//         break;

//       case "pr-9":
//         style.paddingRight = "2.25rem";
//         break;

//       case "pr-10":
//         style.paddingRight = "2.5rem";
//         break;

//       case "pr-11":
//         style.paddingRight = "2.75rem";
//         break;

//       case "pr-12":
//         style.paddingRight = "3rem";
//         break;

//       case "pr-14":
//         style.paddingRight = "3.5rem";
//         break;

//       case "pr-16":
//         style.paddingRight = "4rem";
//         break;

//       case "pr-20":
//         style.paddingRight = "5rem";
//         break;

//       case "pr-24":
//         style.paddingRight = "6rem";
//         break;

//       case "pr-28":
//         style.paddingRight = "7rem";
//         break;

//       case "pr-32":
//         style.paddingRight = "8rem";
//         break;

//       case "pr-36":
//         style.paddingRight = "9rem";
//         break;

//       case "pr-40":
//         style.paddingRight = "10rem";
//         break;

//       case "pr-44":
//         style.paddingRight = "11rem";
//         break;

//       case "pr-48":
//         style.paddingRight = "12rem";
//         break;

//       case "pr-52":
//         style.paddingRight = "13rem";
//         break;

//       case "pr-56":
//         style.paddingRight = "14rem";
//         break;

//       case "pr-60":
//         style.paddingRight = "15rem";
//         break;

//       case "pr-64":
//         style.paddingRight = "16rem";
//         break;

//       case "pr-72":
//         style.paddingRight = "18rem";
//         break;

//       case "pr-80":
//         style.paddingRight = "20rem";
//         break;

//       case "pr-96":
//         style.paddingRight = "24rem";
//         break;

//       // =====================================================
//       // PADDING BOTTOM
//       // =====================================================

//       case "pb-0":
//         style.paddingBottom = "0";
//         break;

//       case "pb-px":
//         style.paddingBottom = "1px";
//         break;

//       case "pb-0.5":
//         style.paddingBottom = "0.125rem";
//         break;

//       case "pb-1":
//         style.paddingBottom = "0.25rem";
//         break;

//       case "pb-1.5":
//         style.paddingBottom = "0.375rem";
//         break;

//       case "pb-2":
//         style.paddingBottom = "0.5rem";
//         break;

//       case "pb-2.5":
//         style.paddingBottom = "0.625rem";
//         break;

//       case "pb-3":
//         style.paddingBottom = "0.75rem";
//         break;

//       case "pb-3.5":
//         style.paddingBottom = "0.875rem";
//         break;

//       case "pb-4":
//         style.paddingBottom = "1rem";
//         break;

//       case "pb-5":
//         style.paddingBottom = "1.25rem";
//         break;

//       case "pb-6":
//         style.paddingBottom = "1.5rem";
//         break;

//       case "pb-7":
//         style.paddingBottom = "1.75rem";
//         break;

//       case "pb-8":
//         style.paddingBottom = "2rem";
//         break;

//       case "pb-9":
//         style.paddingBottom = "2.25rem";
//         break;

//       case "pb-10":
//         style.paddingBottom = "2.5rem";
//         break;

//       case "pb-11":
//         style.paddingBottom = "2.75rem";
//         break;

//       case "pb-12":
//         style.paddingBottom = "3rem";
//         break;

//       case "pb-14":
//         style.paddingBottom = "3.5rem";
//         break;

//       case "pb-16":
//         style.paddingBottom = "4rem";
//         break;

//       case "pb-20":
//         style.paddingBottom = "5rem";
//         break;

//       case "pb-24":
//         style.paddingBottom = "6rem";
//         break;

//       case "pb-28":
//         style.paddingBottom = "7rem";
//         break;

//       case "pb-32":
//         style.paddingBottom = "8rem";
//         break;

//       case "pb-36":
//         style.paddingBottom = "9rem";
//         break;

//       case "pb-40":
//         style.paddingBottom = "10rem";
//         break;

//       case "pb-44":
//         style.paddingBottom = "11rem";
//         break;

//       case "pb-48":
//         style.paddingBottom = "12rem";
//         break;

//       case "pb-52":
//         style.paddingBottom = "13rem";
//         break;

//       case "pb-56":
//         style.paddingBottom = "14rem";
//         break;

//       case "pb-60":
//         style.paddingBottom = "15rem";
//         break;

//       case "pb-64":
//         style.paddingBottom = "16rem";
//         break;

//       case "pb-72":
//         style.paddingBottom = "18rem";
//         break;

//       case "pb-80":
//         style.paddingBottom = "20rem";
//         break;

//       case "pb-96":
//         style.paddingBottom = "24rem";
//         break;

//       // =====================================================
//       // PADDING LEFT
//       // =====================================================

//       case "pl-0":
//         style.paddingLeft = "0";
//         break;

//       case "pl-px":
//         style.paddingLeft = "1px";
//         break;

//       case "pl-0.5":
//         style.paddingLeft = "0.125rem";
//         break;

//       case "pl-1":
//         style.paddingLeft = "0.25rem";
//         break;

//       case "pl-1.5":
//         style.paddingLeft = "0.375rem";
//         break;

//       case "pl-2":
//         style.paddingLeft = "0.5rem";
//         break;

//       case "pl-2.5":
//         style.paddingLeft = "0.625rem";
//         break;

//       case "pl-3":
//         style.paddingLeft = "0.75rem";
//         break;

//       case "pl-3.5":
//         style.paddingLeft = "0.875rem";
//         break;

//       case "pl-4":
//         style.paddingLeft = "1rem";
//         break;

//       case "pl-5":
//         style.paddingLeft = "1.25rem";
//         break;

//       case "pl-6":
//         style.paddingLeft = "1.5rem";
//         break;

//       case "pl-7":
//         style.paddingLeft = "1.75rem";
//         break;

//       case "pl-8":
//         style.paddingLeft = "2rem";
//         break;

//       case "pl-9":
//         style.paddingLeft = "2.25rem";
//         break;

//       case "pl-10":
//         style.paddingLeft = "2.5rem";
//         break;

//       case "pl-11":
//         style.paddingLeft = "2.75rem";
//         break;

//       case "pl-12":
//         style.paddingLeft = "3rem";
//         break;

//       case "pl-14":
//         style.paddingLeft = "3.5rem";
//         break;

//       case "pl-16":
//         style.paddingLeft = "4rem";
//         break;

//       case "pl-20":
//         style.paddingLeft = "5rem";
//         break;

//       case "pl-24":
//         style.paddingLeft = "6rem";
//         break;

//       case "pl-28":
//         style.paddingLeft = "7rem";
//         break;

//       case "pl-32":
//         style.paddingLeft = "8rem";
//         break;

//       case "pl-36":
//         style.paddingLeft = "9rem";
//         break;

//       case "pl-40":
//         style.paddingLeft = "10rem";
//         break;

//       case "pl-44":
//         style.paddingLeft = "11rem";
//         break;

//       case "pl-48":
//         style.paddingLeft = "12rem";
//         break;

//       case "pl-52":
//         style.paddingLeft = "13rem";
//         break;

//       case "pl-56":
//         style.paddingLeft = "14rem";
//         break;

//       case "pl-60":
//         style.paddingLeft = "15rem";
//         break;

//       case "pl-64":
//         style.paddingLeft = "16rem";
//         break;

//       case "pl-72":
//         style.paddingLeft = "18rem";
//         break;

//       case "pl-80":
//         style.paddingLeft = "20rem";
//         break;

//       case "pl-96":
//         style.paddingLeft = "24rem";
//         break;
//       // =====================================================
//       // MARGIN
//       // =====================================================

//       case "m-0":
//         style.margin = "0";
//         break;

//       case "m-px":
//         style.margin = "1px";
//         break;

//       case "m-0.5":
//         style.margin = "0.125rem";
//         break;

//       case "m-1":
//         style.margin = "0.25rem";
//         break;

//       case "m-1.5":
//         style.margin = "0.375rem";
//         break;

//       case "m-2":
//         style.margin = "0.5rem";
//         break;

//       case "m-2.5":
//         style.margin = "0.625rem";
//         break;

//       case "m-3":
//         style.margin = "0.75rem";
//         break;

//       case "m-3.5":
//         style.margin = "0.875rem";
//         break;

//       case "m-4":
//         style.margin = "1rem";
//         break;

//       case "m-5":
//         style.margin = "1.25rem";
//         break;

//       case "m-6":
//         style.margin = "1.5rem";
//         break;

//       case "m-7":
//         style.margin = "1.75rem";
//         break;

//       case "m-8":
//         style.margin = "2rem";
//         break;

//       case "m-9":
//         style.margin = "2.25rem";
//         break;

//       case "m-10":
//         style.margin = "2.5rem";
//         break;

//       case "m-11":
//         style.margin = "2.75rem";
//         break;

//       case "m-12":
//         style.margin = "3rem";
//         break;

//       case "m-14":
//         style.margin = "3.5rem";
//         break;

//       case "m-16":
//         style.margin = "4rem";
//         break;

//       case "m-20":
//         style.margin = "5rem";
//         break;

//       case "m-24":
//         style.margin = "6rem";
//         break;

//       case "m-28":
//         style.margin = "7rem";
//         break;

//       case "m-32":
//         style.margin = "8rem";
//         break;

//       case "m-36":
//         style.margin = "9rem";
//         break;

//       case "m-40":
//         style.margin = "10rem";
//         break;

//       case "m-44":
//         style.margin = "11rem";
//         break;

//       case "m-48":
//         style.margin = "12rem";
//         break;

//       case "m-52":
//         style.margin = "13rem";
//         break;

//       case "m-56":
//         style.margin = "14rem";
//         break;

//       case "m-60":
//         style.margin = "15rem";
//         break;

//       case "m-64":
//         style.margin = "16rem";
//         break;

//       case "m-72":
//         style.margin = "18rem";
//         break;

//       case "m-80":
//         style.margin = "20rem";
//         break;

//       case "m-96":
//         style.margin = "24rem";
//         break;

//       case "m-auto":
//         style.margin = "auto";
//         break;

//       // =====================================================
//       // MARGIN X
//       // =====================================================

//       case "mx-0":
//         style.marginLeft = "0";
//         style.marginRight = "0";
//         break;

//       case "mx-px":
//         style.marginLeft = "1px";
//         style.marginRight = "1px";
//         break;

//       case "mx-0.5":
//         style.marginLeft = "0.125rem";
//         style.marginRight = "0.125rem";
//         break;

//       case "mx-1":
//         style.marginLeft = "0.25rem";
//         style.marginRight = "0.25rem";
//         break;

//       case "mx-1.5":
//         style.marginLeft = "0.375rem";
//         style.marginRight = "0.375rem";
//         break;

//       case "mx-2":
//         style.marginLeft = "0.5rem";
//         style.marginRight = "0.5rem";
//         break;

//       case "mx-2.5":
//         style.marginLeft = "0.625rem";
//         style.marginRight = "0.625rem";
//         break;

//       case "mx-3":
//         style.marginLeft = "0.75rem";
//         style.marginRight = "0.75rem";
//         break;

//       case "mx-3.5":
//         style.marginLeft = "0.875rem";
//         style.marginRight = "0.875rem";
//         break;

//       case "mx-4":
//         style.marginLeft = "1rem";
//         style.marginRight = "1rem";
//         break;

//       case "mx-5":
//         style.marginLeft = "1.25rem";
//         style.marginRight = "1.25rem";
//         break;

//       case "mx-6":
//         style.marginLeft = "1.5rem";
//         style.marginRight = "1.5rem";
//         break;

//       case "mx-7":
//         style.marginLeft = "1.75rem";
//         style.marginRight = "1.75rem";
//         break;

//       case "mx-8":
//         style.marginLeft = "2rem";
//         style.marginRight = "2rem";
//         break;

//       case "mx-9":
//         style.marginLeft = "2.25rem";
//         style.marginRight = "2.25rem";
//         break;

//       case "mx-10":
//         style.marginLeft = "2.5rem";
//         style.marginRight = "2.5rem";
//         break;

//       case "mx-11":
//         style.marginLeft = "2.75rem";
//         style.marginRight = "2.75rem";
//         break;

//       case "mx-12":
//         style.marginLeft = "3rem";
//         style.marginRight = "3rem";
//         break;

//       case "mx-14":
//         style.marginLeft = "3.5rem";
//         style.marginRight = "3.5rem";
//         break;

//       case "mx-16":
//         style.marginLeft = "4rem";
//         style.marginRight = "4rem";
//         break;

//       case "mx-20":
//         style.marginLeft = "5rem";
//         style.marginRight = "5rem";
//         break;

//       case "mx-24":
//         style.marginLeft = "6rem";
//         style.marginRight = "6rem";
//         break;

//       case "mx-28":
//         style.marginLeft = "7rem";
//         style.marginRight = "7rem";
//         break;

//       case "mx-32":
//         style.marginLeft = "8rem";
//         style.marginRight = "8rem";
//         break;

//       case "mx-36":
//         style.marginLeft = "9rem";
//         style.marginRight = "9rem";
//         break;

//       case "mx-40":
//         style.marginLeft = "10rem";
//         style.marginRight = "10rem";
//         break;

//       case "mx-44":
//         style.marginLeft = "11rem";
//         style.marginRight = "11rem";
//         break;

//       case "mx-48":
//         style.marginLeft = "12rem";
//         style.marginRight = "12rem";
//         break;

//       case "mx-52":
//         style.marginLeft = "13rem";
//         style.marginRight = "13rem";
//         break;

//       case "mx-56":
//         style.marginLeft = "14rem";
//         style.marginRight = "14rem";
//         break;

//       case "mx-60":
//         style.marginLeft = "15rem";
//         style.marginRight = "15rem";
//         break;

//       case "mx-64":
//         style.marginLeft = "16rem";
//         style.marginRight = "16rem";
//         break;

//       case "mx-72":
//         style.marginLeft = "18rem";
//         style.marginRight = "18rem";
//         break;

//       case "mx-80":
//         style.marginLeft = "20rem";
//         style.marginRight = "20rem";
//         break;

//       case "mx-96":
//         style.marginLeft = "24rem";
//         style.marginRight = "24rem";
//         break;

//       case "mx-auto":
//         style.marginLeft = "auto";
//         style.marginRight = "auto";
//         break;

//       // =====================================================
//       // MARGIN Y
//       // =====================================================

//       case "my-0":
//         style.marginTop = "0";
//         style.marginBottom = "0";
//         break;

//       case "my-px":
//         style.marginTop = "1px";
//         style.marginBottom = "1px";
//         break;

//       case "my-0.5":
//         style.marginTop = "0.125rem";
//         style.marginBottom = "0.125rem";
//         break;

//       case "my-1":
//         style.marginTop = "0.25rem";
//         style.marginBottom = "0.25rem";
//         break;

//       case "my-1.5":
//         style.marginTop = "0.375rem";
//         style.marginBottom = "0.375rem";
//         break;

//       case "my-2":
//         style.marginTop = "0.5rem";
//         style.marginBottom = "0.5rem";
//         break;

//       case "my-2.5":
//         style.marginTop = "0.625rem";
//         style.marginBottom = "0.625rem";
//         break;

//       case "my-3":
//         style.marginTop = "0.75rem";
//         style.marginBottom = "0.75rem";
//         break;

//       case "my-3.5":
//         style.marginTop = "0.875rem";
//         style.marginBottom = "0.875rem";
//         break;

//       case "my-4":
//         style.marginTop = "1rem";
//         style.marginBottom = "1rem";
//         break;

//       case "my-5":
//         style.marginTop = "1.25rem";
//         style.marginBottom = "1.25rem";
//         break;

//       case "my-6":
//         style.marginTop = "1.5rem";
//         style.marginBottom = "1.5rem";
//         break;

//       case "my-7":
//         style.marginTop = "1.75rem";
//         style.marginBottom = "1.75rem";
//         break;

//       case "my-8":
//         style.marginTop = "2rem";
//         style.marginBottom = "2rem";
//         break;

//       case "my-9":
//         style.marginTop = "2.25rem";
//         style.marginBottom = "2.25rem";
//         break;

//       case "my-10":
//         style.marginTop = "2.5rem";
//         style.marginBottom = "2.5rem";
//         break;

//       case "my-11":
//         style.marginTop = "2.75rem";
//         style.marginBottom = "2.75rem";
//         break;

//       case "my-12":
//         style.marginTop = "3rem";
//         style.marginBottom = "3rem";
//         break;

//       case "my-14":
//         style.marginTop = "3.5rem";
//         style.marginBottom = "3.5rem";
//         break;

//       case "my-16":
//         style.marginTop = "4rem";
//         style.marginBottom = "4rem";
//         break;

//       case "my-20":
//         style.marginTop = "5rem";
//         style.marginBottom = "5rem";
//         break;

//       case "my-24":
//         style.marginTop = "6rem";
//         style.marginBottom = "6rem";
//         break;

//       case "my-28":
//         style.marginTop = "7rem";
//         style.marginBottom = "7rem";
//         break;

//       case "my-32":
//         style.marginTop = "8rem";
//         style.marginBottom = "8rem";
//         break;

//       case "my-36":
//         style.marginTop = "9rem";
//         style.marginBottom = "9rem";
//         break;

//       case "my-40":
//         style.marginTop = "10rem";
//         style.marginBottom = "10rem";
//         break;

//       case "my-44":
//         style.marginTop = "11rem";
//         style.marginBottom = "11rem";
//         break;

//       case "my-48":
//         style.marginTop = "12rem";
//         style.marginBottom = "12rem";
//         break;

//       case "my-52":
//         style.marginTop = "13rem";
//         style.marginBottom = "13rem";
//         break;

//       case "my-56":
//         style.marginTop = "14rem";
//         style.marginBottom = "14rem";
//         break;

//       case "my-60":
//         style.marginTop = "15rem";
//         style.marginBottom = "15rem";
//         break;

//       case "my-64":
//         style.marginTop = "16rem";
//         style.marginBottom = "16rem";
//         break;

//       case "my-72":
//         style.marginTop = "18rem";
//         style.marginBottom = "18rem";
//         break;

//       case "my-80":
//         style.marginTop = "20rem";
//         style.marginBottom = "20rem";
//         break;

//       case "my-96":
//         style.marginTop = "24rem";
//         style.marginBottom = "24rem";
//         break;

//       case "my-auto":
//         style.marginTop = "auto";
//         style.marginBottom = "auto";
//         break;

//       // =====================================================
//       // MARGIN TOP
//       // =====================================================

//       case "mt-0":
//         style.marginTop = "0";
//         break;

//       case "mt-px":
//         style.marginTop = "1px";
//         break;

//       case "mt-0.5":
//         style.marginTop = "0.125rem";
//         break;

//       case "mt-1":
//         style.marginTop = "0.25rem";
//         break;

//       case "mt-1.5":
//         style.marginTop = "0.375rem";
//         break;

//       case "mt-2":
//         style.marginTop = "0.5rem";
//         break;

//       case "mt-2.5":
//         style.marginTop = "0.625rem";
//         break;

//       case "mt-3":
//         style.marginTop = "0.75rem";
//         break;

//       case "mt-3.5":
//         style.marginTop = "0.875rem";
//         break;

//       case "mt-4":
//         style.marginTop = "1rem";
//         break;

//       case "mt-5":
//         style.marginTop = "1.25rem";
//         break;

//       case "mt-6":
//         style.marginTop = "1.5rem";
//         break;

//       case "mt-7":
//         style.marginTop = "1.75rem";
//         break;

//       case "mt-8":
//         style.marginTop = "2rem";
//         break;

//       case "mt-9":
//         style.marginTop = "2.25rem";
//         break;

//       case "mt-10":
//         style.marginTop = "2.5rem";
//         break;

//       case "mt-11":
//         style.marginTop = "2.75rem";
//         break;

//       case "mt-12":
//         style.marginTop = "3rem";
//         break;

//       case "mt-14":
//         style.marginTop = "3.5rem";
//         break;

//       case "mt-16":
//         style.marginTop = "4rem";
//         break;

//       case "mt-20":
//         style.marginTop = "5rem";
//         break;

//       case "mt-24":
//         style.marginTop = "6rem";
//         break;

//       case "mt-28":
//         style.marginTop = "7rem";
//         break;

//       case "mt-32":
//         style.marginTop = "8rem";
//         break;

//       case "mt-36":
//         style.marginTop = "9rem";
//         break;

//       case "mt-40":
//         style.marginTop = "10rem";
//         break;

//       case "mt-44":
//         style.marginTop = "11rem";
//         break;

//       case "mt-48":
//         style.marginTop = "12rem";
//         break;

//       case "mt-52":
//         style.marginTop = "13rem";
//         break;

//       case "mt-56":
//         style.marginTop = "14rem";
//         break;

//       case "mt-60":
//         style.marginTop = "15rem";
//         break;

//       case "mt-64":
//         style.marginTop = "16rem";
//         break;

//       case "mt-72":
//         style.marginTop = "18rem";
//         break;

//       case "mt-80":
//         style.marginTop = "20rem";
//         break;

//       case "mt-96":
//         style.marginTop = "24rem";
//         break;

//       case "mt-auto":
//         style.marginTop = "auto";
//         break;

//       // =====================================================
//       // MARGIN RIGHT
//       // =====================================================

//       case "mr-0":
//         style.marginRight = "0";
//         break;

//       case "mr-px":
//         style.marginRight = "1px";
//         break;

//       case "mr-0.5":
//         style.marginRight = "0.125rem";
//         break;

//       case "mr-1":
//         style.marginRight = "0.25rem";
//         break;

//       case "mr-1.5":
//         style.marginRight = "0.375rem";
//         break;

//       case "mr-2":
//         style.marginRight = "0.5rem";
//         break;

//       case "mr-2.5":
//         style.marginRight = "0.625rem";
//         break;

//       case "mr-3":
//         style.marginRight = "0.75rem";
//         break;

//       case "mr-3.5":
//         style.marginRight = "0.875rem";
//         break;

//       case "mr-4":
//         style.marginRight = "1rem";
//         break;

//       case "mr-5":
//         style.marginRight = "1.25rem";
//         break;

//       case "mr-6":
//         style.marginRight = "1.5rem";
//         break;

//       case "mr-7":
//         style.marginRight = "1.75rem";
//         break;

//       case "mr-8":
//         style.marginRight = "2rem";
//         break;

//       case "mr-9":
//         style.marginRight = "2.25rem";
//         break;

//       case "mr-10":
//         style.marginRight = "2.5rem";
//         break;

//       case "mr-11":
//         style.marginRight = "2.75rem";
//         break;

//       case "mr-12":
//         style.marginRight = "3rem";
//         break;

//       case "mr-14":
//         style.marginRight = "3.5rem";
//         break;

//       case "mr-16":
//         style.marginRight = "4rem";
//         break;

//       case "mr-20":
//         style.marginRight = "5rem";
//         break;

//       case "mr-24":
//         style.marginRight = "6rem";
//         break;

//       case "mr-28":
//         style.marginRight = "7rem";
//         break;

//       case "mr-32":
//         style.marginRight = "8rem";
//         break;

//       case "mr-36":
//         style.marginRight = "9rem";
//         break;

//       case "mr-40":
//         style.marginRight = "10rem";
//         break;

//       case "mr-44":
//         style.marginRight = "11rem";
//         break;

//       case "mr-48":
//         style.marginRight = "12rem";
//         break;

//       case "mr-52":
//         style.marginRight = "13rem";
//         break;

//       case "mr-56":
//         style.marginRight = "14rem";
//         break;

//       case "mr-60":
//         style.marginRight = "15rem";
//         break;

//       case "mr-64":
//         style.marginRight = "16rem";
//         break;

//       case "mr-72":
//         style.marginRight = "18rem";
//         break;

//       case "mr-80":
//         style.marginRight = "20rem";
//         break;

//       case "mr-96":
//         style.marginRight = "24rem";
//         break;

//       case "mr-auto":
//         style.marginRight = "auto";
//         break;

//       // =====================================================
//       // MARGIN BOTTOM
//       // =====================================================

//       case "mb-0":
//         style.marginBottom = "0";
//         break;

//       case "mb-px":
//         style.marginBottom = "1px";
//         break;

//       case "mb-0.5":
//         style.marginBottom = "0.125rem";
//         break;

//       case "mb-1":
//         style.marginBottom = "0.25rem";
//         break;

//       case "mb-1.5":
//         style.marginBottom = "0.375rem";
//         break;

//       case "mb-2":
//         style.marginBottom = "0.5rem";
//         break;

//       case "mb-2.5":
//         style.marginBottom = "0.625rem";
//         break;

//       case "mb-3":
//         style.marginBottom = "0.75rem";
//         break;

//       case "mb-3.5":
//         style.marginBottom = "0.875rem";
//         break;

//       case "mb-4":
//         style.marginBottom = "1rem";
//         break;

//       case "mb-5":
//         style.marginBottom = "1.25rem";
//         break;

//       case "mb-6":
//         style.marginBottom = "1.5rem";
//         break;

//       case "mb-7":
//         style.marginBottom = "1.75rem";
//         break;

//       case "mb-8":
//         style.marginBottom = "2rem";
//         break;

//       case "mb-9":
//         style.marginBottom = "2.25rem";
//         break;

//       case "mb-10":
//         style.marginBottom = "2.5rem";
//         break;

//       case "mb-11":
//         style.marginBottom = "2.75rem";
//         break;

//       case "mb-12":
//         style.marginBottom = "3rem";
//         break;

//       case "mb-14":
//         style.marginBottom = "3.5rem";
//         break;

//       case "mb-16":
//         style.marginBottom = "4rem";
//         break;

//       case "mb-20":
//         style.marginBottom = "5rem";
//         break;

//       case "mb-24":
//         style.marginBottom = "6rem";
//         break;

//       case "mb-28":
//         style.marginBottom = "7rem";
//         break;

//       case "mb-32":
//         style.marginBottom = "8rem";
//         break;

//       case "mb-36":
//         style.marginBottom = "9rem";
//         break;

//       case "mb-40":
//         style.marginBottom = "10rem";
//         break;

//       case "mb-44":
//         style.marginBottom = "11rem";
//         break;

//       case "mb-48":
//         style.marginBottom = "12rem";
//         break;

//       case "mb-52":
//         style.marginBottom = "13rem";
//         break;

//       case "mb-56":
//         style.marginBottom = "14rem";
//         break;

//       case "mb-60":
//         style.marginBottom = "15rem";
//         break;

//       case "mb-64":
//         style.marginBottom = "16rem";
//         break;

//       case "mb-72":
//         style.marginBottom = "18rem";
//         break;

//       case "mb-80":
//         style.marginBottom = "20rem";
//         break;

//       case "mb-96":
//         style.marginBottom = "24rem";
//         break;

//       case "mb-auto":
//         style.marginBottom = "auto";
//         break;

//       // =====================================================
//       // MARGIN LEFT
//       // =====================================================

//       case "ml-0":
//         style.marginLeft = "0";
//         break;

//       case "ml-px":
//         style.marginLeft = "1px";
//         break;

//       case "ml-0.5":
//         style.marginLeft = "0.125rem";
//         break;

//       case "ml-1":
//         style.marginLeft = "0.25rem";
//         break;

//       case "ml-1.5":
//         style.marginLeft = "0.375rem";
//         break;

//       case "ml-2":
//         style.marginLeft = "0.5rem";
//         break;

//       case "ml-2.5":
//         style.marginLeft = "0.625rem";
//         break;

//       case "ml-3":
//         style.marginLeft = "0.75rem";
//         break;

//       case "ml-3.5":
//         style.marginLeft = "0.875rem";
//         break;

//       case "ml-4":
//         style.marginLeft = "1rem";
//         break;

//       case "ml-5":
//         style.marginLeft = "1.25rem";
//         break;

//       case "ml-6":
//         style.marginLeft = "1.5rem";
//         break;

//       case "ml-7":
//         style.marginLeft = "1.75rem";
//         break;

//       case "ml-8":
//         style.marginLeft = "2rem";
//         break;

//       case "ml-9":
//         style.marginLeft = "2.25rem";
//         break;

//       case "ml-10":
//         style.marginLeft = "2.5rem";
//         break;

//       case "ml-11":
//         style.marginLeft = "2.75rem";
//         break;

//       case "ml-12":
//         style.marginLeft = "3rem";
//         break;

//       case "ml-14":
//         style.marginLeft = "3.5rem";
//         break;

//       case "ml-16":
//         style.marginLeft = "4rem";
//         break;

//       case "ml-20":
//         style.marginLeft = "5rem";
//         break;

//       case "ml-24":
//         style.marginLeft = "6rem";
//         break;

//       case "ml-28":
//         style.marginLeft = "7rem";
//         break;

//       case "ml-32":
//         style.marginLeft = "8rem";
//         break;

//       case "ml-36":
//         style.marginLeft = "9rem";
//         break;

//       case "ml-40":
//         style.marginLeft = "10rem";
//         break;

//       case "ml-44":
//         style.marginLeft = "11rem";
//         break;

//       case "ml-48":
//         style.marginLeft = "12rem";
//         break;

//       case "ml-52":
//         style.marginLeft = "13rem";
//         break;

//       case "ml-56":
//         style.marginLeft = "14rem";
//         break;

//       case "ml-60":
//         style.marginLeft = "15rem";
//         break;

//       case "ml-64":
//         style.marginLeft = "16rem";
//         break;

//       case "ml-72":
//         style.marginLeft = "18rem";
//         break;

//       case "ml-80":
//         style.marginLeft = "20rem";
//         break;

//       case "ml-96":
//         style.marginLeft = "24rem";
//         break;

//       case "ml-auto":
//         style.marginLeft = "auto";
//         break;

//       // =====================================================
//       // NEGATIVE MARGIN
//       // =====================================================

//       case "-m-px":
//         style.margin = "-1px";
//         break;

//       case "-m-0.5":
//         style.margin = "-0.125rem";
//         break;

//       case "-m-1":
//         style.margin = "-0.25rem";
//         break;

//       case "-m-1.5":
//         style.margin = "-0.375rem";
//         break;

//       case "-m-2":
//         style.margin = "-0.5rem";
//         break;

//       case "-m-2.5":
//         style.margin = "-0.625rem";
//         break;

//       case "-m-3":
//         style.margin = "-0.75rem";
//         break;

//       case "-m-3.5":
//         style.margin = "-0.875rem";
//         break;

//       case "-m-4":
//         style.margin = "-1rem";
//         break;

//       case "-m-5":
//         style.margin = "-1.25rem";
//         break;

//       case "-m-6":
//         style.margin = "-1.5rem";
//         break;

//       case "-m-7":
//         style.margin = "-1.75rem";
//         break;

//       case "-m-8":
//         style.margin = "-2rem";
//         break;

//       case "-m-9":
//         style.margin = "-2.25rem";
//         break;

//       case "-m-10":
//         style.margin = "-2.5rem";
//         break;

//       case "-m-11":
//         style.margin = "-2.75rem";
//         break;

//       case "-m-12":
//         style.margin = "-3rem";
//         break;

//       case "-m-14":
//         style.margin = "-3.5rem";
//         break;

//       case "-m-16":
//         style.margin = "-4rem";
//         break;

//       case "-m-20":
//         style.margin = "-5rem";
//         break;

//       case "-m-24":
//         style.margin = "-6rem";
//         break;

//       case "-m-28":
//         style.margin = "-7rem";
//         break;

//       case "-m-32":
//         style.margin = "-8rem";
//         break;

//       case "-m-36":
//         style.margin = "-9rem";
//         break;

//       case "-m-40":
//         style.margin = "-10rem";
//         break;

//       case "-m-44":
//         style.margin = "-11rem";
//         break;

//       case "-m-48":
//         style.margin = "-12rem";
//         break;

//       case "-m-52":
//         style.margin = "-13rem";
//         break;

//       case "-m-56":
//         style.margin = "-14rem";
//         break;

//       case "-m-60":
//         style.margin = "-15rem";
//         break;

//       case "-m-64":
//         style.margin = "-16rem";
//         break;

//       case "-m-72":
//         style.margin = "-18rem";
//         break;

//       case "-m-80":
//         style.margin = "-20rem";
//         break;

//       case "-m-96":
//         style.margin = "-24rem";
//         break;

//       // =====================================================
//       // NEGATIVE MARGIN X
//       // =====================================================

//       case "-mx-px":
//         style.marginLeft = "-1px";
//         style.marginRight = "-1px";
//         break;

//       case "-mx-0.5":
//         style.marginLeft = "-0.125rem";
//         style.marginRight = "-0.125rem";
//         break;

//       case "-mx-1":
//         style.marginLeft = "-0.25rem";
//         style.marginRight = "-0.25rem";
//         break;

//       case "-mx-1.5":
//         style.marginLeft = "-0.375rem";
//         style.marginRight = "-0.375rem";
//         break;

//       case "-mx-2":
//         style.marginLeft = "-0.5rem";
//         style.marginRight = "-0.5rem";
//         break;

//       case "-mx-2.5":
//         style.marginLeft = "-0.625rem";
//         style.marginRight = "-0.625rem";
//         break;

//       case "-mx-3":
//         style.marginLeft = "-0.75rem";
//         style.marginRight = "-0.75rem";
//         break;

//       case "-mx-3.5":
//         style.marginLeft = "-0.875rem";
//         style.marginRight = "-0.875rem";
//         break;

//       case "-mx-4":
//         style.marginLeft = "-1rem";
//         style.marginRight = "-1rem";
//         break;

//       case "-mx-5":
//         style.marginLeft = "-1.25rem";
//         style.marginRight = "-1.25rem";
//         break;

//       case "-mx-6":
//         style.marginLeft = "-1.5rem";
//         style.marginRight = "-1.5rem";
//         break;

//       case "-mx-7":
//         style.marginLeft = "-1.75rem";
//         style.marginRight = "-1.75rem";
//         break;

//       case "-mx-8":
//         style.marginLeft = "-2rem";
//         style.marginRight = "-2rem";
//         break;

//       case "-mx-9":
//         style.marginLeft = "-2.25rem";
//         style.marginRight = "-2.25rem";
//         break;

//       case "-mx-10":
//         style.marginLeft = "-2.5rem";
//         style.marginRight = "-2.5rem";
//         break;

//       case "-mx-11":
//         style.marginLeft = "-2.75rem";
//         style.marginRight = "-2.75rem";
//         break;

//       case "-mx-12":
//         style.marginLeft = "-3rem";
//         style.marginRight = "-3rem";
//         break;

//       case "-mx-14":
//         style.marginLeft = "-3.5rem";
//         style.marginRight = "-3.5rem";
//         break;

//       case "-mx-16":
//         style.marginLeft = "-4rem";
//         style.marginRight = "-4rem";
//         break;

//       case "-mx-20":
//         style.marginLeft = "-5rem";
//         style.marginRight = "-5rem";
//         break;

//       case "-mx-24":
//         style.marginLeft = "-6rem";
//         style.marginRight = "-6rem";
//         break;

//       case "-mx-28":
//         style.marginLeft = "-7rem";
//         style.marginRight = "-7rem";
//         break;

//       case "-mx-32":
//         style.marginLeft = "-8rem";
//         style.marginRight = "-8rem";
//         break;

//       case "-mx-36":
//         style.marginLeft = "-9rem";
//         style.marginRight = "-9rem";
//         break;

//       case "-mx-40":
//         style.marginLeft = "-10rem";
//         style.marginRight = "-10rem";
//         break;

//       case "-mx-44":
//         style.marginLeft = "-11rem";
//         style.marginRight = "-11rem";
//         break;

//       case "-mx-48":
//         style.marginLeft = "-12rem";
//         style.marginRight = "-12rem";
//         break;

//       case "-mx-52":
//         style.marginLeft = "-13rem";
//         style.marginRight = "-13rem";
//         break;

//       case "-mx-56":
//         style.marginLeft = "-14rem";
//         style.marginRight = "-14rem";
//         break;

//       case "-mx-60":
//         style.marginLeft = "-15rem";
//         style.marginRight = "-15rem";
//         break;

//       case "-mx-64":
//         style.marginLeft = "-16rem";
//         style.marginRight = "-16rem";
//         break;

//       case "-mx-72":
//         style.marginLeft = "-18rem";
//         style.marginRight = "-18rem";
//         break;

//       case "-mx-80":
//         style.marginLeft = "-20rem";
//         style.marginRight = "-20rem";
//         break;

//       case "-mx-96":
//         style.marginLeft = "-24rem";
//         style.marginRight = "-24rem";
//         break;

//       // =====================================================
//       // NEGATIVE MARGIN Y
//       // =====================================================

//       case "-my-px":
//         style.marginTop = "-1px";
//         style.marginBottom = "-1px";
//         break;

//       case "-my-0.5":
//         style.marginTop = "-0.125rem";
//         style.marginBottom = "-0.125rem";
//         break;

//       case "-my-1":
//         style.marginTop = "-0.25rem";
//         style.marginBottom = "-0.25rem";
//         break;

//       case "-my-1.5":
//         style.marginTop = "-0.375rem";
//         style.marginBottom = "-0.375rem";
//         break;

//       case "-my-2":
//         style.marginTop = "-0.5rem";
//         style.marginBottom = "-0.5rem";
//         break;

//       case "-my-2.5":
//         style.marginTop = "-0.625rem";
//         style.marginBottom = "-0.625rem";
//         break;

//       case "-my-3":
//         style.marginTop = "-0.75rem";
//         style.marginBottom = "-0.75rem";
//         break;

//       case "-my-3.5":
//         style.marginTop = "-0.875rem";
//         style.marginBottom = "-0.875rem";
//         break;

//       case "-my-4":
//         style.marginTop = "-1rem";
//         style.marginBottom = "-1rem";
//         break;

//       case "-my-5":
//         style.marginTop = "-1.25rem";
//         style.marginBottom = "-1.25rem";
//         break;

//       case "-my-6":
//         style.marginTop = "-1.5rem";
//         style.marginBottom = "-1.5rem";
//         break;

//       case "-my-7":
//         style.marginTop = "-1.75rem";
//         style.marginBottom = "-1.75rem";
//         break;

//       case "-my-8":
//         style.marginTop = "-2rem";
//         style.marginBottom = "-2rem";
//         break;

//       case "-my-9":
//         style.marginTop = "-2.25rem";
//         style.marginBottom = "-2.25rem";
//         break;

//       case "-my-10":
//         style.marginTop = "-2.5rem";
//         style.marginBottom = "-2.5rem";
//         break;

//       case "-my-11":
//         style.marginTop = "-2.75rem";
//         style.marginBottom = "-2.75rem";
//         break;

//       case "-my-12":
//         style.marginTop = "-3rem";
//         style.marginBottom = "-3rem";
//         break;

//       case "-my-14":
//         style.marginTop = "-3.5rem";
//         style.marginBottom = "-3.5rem";
//         break;

//       case "-my-16":
//         style.marginTop = "-4rem";
//         style.marginBottom = "-4rem";
//         break;

//       case "-my-20":
//         style.marginTop = "-5rem";
//         style.marginBottom = "-5rem";
//         break;

//       case "-my-24":
//         style.marginTop = "-6rem";
//         style.marginBottom = "-6rem";
//         break;

//       case "-my-28":
//         style.marginTop = "-7rem";
//         style.marginBottom = "-7rem";
//         break;

//       case "-my-32":
//         style.marginTop = "-8rem";
//         style.marginBottom = "-8rem";
//         break;

//       case "-my-36":
//         style.marginTop = "-9rem";
//         style.marginBottom = "-9rem";
//         break;

//       case "-my-40":
//         style.marginTop = "-10rem";
//         style.marginBottom = "-10rem";
//         break;

//       case "-my-44":
//         style.marginTop = "-11rem";
//         style.marginBottom = "-11rem";
//         break;

//       case "-my-48":
//         style.marginTop = "-12rem";
//         style.marginBottom = "-12rem";
//         break;

//       case "-my-52":
//         style.marginTop = "-13rem";
//         style.marginBottom = "-13rem";
//         break;

//       case "-my-56":
//         style.marginTop = "-14rem";
//         style.marginBottom = "-14rem";
//         break;

//       case "-my-60":
//         style.marginTop = "-15rem";
//         style.marginBottom = "-15rem";
//         break;

//       case "-my-64":
//         style.marginTop = "-16rem";
//         style.marginBottom = "-16rem";
//         break;

//       case "-my-72":
//         style.marginTop = "-18rem";
//         style.marginBottom = "-18rem";
//         break;

//       case "-my-80":
//         style.marginTop = "-20rem";
//         style.marginBottom = "-20rem";
//         break;

//       case "-my-96":
//         style.marginTop = "-24rem";
//         style.marginBottom = "-24rem";
//         break;

//       // =====================================================
//       // NEGATIVE MARGIN TOP
//       // =====================================================

//       case "-mt-px":
//         style.marginTop = "-1px";
//         break;

//       case "-mt-0.5":
//         style.marginTop = "-0.125rem";
//         break;

//       case "-mt-1":
//         style.marginTop = "-0.25rem";
//         break;

//       case "-mt-1.5":
//         style.marginTop = "-0.375rem";
//         break;

//       case "-mt-2":
//         style.marginTop = "-0.5rem";
//         break;

//       case "-mt-2.5":
//         style.marginTop = "-0.625rem";
//         break;

//       case "-mt-3":
//         style.marginTop = "-0.75rem";
//         break;

//       case "-mt-3.5":
//         style.marginTop = "-0.875rem";
//         break;

//       case "-mt-4":
//         style.marginTop = "-1rem";
//         break;

//       case "-mt-5":
//         style.marginTop = "-1.25rem";
//         break;

//       case "-mt-6":
//         style.marginTop = "-1.5rem";
//         break;

//       case "-mt-7":
//         style.marginTop = "-1.75rem";
//         break;

//       case "-mt-8":
//         style.marginTop = "-2rem";
//         break;

//       case "-mt-9":
//         style.marginTop = "-2.25rem";
//         break;

//       case "-mt-10":
//         style.marginTop = "-2.5rem";
//         break;

//       case "-mt-11":
//         style.marginTop = "-2.75rem";
//         break;

//       case "-mt-12":
//         style.marginTop = "-3rem";
//         break;

//       case "-mt-14":
//         style.marginTop = "-3.5rem";
//         break;

//       case "-mt-16":
//         style.marginTop = "-4rem";
//         break;

//       case "-mt-20":
//         style.marginTop = "-5rem";
//         break;

//       case "-mt-24":
//         style.marginTop = "-6rem";
//         break;

//       case "-mt-28":
//         style.marginTop = "-7rem";
//         break;

//       case "-mt-32":
//         style.marginTop = "-8rem";
//         break;

//       case "-mt-36":
//         style.marginTop = "-9rem";
//         break;

//       case "-mt-40":
//         style.marginTop = "-10rem";
//         break;

//       case "-mt-44":
//         style.marginTop = "-11rem";
//         break;

//       case "-mt-48":
//         style.marginTop = "-12rem";
//         break;

//       case "-mt-52":
//         style.marginTop = "-13rem";
//         break;

//       case "-mt-56":
//         style.marginTop = "-14rem";
//         break;

//       case "-mt-60":
//         style.marginTop = "-15rem";
//         break;

//       case "-mt-64":
//         style.marginTop = "-16rem";
//         break;

//       case "-mt-72":
//         style.marginTop = "-18rem";
//         break;

//       case "-mt-80":
//         style.marginTop = "-20rem";
//         break;

//       case "-mt-96":
//         style.marginTop = "-24rem";
//         break;

//       // =====================================================
//       // NEGATIVE MARGIN RIGHT
//       // =====================================================

//       case "-mr-px":
//         style.marginRight = "-1px";
//         break;

//       case "-mr-0.5":
//         style.marginRight = "-0.125rem";
//         break;

//       case "-mr-1":
//         style.marginRight = "-0.25rem";
//         break;

//       case "-mr-1.5":
//         style.marginRight = "-0.375rem";
//         break;

//       case "-mr-2":
//         style.marginRight = "-0.5rem";
//         break;

//       case "-mr-2.5":
//         style.marginRight = "-0.625rem";
//         break;

//       case "-mr-3":
//         style.marginRight = "-0.75rem";
//         break;

//       case "-mr-3.5":
//         style.marginRight = "-0.875rem";
//         break;

//       case "-mr-4":
//         style.marginRight = "-1rem";
//         break;

//       case "-mr-5":
//         style.marginRight = "-1.25rem";
//         break;

//       case "-mr-6":
//         style.marginRight = "-1.5rem";
//         break;

//       case "-mr-7":
//         style.marginRight = "-1.75rem";
//         break;

//       case "-mr-8":
//         style.marginRight = "-2rem";
//         break;

//       case "-mr-9":
//         style.marginRight = "-2.25rem";
//         break;

//       case "-mr-10":
//         style.marginRight = "-2.5rem";
//         break;

//       case "-mr-11":
//         style.marginRight = "-2.75rem";
//         break;

//       case "-mr-12":
//         style.marginRight = "-3rem";
//         break;

//       case "-mr-14":
//         style.marginRight = "-3.5rem";
//         break;

//       case "-mr-16":
//         style.marginRight = "-4rem";
//         break;

//       case "-mr-20":
//         style.marginRight = "-5rem";
//         break;

//       case "-mr-24":
//         style.marginRight = "-6rem";
//         break;

//       case "-mr-28":
//         style.marginRight = "-7rem";
//         break;

//       case "-mr-32":
//         style.marginRight = "-8rem";
//         break;

//       case "-mr-36":
//         style.marginRight = "-9rem";
//         break;

//       case "-mr-40":
//         style.marginRight = "-10rem";
//         break;

//       case "-mr-44":
//         style.marginRight = "-11rem";
//         break;

//       case "-mr-48":
//         style.marginRight = "-12rem";
//         break;

//       case "-mr-52":
//         style.marginRight = "-13rem";
//         break;

//       case "-mr-56":
//         style.marginRight = "-14rem";
//         break;

//       case "-mr-60":
//         style.marginRight = "-15rem";
//         break;

//       case "-mr-64":
//         style.marginRight = "-16rem";
//         break;

//       case "-mr-72":
//         style.marginRight = "-18rem";
//         break;

//       case "-mr-80":
//         style.marginRight = "-20rem";
//         break;

//       case "-mr-96":
//         style.marginRight = "-24rem";
//         break;

//       // =====================================================
//       // NEGATIVE MARGIN BOTTOM
//       // =====================================================

//       case "-mb-px":
//         style.marginBottom = "-1px";
//         break;

//       case "-mb-0.5":
//         style.marginBottom = "-0.125rem";
//         break;

//       case "-mb-1":
//         style.marginBottom = "-0.25rem";
//         break;

//       case "-mb-1.5":
//         style.marginBottom = "-0.375rem";
//         break;

//       case "-mb-2":
//         style.marginBottom = "-0.5rem";
//         break;

//       case "-mb-2.5":
//         style.marginBottom = "-0.625rem";
//         break;

//       case "-mb-3":
//         style.marginBottom = "-0.75rem";
//         break;

//       case "-mb-3.5":
//         style.marginBottom = "-0.875rem";
//         break;

//       case "-mb-4":
//         style.marginBottom = "-1rem";
//         break;

//       case "-mb-5":
//         style.marginBottom = "-1.25rem";
//         break;

//       case "-mb-6":
//         style.marginBottom = "-1.5rem";
//         break;

//       case "-mb-7":
//         style.marginBottom = "-1.75rem";
//         break;

//       case "-mb-8":
//         style.marginBottom = "-2rem";
//         break;

//       case "-mb-9":
//         style.marginBottom = "-2.25rem";
//         break;

//       case "-mb-10":
//         style.marginBottom = "-2.5rem";
//         break;

//       case "-mb-11":
//         style.marginBottom = "-2.75rem";
//         break;

//       case "-mb-12":
//         style.marginBottom = "-3rem";
//         break;

//       case "-mb-14":
//         style.marginBottom = "-3.5rem";
//         break;

//       case "-mb-16":
//         style.marginBottom = "-4rem";
//         break;

//       case "-mb-20":
//         style.marginBottom = "-5rem";
//         break;

//       case "-mb-24":
//         style.marginBottom = "-6rem";
//         break;

//       case "-mb-28":
//         style.marginBottom = "-7rem";
//         break;

//       case "-mb-32":
//         style.marginBottom = "-8rem";
//         break;

//       case "-mb-36":
//         style.marginBottom = "-9rem";
//         break;

//       case "-mb-40":
//         style.marginBottom = "-10rem";
//         break;

//       case "-mb-44":
//         style.marginBottom = "-11rem";
//         break;

//       case "-mb-48":
//         style.marginBottom = "-12rem";
//         break;

//       case "-mb-52":
//         style.marginBottom = "-13rem";
//         break;

//       case "-mb-56":
//         style.marginBottom = "-14rem";
//         break;

//       case "-mb-60":
//         style.marginBottom = "-15rem";
//         break;

//       case "-mb-64":
//         style.marginBottom = "-16rem";
//         break;

//       case "-mb-72":
//         style.marginBottom = "-18rem";
//         break;

//       case "-mb-80":
//         style.marginBottom = "-20rem";
//         break;

//       case "-mb-96":
//         style.marginBottom = "-24rem";
//         break;

//       // =====================================================
//       // NEGATIVE MARGIN LEFT
//       // =====================================================

//       case "-ml-px":
//         style.marginLeft = "-1px";
//         break;

//       case "-ml-0.5":
//         style.marginLeft = "-0.125rem";
//         break;

//       case "-ml-1":
//         style.marginLeft = "-0.25rem";
//         break;

//       case "-ml-1.5":
//         style.marginLeft = "-0.375rem";
//         break;

//       case "-ml-2":
//         style.marginLeft = "-0.5rem";
//         break;

//       case "-ml-2.5":
//         style.marginLeft = "-0.625rem";
//         break;

//       case "-ml-3":
//         style.marginLeft = "-0.75rem";
//         break;

//       case "-ml-3.5":
//         style.marginLeft = "-0.875rem";
//         break;

//       case "-ml-4":
//         style.marginLeft = "-1rem";
//         break;

//       case "-ml-5":
//         style.marginLeft = "-1.25rem";
//         break;

//       case "-ml-6":
//         style.marginLeft = "-1.5rem";
//         break;

//       case "-ml-7":
//         style.marginLeft = "-1.75rem";
//         break;

//       case "-ml-8":
//         style.marginLeft = "-2rem";
//         break;

//       case "-ml-9":
//         style.marginLeft = "-2.25rem";
//         break;

//       case "-ml-10":
//         style.marginLeft = "-2.5rem";
//         break;

//       case "-ml-11":
//         style.marginLeft = "-2.75rem";
//         break;

//       case "-ml-12":
//         style.marginLeft = "-3rem";
//         break;

//       case "-ml-14":
//         style.marginLeft = "-3.5rem";
//         break;

//       case "-ml-16":
//         style.marginLeft = "-4rem";
//         break;

//       case "-ml-20":
//         style.marginLeft = "-5rem";
//         break;

//       case "-ml-24":
//         style.marginLeft = "-6rem";
//         break;

//       case "-ml-28":
//         style.marginLeft = "-7rem";
//         break;

//       case "-ml-32":
//         style.marginLeft = "-8rem";
//         break;

//       case "-ml-36":
//         style.marginLeft = "-9rem";
//         break;

//       case "-ml-40":
//         style.marginLeft = "-10rem";
//         break;

//       case "-ml-44":
//         style.marginLeft = "-11rem";
//         break;

//       case "-ml-48":
//         style.marginLeft = "-12rem";
//         break;

//       case "-ml-52":
//         style.marginLeft = "-13rem";
//         break;

//       case "-ml-56":
//         style.marginLeft = "-14rem";
//         break;

//       case "-ml-60":
//         style.marginLeft = "-15rem";
//         break;

//       case "-ml-64":
//         style.marginLeft = "-16rem";
//         break;

//       case "-ml-72":
//         style.marginLeft = "-18rem";
//         break;

//       case "-ml-80":
//         style.marginLeft = "-20rem";
//         break;

//       case "-ml-96":
//         style.marginLeft = "-24rem";
//         break;

        
//   // =====================================================
//   // WIDTH
//   // =====================================================

//   case "w-0":
//     style.width = "0";
//     break;

//   case "w-px":
//     style.width = "1px";
//     break;

//   case "w-0.5":
//     style.width = "0.125rem";
//     break;

//   case "w-1":
//     style.width = "0.25rem";
//     break;

//   case "w-1.5":
//     style.width = "0.375rem";
//     break;

//   case "w-2":
//     style.width = "0.5rem";
//     break;

//   case "w-2.5":
//     style.width = "0.625rem";
//     break;

//   case "w-3":
//     style.width = "0.75rem";
//     break;

//   case "w-3.5":
//     style.width = "0.875rem";
//     break;

//   case "w-4":
//     style.width = "1rem";
//     break;

//   case "w-5":
//     style.width = "1.25rem";
//     break;

//   case "w-6":
//     style.width = "1.5rem";
//     break;

//   case "w-7":
//     style.width = "1.75rem";
//     break;

//   case "w-8":
//     style.width = "2rem";
//     break;

//   case "w-9":
//     style.width = "2.25rem";
//     break;

//   case "w-10":
//     style.width = "2.5rem";
//     break;

//   case "w-11":
//     style.width = "2.75rem";
//     break;

//   case "w-12":
//     style.width = "3rem";
//     break;

//   case "w-14":
//     style.width = "3.5rem";
//     break;

//   case "w-16":
//     style.width = "4rem";
//     break;

//   case "w-20":
//     style.width = "5rem";
//     break;

//   case "w-24":
//     style.width = "6rem";
//     break;

//   case "w-28":
//     style.width = "7rem";
//     break;

//   case "w-32":
//     style.width = "8rem";
//     break;

//   case "w-36":
//     style.width = "9rem";
//     break;

//   case "w-40":
//     style.width = "10rem";
//     break;

//   case "w-44":
//     style.width = "11rem";
//     break;

//   case "w-48":
//     style.width = "12rem";
//     break;

//   case "w-52":
//     style.width = "13rem";
//     break;

//   case "w-56":
//     style.width = "14rem";
//     break;

//   case "w-60":
//     style.width = "15rem";
//     break;

//   case "w-64":
//     style.width = "16rem";
//     break;

//   case "w-72":
//     style.width = "18rem";
//     break;

//   case "w-80":
//     style.width = "20rem";
//     break;

//   case "w-96":
//     style.width = "24rem";
//     break;

//   case "w-auto":
//     style.width = "auto";
//     break;

//   case "w-full":
//     style.width = "100%";
//     break;

//   case "w-screen":
//     style.width = "100vw";
//     break;

//   case "w-svw":
//     style.width = "100svw";
//     break;

//   case "w-lvw":
//     style.width = "100lvw";
//     break;

//   case "w-dvw":
//     style.width = "100dvw";
//     break;

//   case "w-min":
//     style.width = "min-content";
//     break;

//   case "w-max":
//     style.width = "max-content";
//     break;

//   case "w-fit":
//     style.width = "fit-content";
//     break;


//   // =====================================================
//   // WIDTH FRACTIONS
//   // =====================================================

//   case "w-1/2":
//     style.width = "50%";
//     break;

//   case "w-1/3":
//     style.width = "33.333333%";
//     break;

//   case "w-2/3":
//     style.width = "66.666667%";
//     break;

//   case "w-1/4":
//     style.width = "25%";
//     break;

//   case "w-2/4":
//     style.width = "50%";
//     break;

//   case "w-3/4":
//     style.width = "75%";
//     break;

//   case "w-1/5":
//     style.width = "20%";
//     break;

//   case "w-2/5":
//     style.width = "40%";
//     break;

//   case "w-3/5":
//     style.width = "60%";
//     break;

//   case "w-4/5":
//     style.width = "80%";
//     break;

//   case "w-1/6":
//     style.width = "16.666667%";
//     break;

//   case "w-2/6":
//     style.width = "33.333333%";
//     break;

//   case "w-3/6":
//     style.width = "50%";
//     break;

//   case "w-4/6":
//     style.width = "66.666667%";
//     break;

//   case "w-5/6":
//     style.width = "83.333333%";
//     break;

//   case "w-1/12":
//     style.width = "8.333333%";
//     break;

//   case "w-2/12":
//     style.width = "16.666667%";
//     break;

//   case "w-3/12":
//     style.width = "25%";
//     break;

//   case "w-4/12":
//     style.width = "33.333333%";
//     break;

//   case "w-5/12":
//     style.width = "41.666667%";
//     break;

//   case "w-6/12":
//     style.width = "50%";
//     break;

//   case "w-7/12":
//     style.width = "58.333333%";
//     break;

//   case "w-8/12":
//     style.width = "66.666667%";
//     break;

//   case "w-9/12":
//     style.width = "75%";
//     break;

//   case "w-10/12":
//     style.width = "83.333333%";
//     break;

//   case "w-11/12":
//     style.width = "91.666667%";
//     break;


//   // =====================================================
//   // MIN WIDTH
//   // =====================================================

//   case "min-w-0":
//     style.minWidth = "0";
//     break;

//   case "min-w-px":
//     style.minWidth = "1px";
//     break;

//   case "min-w-0.5":
//     style.minWidth = "0.125rem";
//     break;

//   case "min-w-1":
//     style.minWidth = "0.25rem";
//     break;

//   case "min-w-1.5":
//     style.minWidth = "0.375rem";
//     break;

//   case "min-w-2":
//     style.minWidth = "0.5rem";
//     break;

//   case "min-w-2.5":
//     style.minWidth = "0.625rem";
//     break;

//   case "min-w-3":
//     style.minWidth = "0.75rem";
//     break;

//   case "min-w-3.5":
//     style.minWidth = "0.875rem";
//     break;

//   case "min-w-4":
//     style.minWidth = "1rem";
//     break;

//   case "min-w-5":
//     style.minWidth = "1.25rem";
//     break;

//   case "min-w-6":
//     style.minWidth = "1.5rem";
//     break;

//   case "min-w-7":
//     style.minWidth = "1.75rem";
//     break;

//   case "min-w-8":
//     style.minWidth = "2rem";
//     break;

//   case "min-w-9":
//     style.minWidth = "2.25rem";
//     break;

//   case "min-w-10":
//     style.minWidth = "2.5rem";
//     break;

//   case "min-w-11":
//     style.minWidth = "2.75rem";
//     break;

//   case "min-w-12":
//     style.minWidth = "3rem";
//     break;

//   case "min-w-14":
//     style.minWidth = "3.5rem";
//     break;

//   case "min-w-16":
//     style.minWidth = "4rem";
//     break;

//   case "min-w-20":
//     style.minWidth = "5rem";
//     break;

//   case "min-w-24":
//     style.minWidth = "6rem";
//     break;

//   case "min-w-28":
//     style.minWidth = "7rem";
//     break;

//   case "min-w-32":
//     style.minWidth = "8rem";
//     break;

//   case "min-w-36":
//     style.minWidth = "9rem";
//     break;

//   case "min-w-40":
//     style.minWidth = "10rem";
//     break;

//   case "min-w-44":
//     style.minWidth = "11rem";
//     break;

//   case "min-w-48":
//     style.minWidth = "12rem";
//     break;

//   case "min-w-52":
//     style.minWidth = "13rem";
//     break;

//   case "min-w-56":
//     style.minWidth = "14rem";
//     break;

//   case "min-w-60":
//     style.minWidth = "15rem";
//     break;

//   case "min-w-64":
//     style.minWidth = "16rem";
//     break;

//   case "min-w-72":
//     style.minWidth = "18rem";
//     break;

//   case "min-w-80":
//     style.minWidth = "20rem";
//     break;

//   case "min-w-96":
//     style.minWidth = "24rem";
//     break;

//   case "min-w-full":
//     style.minWidth = "100%";
//     break;

//   case "min-w-screen":
//     style.minWidth = "100vw";
//     break;

//   case "min-w-svw":
//     style.minWidth = "100svw";
//     break;

//   case "min-w-lvw":
//     style.minWidth = "100lvw";
//     break;

//   case "min-w-dvw":
//     style.minWidth = "100dvw";
//     break;

//   case "min-w-min":
//     style.minWidth = "min-content";
//     break;

//   case "min-w-max":
//     style.minWidth = "max-content";
//     break;

//   case "min-w-fit":
//     style.minWidth = "fit-content";
//     break;

//   // =====================================================
//   // MAX WIDTH
//   // =====================================================

//   case "max-w-0":
//     style.maxWidth = "0";
//     break;

//   case "max-w-px":
//     style.maxWidth = "1px";
//     break;

//   case "max-w-0.5":
//     style.maxWidth = "0.125rem";
//     break;

//   case "max-w-1":
//     style.maxWidth = "0.25rem";
//     break;

//   case "max-w-1.5":
//     style.maxWidth = "0.375rem";
//     break;

//   case "max-w-2":
//     style.maxWidth = "0.5rem";
//     break;

//   case "max-w-2.5":
//     style.maxWidth = "0.625rem";
//     break;

//   case "max-w-3":
//     style.maxWidth = "0.75rem";
//     break;

//   case "max-w-3.5":
//     style.maxWidth = "0.875rem";
//     break;

//   case "max-w-4":
//     style.maxWidth = "1rem";
//     break;

//   case "max-w-5":
//     style.maxWidth = "1.25rem";
//     break;

//   case "max-w-6":
//     style.maxWidth = "1.5rem";
//     break;

//   case "max-w-7":
//     style.maxWidth = "1.75rem";
//     break;

//   case "max-w-8":
//     style.maxWidth = "2rem";
//     break;

//   case "max-w-9":
//     style.maxWidth = "2.25rem";
//     break;

//   case "max-w-10":
//     style.maxWidth = "2.5rem";
//     break;

//   case "max-w-11":
//     style.maxWidth = "2.75rem";
//     break;

//   case "max-w-12":
//     style.maxWidth = "3rem";
//     break;

//   case "max-w-14":
//     style.maxWidth = "3.5rem";
//     break;

//   case "max-w-16":
//     style.maxWidth = "4rem";
//     break;

//   case "max-w-20":
//     style.maxWidth = "5rem";
//     break;

//   case "max-w-24":
//     style.maxWidth = "6rem";
//     break;

//   case "max-w-28":
//     style.maxWidth = "7rem";
//     break;

//   case "max-w-32":
//     style.maxWidth = "8rem";
//     break;

//   case "max-w-36":
//     style.maxWidth = "9rem";
//     break;

//   case "max-w-40":
//     style.maxWidth = "10rem";
//     break;

//   case "max-w-44":
//     style.maxWidth = "11rem";
//     break;

//   case "max-w-48":
//     style.maxWidth = "12rem";
//     break;

//   case "max-w-52":
//     style.maxWidth = "13rem";
//     break;

//   case "max-w-56":
//     style.maxWidth = "14rem";
//     break;

//   case "max-w-60":
//     style.maxWidth = "15rem";
//     break;

//   case "max-w-64":
//     style.maxWidth = "16rem";
//     break;

//   case "max-w-72":
//     style.maxWidth = "18rem";
//     break;

//   case "max-w-80":
//     style.maxWidth = "20rem";
//     break;

//   case "max-w-96":
//     style.maxWidth = "24rem";
//     break;


//   // =====================================================
//   // MAX WIDTH STANDARD SIZES
//   // =====================================================

//   case "max-w-none":
//     style.maxWidth = "none";
//     break;

//   case "max-w-xs":
//     style.maxWidth = "20rem";
//     break;

//   case "max-w-sm":
//     style.maxWidth = "24rem";
//     break;

//   case "max-w-md":
//     style.maxWidth = "28rem";
//     break;

//   case "max-w-lg":
//     style.maxWidth = "32rem";
//     break;

//   case "max-w-xl":
//     style.maxWidth = "36rem";
//     break;

//   case "max-w-2xl":
//     style.maxWidth = "42rem";
//     break;

//   case "max-w-3xl":
//     style.maxWidth = "48rem";
//     break;

//   case "max-w-4xl":
//     style.maxWidth = "56rem";
//     break;

//   case "max-w-5xl":
//     style.maxWidth = "64rem";
//     break;

//   case "max-w-6xl":
//     style.maxWidth = "72rem";
//     break;

//   case "max-w-7xl":
//     style.maxWidth = "80rem";
//     break;


//   // =====================================================
//   // MAX WIDTH FRACTIONS
//   // =====================================================

//   case "max-w-1/2":
//     style.maxWidth = "50%";
//     break;

//   case "max-w-1/3":
//     style.maxWidth = "33.333333%";
//     break;

//   case "max-w-2/3":
//     style.maxWidth = "66.666667%";
//     break;

//   case "max-w-1/4":
//     style.maxWidth = "25%";
//     break;

//   case "max-w-2/4":
//     style.maxWidth = "50%";
//     break;

//   case "max-w-3/4":
//     style.maxWidth = "75%";
//     break;

//   case "max-w-1/5":
//     style.maxWidth = "20%";
//     break;

//   case "max-w-2/5":
//     style.maxWidth = "40%";
//     break;

//   case "max-w-3/5":
//     style.maxWidth = "60%";
//     break;

//   case "max-w-4/5":
//     style.maxWidth = "80%";
//     break;

//   case "max-w-1/6":
//     style.maxWidth = "16.666667%";
//     break;

//   case "max-w-2/6":
//     style.maxWidth = "33.333333%";
//     break;

//   case "max-w-3/6":
//     style.maxWidth = "50%";
//     break;

//   case "max-w-4/6":
//     style.maxWidth = "66.666667%";
//     break;

//   case "max-w-5/6":
//     style.maxWidth = "83.333333%";
//     break;

//   case "max-w-1/12":
//     style.maxWidth = "8.333333%";
//     break;

//   case "max-w-2/12":
//     style.maxWidth = "16.666667%";
//     break;

//   case "max-w-3/12":
//     style.maxWidth = "25%";
//     break;

//   case "max-w-4/12":
//     style.maxWidth = "33.333333%";
//     break;

//   case "max-w-5/12":
//     style.maxWidth = "41.666667%";
//     break;

//   case "max-w-6/12":
//     style.maxWidth = "50%";
//     break;

//   case "max-w-7/12":
//     style.maxWidth = "58.333333%";
//     break;

//   case "max-w-8/12":
//     style.maxWidth = "66.666667%";
//     break;

//   case "max-w-9/12":
//     style.maxWidth = "75%";
//     break;

//   case "max-w-10/12":
//     style.maxWidth = "83.333333%";
//     break;

//   case "max-w-11/12":
//     style.maxWidth = "91.666667%";
//     break;


//   // =====================================================
//   // MAX WIDTH SPECIAL VALUES
//   // =====================================================

//   case "max-w-full":
//     style.maxWidth = "100%";
//     break;

//   case "max-w-screen":
//     style.maxWidth = "100vw";
//     break;

//   case "max-w-svw":
//     style.maxWidth = "100svw";
//     break;

//   case "max-w-lvw":
//     style.maxWidth = "100lvw";
//     break;

//   case "max-w-dvw":
//     style.maxWidth = "100dvw";
//     break;

//   case "max-w-min":
//     style.maxWidth = "min-content";
//     break;

//   case "max-w-max":
//     style.maxWidth = "max-content";
//     break;

//   case "max-w-fit":
//     style.maxWidth = "fit-content";
//     break;


//   // =====================================================
//   // MAX WIDTH READABLE TEXT SIZES
//   // =====================================================

//   case "max-w-prose":
//     style.maxWidth = "65ch";
//     break;

//   case "max-w-screen-sm":
//     style.maxWidth = "40rem";
//     break;

//   case "max-w-screen-md":
//     style.maxWidth = "48rem";
//     break;

//   case "max-w-screen-lg":
//     style.maxWidth = "64rem";
//     break;

//   case "max-w-screen-xl":
//     style.maxWidth = "80rem";
//     break;

//   case "max-w-screen-2xl":
//     style.maxWidth = "96rem";
//     break;


//   // =====================================================
//   // HEIGHT
//   // =====================================================

//   case "h-0":
//     style.height = "0";
//     break;

//   case "h-px":
//     style.height = "1px";
//     break;

//   case "h-0.5":
//     style.height = "0.125rem";
//     break;

//   case "h-1":
//     style.height = "0.25rem";
//     break;

//   case "h-1.5":
//     style.height = "0.375rem";
//     break;

//   case "h-2":
//     style.height = "0.5rem";
//     break;

//   case "h-2.5":
//     style.height = "0.625rem";
//     break;

//   case "h-3":
//     style.height = "0.75rem";
//     break;

//   case "h-3.5":
//     style.height = "0.875rem";
//     break;

//   case "h-4":
//     style.height = "1rem";
//     break;

//   case "h-5":
//     style.height = "1.25rem";
//     break;

//   case "h-6":
//     style.height = "1.5rem";
//     break;

//   case "h-7":
//     style.height = "1.75rem";
//     break;

//   case "h-8":
//     style.height = "2rem";
//     break;

//   case "h-9":
//     style.height = "2.25rem";
//     break;

//   case "h-10":
//     style.height = "2.5rem";
//     break;

//   case "h-11":
//     style.height = "2.75rem";
//     break;

//   case "h-12":
//     style.height = "3rem";
//     break;

//   case "h-14":
//     style.height = "3.5rem";
//     break;

//   case "h-16":
//     style.height = "4rem";
//     break;

//   case "h-20":
//     style.height = "5rem";
//     break;

//   case "h-24":
//     style.height = "6rem";
//     break;

//   case "h-28":
//     style.height = "7rem";
//     break;

//   case "h-32":
//     style.height = "8rem";
//     break;

//   case "h-36":
//     style.height = "9rem";
//     break;

//   case "h-40":
//     style.height = "10rem";
//     break;

//   case "h-44":
//     style.height = "11rem";
//     break;

//   case "h-48":
//     style.height = "12rem";
//     break;

//   case "h-52":
//     style.height = "13rem";
//     break;

//   case "h-56":
//     style.height = "14rem";
//     break;

//   case "h-60":
//     style.height = "15rem";
//     break;

//   case "h-64":
//     style.height = "16rem";
//     break;

//   case "h-72":
//     style.height = "18rem";
//     break;

//   case "h-80":
//     style.height = "20rem";
//     break;

//   case "h-96":
//     style.height = "24rem";
//     break;


//   // =====================================================
//   // HEIGHT FRACTIONS
//   // =====================================================

//   case "h-1/2":
//     style.height = "50%";
//     break;

//   case "h-1/3":
//     style.height = "33.333333%";
//     break;

//   case "h-2/3":
//     style.height = "66.666667%";
//     break;

//   case "h-1/4":
//     style.height = "25%";
//     break;

//   case "h-2/4":
//     style.height = "50%";
//     break;

//   case "h-3/4":
//     style.height = "75%";
//     break;

//   case "h-1/5":
//     style.height = "20%";
//     break;

//   case "h-2/5":
//     style.height = "40%";
//     break;

//   case "h-3/5":
//     style.height = "60%";
//     break;

//   case "h-4/5":
//     style.height = "80%";
//     break;

//   case "h-1/6":
//     style.height = "16.666667%";
//     break;

//   case "h-2/6":
//     style.height = "33.333333%";
//     break;

//   case "h-3/6":
//     style.height = "50%";
//     break;

//   case "h-4/6":
//     style.height = "66.666667%";
//     break;

//   case "h-5/6":
//     style.height = "83.333333%";
//     break;


//   // =====================================================
//   // HEIGHT SPECIAL VALUES
//   // =====================================================

//   case "h-auto":
//     style.height = "auto";
//     break;

//   case "h-full":
//     style.height = "100%";
//     break;

//   case "h-screen":
//     style.height = "100vh";
//     break;

//   case "h-svh":
//     style.height = "100svh";
//     break;

//   case "h-lvh":
//     style.height = "100lvh";
//     break;

//   case "h-dvh":
//     style.height = "100dvh";
//     break;

//   case "h-min":
//     style.height = "min-content";
//     break;

//   case "h-max":
//     style.height = "max-content";
//     break;

//   case "h-fit":
//     style.height = "fit-content";
//     break;



//     }
//   }

//   return style;
// }

