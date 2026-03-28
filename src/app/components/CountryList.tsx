import { Countries } from "../types";
import { Country } from "./Country";

export const CountryList = (params: { countries: Countries }) => {
  const countries = params.countries || [];

  return (
    <div className="CountryList">
      {countries.map((country) => (
        <div key={country.name.common} className="CountryCard">
          <Country country={country} />
        </div>
      ))}
    </div>
  );
};