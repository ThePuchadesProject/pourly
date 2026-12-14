import { useMemo } from "react";
import DrinkCard from "../components/DrinkCard";
import { useAppStore } from "../stores/useAppStore";

export default function FavoritesPage() {
  const favorites = useAppStore((state) => state.favorites);
  const hasFavorites = useMemo(() => favorites.length, [favorites]);
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">
        Favorites
      </h1>

      {hasFavorites ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 my-10 gap-8">
          {favorites.map((drink) => (
            <DrinkCard key={drink.idDrink} drink={drink} />
          ))}
        </div>
      ) : (
        <p className="my-10 text-center text-xl sm:text-2xl text-slate-600">
          Favorites will be shown here
        </p>
      )}
    </div>
  );
}
