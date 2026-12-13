"""Fields computed from a template: `field_definitions.template`

Revision ID: 0101
Revises: 0100
Create Date: 2026-12-12 00:00:00.000000

A field computed from a template has the assignment `template` and its template in
`field_definitions.template` (`.knowledge/plans/template-fields.md`); every other field has none,
so the upgrade leaves fields, values and rules as they are. The downgrade keeps a template
field's values as values set by hand (`manual`), as switching it back does.

What Lekto computed is logged (`processing_log.model_version` `fields:template`); an index finds
the newest such entries.
"""

from collections.abc import Sequence

import sqlalchemy as sa
from alembic import op

revision: str = "0101"
down_revision: str | None = "0100"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None

_fields = sa.table(
    "field_definitions", sa.column("assignment", sa.Text()), sa.column("template", sa.Text())
)


def upgrade() -> None:
    # SQLite adds the column in place.
    op.add_column("field_definitions", sa.Column("template", sa.Text(), nullable=True))
    op.create_index(
        op.f("ix_processing_log_model_version_seq"), "processing_log", ["model_version", "seq"]
    )


def downgrade() -> None:
    op.drop_index(op.f("ix_processing_log_model_version_seq"), table_name="processing_log")
    op.execute(
        sa.update(_fields).where(_fields.c.assignment == "template").values(assignment="manual")
    )
    # Dropped in place, not as a batch operation.
    op.drop_column("field_definitions", "template")
