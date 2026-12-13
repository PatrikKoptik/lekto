/** What Lekto computed for a template field, as the UI says it: why it computed a value, why
 * one is empty. Why it is built so: `.knowledge/architecture/computed-fields.md`. */
import type { components } from '#lib/api/schema.ts';
import { m } from '#lib/paraglide/messages.js';

type Computed = components['schemas']['ComputedValueOut'];
type Reason = components['schemas']['ReasonOut'];

/** Why Lekto computed it, briefly: at intake, after a person changed something (`label` names
 * what), after a related document changed (its title), its template saved, an admin, a space. */
export function causeText(
	item: Pick<Computed, 'cause' | 'changed' | 'source'>,
	label: (part: string) => string
): string {
	switch (item.cause) {
		case 'intake':
			return m.computed_cause_intake();
		case 'change':
			return item.changed.length
				? m.computed_cause_change({ what: item.changed.map(label).join(', ') })
				: m.computed_cause_change_some();
		case 'update':
			return m.computed_cause_update();
		case 'follow':
			return item.source
				? m.computed_cause_follow({ title: item.source.title })
				: m.computed_cause_follow_some();
		case 'template':
			return m.computed_cause_template();
		case 'recompute':
			return m.computed_cause_recompute();
		case 'space':
			return m.computed_cause_space();
	}
}

/** Why an empty one is empty, briefly: the value its template misses, or that it failed. */
export function emptyText(reason: Reason | null | undefined): string | null {
	if (!reason) return null;
	if (reason.code === 'template_field_missing') {
		return m.computed_missing({ value: String(reason.params.value ?? '') });
	}
	return m.computed_failed();
}
