'use client';

import { useEffect, useState } from "react";
import { Countries } from "./types";
import { getAllCountries, getCountriesByRegion } from "./lib/utils";
import { CountryList } from "./components/CountryList";
import { AxiosError } from "axios";

export default function Home() {
  
  const [countries, setCountries] = useState<Countries>([]);
  const [filteredCountries, setFilteredCountries] = useState<Countries>([]);
  const [query, setQuery] = useState<string>("");
  const [region, setRegion] = useState<string>("all");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

 
  useEffect(() => {
    setLoading(true);
    setError("");

    const fetchCountries = async () => {
      try {
        const data =
          region === "all"
            ? await getAllCountries()
            : await getCountriesByRegion(region);

        setCountries(data);
        setFilteredCountries(data); // 👈 importante
      } catch (e) {
        const err = e as AxiosError;
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, [region]);

  
  const handleSearch = () => {
    const result = countries.filter((country) =>
      country.name.common.toLowerCase().includes(query.toLowerCase())
    );

    setFilteredCountries(result);
  };

  return (
    <div className="Home">
      <h1>Buscador de Países</h1>

      <input
        type="text"
        placeholder="Buscar país"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <button onClick={handleSearch}>
        Buscar
      </button>

      <select value={region} onChange={(e) => setRegion(e.target.value)}>
        <option value="all">Todos</option>
        <option value="africa">África</option>
        <option value="americas">América</option>
        <option value="asia">Asia</option>
        <option value="europe">Europa</option>
        <option value="oceania">Oceanía</option>
      </select>

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}

      {!loading && !error && (
        <CountryList countries={filteredCountries} />
      )}
    </div>
  );
}