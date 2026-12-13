<script lang="ts">
	import Braces from '@lucide/svelte/icons/braces';
	import { Badge } from '#lib/components/ui/badge/index.ts';
	import { m } from '#lib/paraglide/messages.js';

	// A field Lekto computes from its template (web/DESIGN.md, "Badges": a fact with meaning,
	// `note`): beside its name in the template editor and the document's form.
	let { class: className }: { class?: string } = $props();
</script>

<Badge variant="note" class={className}>
	<Braces aria-hidden="true" />{m.field_computed()}
</Badge>
