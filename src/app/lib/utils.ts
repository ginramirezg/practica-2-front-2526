import { searchAPI } from "./api";
import { Countries, CountryType } from "@/app/types";

export const getAllCountries = async (): Promise<Countries> => {
  const response = await searchAPI.get<Countries>(
    "all?fields=name,flags,population"
  );
  return response.data;
};

export const getCountriesByRegion = async (region: string): Promise<Countries> => {
  const response = await searchAPI.get<Countries>(`region/${region}`);
  return response.data;
};

export const getCountryByName = async (name: string): Promise<CountryType | null> => {
  const response = await searchAPI.get<Countries>(
    `name/${encodeURIComponent(name)}?fullText=true`
  );

  return response.data?.[0] || null;
};