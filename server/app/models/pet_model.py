from pydantic import BaseModel


class Pet(BaseModel):
    id: str
    name: str
    image_url: str
    adopted: bool
    description: str
    species:str
