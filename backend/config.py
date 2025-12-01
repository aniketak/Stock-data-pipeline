"""Configuration for backend services.

Edit the DATABASE_URL value to point to your PostgreSQL instance before running migrations.
Example: postgresql://username:password@localhost:5432/stockdb
"""

from typing import Optional

# Default placeholder - change this to your real DB URL
DATABASE_URL: Optional[str] = "postgresql://postgres:root@localhost:5432/stock-market-pipeline"

# Other settings
DEBUG = True
