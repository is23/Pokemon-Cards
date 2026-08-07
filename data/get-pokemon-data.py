import requests
import json

#custom extracted pokemeon data
pokemon_list = []
pokemon_data = {}


for pokemon_number in range(1,152):
    url = "https://pokeapi.co/api/v2/pokemon/" + str(pokemon_number) + "/"
    headers = {"Accept": "application/json"}
    response = requests.get(url, headers=headers)
    result = response.json()

    pokemon_data["id"] = pokemon_number
    pokemon_data["name"] = result["name"]
    pokemon_data["weight"] = result["weight"]
    pokemon_data["height"] = result["height"]
    pokemon_data["stats"] = result["stats"]
    pokemon_data["types"] = result["types"]


    pokemon_list.append(pokemon_data)

    pokemon_data = {}




with open("pokemon_data.json", "w") as file:
    json.dump(pokemon_list, file)
