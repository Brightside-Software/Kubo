"use client";
import { createElement, useEffect, useMemo, useReducer, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { createAuthClient } from "better-auth/react";
import { Skeleton } from "@/components/ui/skeleton";
import screens from "@/screens";
import type { Links } from "@/lib/links";

const auth = createAuthClient();
const EVENTS: Record<string, string> = { onclick: "onClick", onchange: "onChange", onmousemove: "onMouseMove", onmouseenter: "onMouseEnter", onmouseleave: "onMouseLeave", onscroll: "onScroll", onkeydown: "onKeyDown" };
const NAMES: Record<string, string> = { class: "className", for: "htmlFor", tabindex: "tabIndex", spellcheck: "spellCheck", maxlength: "maxLength", viewbox: "viewBox" };
const HOLE = /\{\{\s*([\w.]+)\s*\}\}/g;

type Scope = Record<string, any>;
const get = (scope: Scope, path: string) => path.split(".").reduce<any>((o, k) => o?.[k], scope);
const fill = (text: string, scope: Scope): any => {
  const only = text.match(/^\{\{\s*([\w.]+)\s*\}\}$/);
  return only ? get(scope, only[1]!) : text.replace(HOLE, (_, p) => String(get(scope, p) ?? ""));
};
const style = (css: string) =>
  Object.fromEntries(css.split(/;(?![^(]*\))/).filter((d) => d.includes(":")).map((d) => {
    const i = d.indexOf(":");
    const k = d.slice(0, i).trim();
    return [k.startsWith("--") ? k : k.replace(/-([a-z])/g, (_, c) => c.toUpperCase()), d.slice(i + 1).trim()];
  }));

function render(node: Node, scope: Scope, key: number, swap: Record<string, string>): ReactNode {
  if (node.nodeType === 3) {
    const value = fill(node.textContent ?? "", scope);
    return typeof value === "string" ? (swap[value.trim()] ?? value) : value;
  }
  if (node.nodeType !== 1) return null;
  const el = node as Element;
  const tag = el.localName.replace(/^x-/, "");
  const kids = (s: Scope) => Array.from(el.childNodes, (c, i) => render(c, s, i, swap));
  if (tag === "sc-if") return fill(el.getAttribute("value")!, scope) ? createElement("span", { key, style: { display: "contents" } }, ...kids(scope)) : null;
  if (tag === "sc-for") {
    const list: any[] = fill(el.getAttribute("list")!, scope) ?? [];
    const as = el.getAttribute("as")!;
    return list.map((item, i) => createElement("span", { key: `${key}-${i}`, style: { display: "contents" } }, ...kids({ ...scope, [as]: item })));
  }
  const props: Scope = { key };
  for (const { name, value } of Array.from(el.attributes)) {
    if (name.startsWith("hint-")) continue;
    let v = fill(value, scope);
    if (EVENTS[name]) { if (typeof v === "function") props[EVENTS[name]!] = v; continue; }
    if (name === "style") { props.style = style(String(v)); continue; }
    if (name === "disabled" || name === "checked") v = v !== false && v !== "false" && v !== undefined;
    const prop = NAMES[name] ?? (/^(data|aria)-/.test(name) ? name : name.replace(/-([a-z])/g, (_, c) => c.toUpperCase()));
    props[prop] = v;
  }
  if ("value" in props && !props.onChange && (tag === "input" || tag === "textarea")) { props.defaultValue = props.value; delete props.value; }
  if ("checked" in props && !props.onChange) { props.defaultChecked = props.checked; delete props.checked; }
  return createElement(tag, props, ...(tag === "textarea" || tag === "input" || tag === "img" ? [] : kids(scope)));
}

export function Screen({ name, links = {}, swap = {}, createProject }: { name: keyof typeof screens; links?: Links; swap?: Record<string, string>; createProject?: (name: string) => Promise<void> }) {
  const router = useRouter();
  const screen = screens[name];
  const [, refresh] = useReducer((n: number) => n + 1, 0);
  const [root, setRoot] = useState<Element | null>(null);

  const logic = useMemo(() => {
    class DCLogic {
      state: Scope = {};
      setState(patch: Scope) { this.state = { ...this.state, ...patch }; refresh(); }
    }
    const Component = screen.create(DCLogic as any) as any;
    return new Component();
  }, [screen]);

  useEffect(() => {
    // Les tableaux et listes déroulantes sont renommés le temps de l'analyse, sinon le navigateur déplace les balises de boucle
    const html = screen.template.replace(/<(\/?)(table|tr|th|td|select|option)\b/g, "<$1x-$2");
    setRoot(new DOMParser().parseFromString(`<div>${html}</div>`, "text/html").body.firstElementChild);
  }, [screen]);

  useEffect(() => {
    if (!root) return;
    (window as any).kubo = { createProject };
    logic.componentDidMount?.();
    return () => logic.componentWillUnmount?.();
  }, [root, logic, createProject]);

  if (!root) {
    return (
      <div aria-busy="true" className="p-6">
        <div className="flex gap-8"><Skeleton className="size-10" /><Skeleton className="h-7 w-24" /><Skeleton className="h-7 w-24" /></div>
        <Skeleton className="mt-8 h-[70vh]" />
      </div>
    );
  }

  // Branche les boutons et liens de la maquette, selon leur texte
  const onClick = (event: React.MouseEvent) => {
    const el = (event.target as HTMLElement).closest<HTMLElement>("button, a, span, div");
    const label = el?.textContent?.replace(/[▾›→]/g, "").trim() ?? "";
    if ((label.endsWith("avec Google") || label.endsWith("avec Discord")) && el?.closest("button")) {
      void auth.signIn.social({ provider: label.endsWith("Google") ? "google" : "discord", callbackURL: "/dashboard" });
      return;
    }
    const href = links[label];
    if (href) { event.preventDefault(); router.push(href); }
  };

  const scope = logic.renderVals?.() ?? {};
  return (
    <div onClick={onClick}>
      {screen.fonts.map((href) => <link key={href} rel="stylesheet" href={href} />)}
      <style dangerouslySetInnerHTML={{ __html: screen.css }} />
      {Array.from(root.childNodes, (node, i) => render(node, scope, i, swap))}
    </div>
  );
}
