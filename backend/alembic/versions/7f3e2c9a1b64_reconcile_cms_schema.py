"""Reconcile schema objects missing from the initial CMS migration.

Revision ID: 7f3e2c9a1b64
Revises: 395b2bbf5e6f
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


revision: str = "7f3e2c9a1b64"
down_revision: Union[str, None] = "395b2bbf5e6f"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    bind = op.get_bind()
    inspector = sa.inspect(bind)

    if not inspector.has_table("site_settings"):
        raise RuntimeError(
            "Expected site_settings from revision 395b2bbf5e6f; refusing to create an incomplete replacement."
        )

    site_setting_columns = {
        column["name"] for column in inspector.get_columns("site_settings")
    }
    if "hero_video_url" not in site_setting_columns:
        op.add_column(
            "site_settings",
            sa.Column("hero_video_url", sa.String(length=500), nullable=True),
        )

    if not inspector.has_table("lead_replies"):
        op.create_table(
            "lead_replies",
            sa.Column("id", sa.Integer(), autoincrement=True, nullable=False),
            sa.Column("lead_id", sa.Integer(), nullable=False),
            sa.Column("channel", sa.String(length=24), nullable=False),
            sa.Column("subject", sa.String(length=255), nullable=True),
            sa.Column("body", sa.Text(), nullable=False),
            sa.Column("sent_by", sa.String(length=160), nullable=False),
            sa.Column("delivery_status", sa.String(length=24), nullable=False),
            sa.Column("error_detail", sa.String(length=500), nullable=True),
            sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
            sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
            sa.ForeignKeyConstraint(
                ["lead_id"], ["leads.id"], ondelete="CASCADE"
            ),
            sa.PrimaryKeyConstraint("id"),
        )

    if not inspector.has_table("team_members"):
        op.create_table(
            "team_members",
            sa.Column("id", sa.Integer(), autoincrement=True, nullable=False),
            sa.Column("name", sa.String(length=140), nullable=False),
            sa.Column("role", sa.String(length=160), nullable=False),
            sa.Column("department", sa.String(length=100), nullable=False),
            sa.Column("bio", sa.Text(), nullable=False),
            sa.Column("photo_url", sa.String(length=500), nullable=True),
            sa.Column("linkedin_url", sa.String(length=500), nullable=True),
            sa.Column("email", sa.String(length=255), nullable=True),
            sa.Column("sort_order", sa.Integer(), nullable=False),
            sa.Column("is_published", sa.Boolean(), nullable=False),
            sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
            sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
            sa.PrimaryKeyConstraint("id"),
        )

    if not inspector.has_table("faq_items"):
        op.create_table(
            "faq_items",
            sa.Column("id", sa.Integer(), autoincrement=True, nullable=False),
            sa.Column("question", sa.String(length=300), nullable=False),
            sa.Column("answer", sa.Text(), nullable=False),
            sa.Column("sort_order", sa.Integer(), nullable=False),
            sa.Column("is_published", sa.Boolean(), nullable=False),
            sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
            sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
            sa.PrimaryKeyConstraint("id"),
        )

    # The model declares an index on LeadReply.lead_id. Ensure it is present
    # even if lead_replies pre-existed the migration.
    lead_reply_indexes = {
        index["name"] for index in sa.inspect(bind).get_indexes("lead_replies")
    }
    if "ix_lead_replies_lead_id" not in lead_reply_indexes:
        op.create_index(
            "ix_lead_replies_lead_id", "lead_replies", ["lead_id"], unique=False
        )


def downgrade() -> None:
    # This repair may have encountered tables that existed before the revision.
    # Their provenance cannot be safely inferred during downgrade, and the new
    # nullable column may already contain user data. Refuse rollback rather than
    # dropping tables or a column and risking pre-existing or subsequently added data.
    raise RuntimeError(
        "Revision 7f3e2c9a1b64 is forward-only; downgrade is refused to preserve data."
    )
