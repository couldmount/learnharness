/** Without an engine to dictate with (a Deepgram key, or another engine chosen
 *  in Settings) the composer shows no dictation button; with one, or before
 *  the settings are known, it does. */
import React, { act } from "react";
import assert from "node:assert/strict";
import { test } from "node:test";
import { parseHTML } from "linkedom";
import { DictationBar, type Dictation } from "../components/dictation.tsx";
import { notifySettingsSaved } from "../components/settings-signal.ts";

test("the dictation button is gone once the settings say there is no engine to dictate with, and back when a key is saved", async () => {
	const dom = parseHTML("<html><body><div id='root'></div></body></html>");
	let present = false;
	let reads = 0;
	const globals: Record<string, unknown> = {
		React, window: dom.window, document: dom.document, Node: dom.window.Node, HTMLElement: dom.window.HTMLElement, CustomEvent: dom.window.CustomEvent,
		IS_REACT_ACT_ENVIRONMENT: true, ResizeObserver: class { observe() {} disconnect() {} }, navigator: { userAgent: "", platform: "" },
		fetch: async (url: string) => {
			assert.equal(url, "/api/settings");
			reads++;
			return Response.json({ settings: null, dictationEngine: present ? "deepgram" : null });
		},
	};
	const previous = new Map<string, PropertyDescriptor | undefined>();
	for (const [key, value] of Object.entries(globals)) { previous.set(key, Object.getOwnPropertyDescriptor(globalThis, key)); Object.defineProperty(globalThis, key, { configurable: true, writable: true, value }); }
	try {
		const dictation = { phase: "idle", error: null, levelRef: { current: 0 }, toggle() {}, active: false, clearError() {}, blocked: false } as unknown as Dictation;
		const { createRoot } = await import("react-dom/client");
		const root = createRoot(dom.document.getElementById("root")!);
		const toggle = () => dom.document.querySelector("[data-testid='dictation-toggle']");
		await act(async () => { root.render(<><DictationBar dictation={dictation} /><DictationBar dictation={dictation} /></>); });
		assert.equal(toggle(), null, "no key: no button");
		assert.equal(reads, 1, "one read serves every composer");
		present = true;
		await act(async () => { notifySettingsSaved("keys"); });
		assert.ok(toggle(), "a saved key brings it back");
		await act(async () => { root.unmount(); });
	} finally {
		for (const [key, descriptor] of previous) if (descriptor) Object.defineProperty(globalThis, key, descriptor); else delete (globalThis as Record<string, unknown>)[key];
	}
});
