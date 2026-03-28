import { CountryType } from "@/app/types";
import Link from "next/link";

export const Country = (params: { country: CountryType }) => {
  return (
    <div className="Country">
      <h2>{params.country.name.common}</h2>

      <Link href={`/country/${encodeURIComponent(params.country.name.common)}`}>
        <img
          src={params.country.flags.png}
          alt={params.country.name.common}
        />
      </Link>

      <p>
        <strong>Población:</strong>{" "}
        {params.country.population.toLocaleString()}
      </p>
    </div>
  );
};