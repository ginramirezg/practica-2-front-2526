import { CountryType } from "../types";

export const CountryDetail = (params: { country: CountryType }) => {
  return (
    <div className="Country">
      <img src={params.country.flags.png} alt={params.country.name.common} />

      <h2>{params.country.name.common}</h2>

      <p><strong>Nombre oficial:</strong> {params.country.name.official}</p>
      <p><strong>Capital:</strong> {params.country.capital?.join(", ")}</p>
      <p><strong>Subregión:</strong> {params.country.subregion}</p>

      <p>
        <strong>Lenguajes:</strong>{" "}
        {params.country.languages
          ? JSON.stringify(params.country.languages)
          : "No disponible"}
      </p>

      <p>
        <strong>Monedas:</strong>{" "}
        {params.country.currencies
          ? JSON.stringify(params.country.currencies)
          : "No disponible"}
      </p>
    </div>
  );
};