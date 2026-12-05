<script lang="ts">
	import {untrack} from "svelte";
	import {createPopupManager, getPopupManager} from "./popup-manager.svelte";
	import Popup from "./Popup.svelte";

	let {children}: { children?: any } = $props();

	const isScoped = untrack(() => !!children);
	let rootManager = getPopupManager();

	if (!rootManager && !isScoped) {
		throw new Error("No global PopupManager found and the PopupContainer is not scoped! Please add a scoped PopupContainer or initialize a global PopupManager.");
	}

	let manager = isScoped ? createPopupManager(rootManager) : rootManager;

	/**
	 * A click outside every open popup only closes the popup: it is swallowed in the capture phase, so it does not also
	 * reach (and activate) the element under the pointer. Clicks inside a popup, nested submenus included, pass.
	 */
	function swallowOutsideClick(event: MouseEvent) {
		if (!manager?.popup) return;
		const target = event.target;
		if (target instanceof Element && target.closest('[data-af-popup]')) return;
		event.stopPropagation();
		event.preventDefault();
		manager.close();
	}
</script>

<div class="contents">
	{#if isScoped}
		{@render children()}
	{/if}
</div>

<svelte:window onclickcapture={swallowOutsideClick} onclick={() => manager.close()} oncontextmenu={() => manager.close()}/>

{#if manager?.popup}
	{@const Component = manager.popup.component}
	{@const params = manager.popup.params}
	<Popup>
		<Component {...params}/>
	</Popup>
{/if}
