import type { Country } from "@/features/auth/data/login-mock";

interface CountryFlagProps {
  country: Country["id"];
}

export function CountryFlag({ country }: CountryFlagProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 18" className="h-4.5 w-6 shrink-0">
      {country === "EG" && (
        <>
          <path fill="#ce1126" d="M0 0h24v6H0z" />
          <path fill="#fff" d="M0 6h24v6H0z" />
          <path fill="#000" d="M0 12h24v6H0z" />
          <path fill="#c09300" d="M10.5 7h3l-.5 3.5h-2z" />
        </>
      )}
      {country === "AE" && (
        <>
          <path fill="#00732f" d="M0 0h24v6H0z" />
          <path fill="#fff" d="M0 6h24v6H0z" />
          <path fill="#000" d="M0 12h24v6H0z" />
          <path fill="#f00" d="M0 0h7v18H0z" />
        </>
      )}
      {country === "SD" && (
        <>
          <path fill="#d21034" d="M0 0h24v6H0z" />
          <path fill="#fff" d="M0 6h24v6H0z" />
          <path fill="#000" d="M0 12h24v6H0z" />
          <path fill="#007229" d="M0 0l9 9-9 9z" />
        </>
      )}
    </svg>
  );
}
