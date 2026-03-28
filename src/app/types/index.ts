export type CountryType = {
  name: {
    common: string;
    official: string;
  };
  flags: {
    png: string;
    svg: string;
    alt?: string;
  };
  population: number;
  capital?: string[];
  subregion?: string;
  languages?: any;
  currencies?: any;
  region?: string;
};

export type Countries = CountryType[];