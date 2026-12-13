import { describe, expect, it } from 'vitest';
import { m } from '#lib/paraglide/messages.js';
import { causeText, emptyText } from './computed.ts';

const label = (part: string) => (part === 'document_date' ? 'Datum' : part);

describe('why Lekto computed a value', () => {
	it('names what a person changed, and the document a change followed', () => {
		const change = { cause: 'change' as const, changed: ['document_date'], source: null };
		expect(causeText(change, label)).toBe(m.computed_cause_change({ what: 'Datum' }));
		expect(causeText({ ...change, changed: [] }, label)).toBe(m.computed_cause_change_some());
		const follow = {
			cause: 'follow' as const,
			changed: [],
			source: { document_id: 'd1', title: 'Vertrag' }
		};
		expect(causeText(follow, label)).toBe(m.computed_cause_follow({ title: 'Vertrag' }));
		expect(causeText({ ...follow, source: null }, label)).toBe(m.computed_cause_follow_some());
		expect(causeText({ cause: 'intake', changed: [], source: null }, label)).toBe(
			m.computed_cause_intake()
		);
	});

	it('says what the template of an empty one misses', () => {
		const reason = { subject: null, field: null, rule: null };
		expect(
			emptyText({
				...reason,
				code: 'template_field_missing',
				params: { field: 'Zahlbar bis', value: 'document_date' }
			})
		).toBe(m.computed_missing({ value: 'document_date' }));
		expect(
			emptyText({ ...reason, code: 'template_field_failed', params: { field: 'x', error: 'e' } })
		).toBe(m.computed_failed());
		expect(emptyText(null)).toBeNull();
	});
});
