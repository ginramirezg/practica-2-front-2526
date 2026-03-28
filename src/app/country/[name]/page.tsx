'use client';

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { CountryType } from "@/app/types";
import { getCountryByName } from "@/app/lib/utils";
import { AxiosError } from "axios";
import { CountryDetail } from "@/app/components/CountryDetail";
import Link from "next/link";

export default function CountryPage() {
  const [country, setCountry] = useState<CountryType | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const { name } = useParams<{ name: string }>();

  useEffect(() => {
    if (!name) return;

    getCountryByName(name)
      .then((res) => setCountry(res))
      .catch((error: AxiosError) => setError(error))
      .finally(() => setLoading(false));
  }, [name]);

  return (
    <div className="Home">
      <Link href="/">
        <button>Página principal</button>
      </Link>

      {!country && loading && <p>Loading...</p>}
      {!loading && !error && country && (
        <CountryDetail country={country} />
      )}
      {error && <p>Error: {error.message}</p>}
    </div>
  );
}