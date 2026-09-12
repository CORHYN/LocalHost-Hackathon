from pydantic import BaseModel, ConfigDict
from pydantic.alias_generators import to_camel


class CamelModel(BaseModel):
    """Base model that accepts/emits camelCase JSON while using snake_case
    field names in Python, to match the Next.js frontends' TS interfaces."""

    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True)
