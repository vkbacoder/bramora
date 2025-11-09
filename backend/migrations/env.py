from logging.config import fileConfig

from sqlalchemy import engine_from_config
from sqlalchemy import pool

from alembic import context

# --- START: Added Code ---
import os
import sys

# Add the parent 'backend' directory to the system path
# This allows the script to find the 'app' module
sys.path.insert(0, os.path.realpath(os.path.join(os.path.dirname(__file__), '..')))

# Import our settings and Base
from app.core.config import settings
from app.db.base import Base

# IMPORT ALL YOUR MODELS HERE
# This is necessary for 'autogenerate' to detect changes
from app.models import user
# from app.models import product  # <-- Add this when you create it
# from app.models import order    # <-- Add this when you create it
# --- END: Added Code ---


# this is the Alembic Config object, which provides
# access to the values within the .ini file in use.
config = context.config

# --- START: Modified Code ---
# Set the 'sqlalchemy.url' from our pydantic settings
# This overrides what's in alembic.ini
config.set_main_option('sqlalchemy.url', settings.SYNC_DATABASE_URL)
# --- END: Modified Code ---

# Interpret the config file for Python logging.
# This line sets up loggers basically.
if config.config_file_name is not None:
    fileConfig(config.config_file_name)

# add your model's MetaData object here
# for 'autogenerate' support
# from myapp import mymodel
# target_metadata = mymodel.Base.metadata

# --- START: Modified Code ---
# Point 'target_metadata' to your app's Base.metadata
target_metadata = Base.metadata
# --- END: Modified Code ---


# other values from the config, defined by the needs of env.py,
# can be acquired:
# my_important_option = config.get_main_option("my_important_option")
# ... etc.


def run_migrations_offline() -> None:
    """Run migrations in 'offline' mode.

    This configures the context with just a URL
    and not an Engine, though an Engine is acceptable
    here as well.  By skipping the Engine creation
    we don't even need a DBAPI to be available.

    Calls to context.execute() here emit the given string to the
    script output.

    """
    url = config.get_main_option("sqlalchemy.url")
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )

    with context.begin_transaction():
        context.run_migrations()


def run_migrations_online() -> None:
    """Run migrations in 'online' mode.

    In this scenario we need to create an Engine
    and associate a connection with the context.

    """
    connectable = engine_from_config(
        config.get_section(config.config_ini_section, {}),
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )

    with connectable.connect() as connection:
        context.configure(
            connection=connection, target_metadata=target_metadata
        )

        with context.begin_transaction():
            context.run_migrations()


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()