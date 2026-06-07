import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Entities() {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    fetch("https://rickandmortyapi.com/api/character")
      .then((res) => res.json())
      .then((data) => setCharacters(data.results));
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8 text-center">
        Rick & Morty Characters
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {characters.map((character) => (
          <Card key={character.id}>
            <img
              src={character.image}
              alt={character.name}
              className="w-full"
            />

            <CardHeader>
              <CardTitle>{character.name}</CardTitle>
            </CardHeader>

            <CardContent>
              <p>Status: {character.status}</p>
              <p>Species: {character.species}</p>
              <p>Gender: {character.gender}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}