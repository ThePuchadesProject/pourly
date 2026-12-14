import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { Fragment, type JSX } from "react";
import { useAppStore } from "../stores/useAppStore";
import type { Recipe } from "../types";

export default function Modal() {
  const modal = useAppStore((state) => state.modal);
  const closeModal = useAppStore((state) => state.closeModal);
  const selectedRecipe = useAppStore((state) => state.selectedRecipe);
  const handleClickFavorite = useAppStore((state) => state.handleClickFavorite);
  const favoriteExists = useAppStore((state) => state.favoriteExists);

  const renderIngredients = () => {
    const ingredients: JSX.Element[] = [];
    for (let i = 1; i <= 6; i++) {
      const ingredient = selectedRecipe[`strIngredient${i}` as keyof Recipe];
      const measure = selectedRecipe[`strMeasure${i}` as keyof Recipe];

      if (ingredient && measure) {
        ingredients.push(
          <li key={i} className="text-lg font-normal">
            {ingredient} - {measure}
          </li>,
        );
      }
    }
    return ingredients;
  };

  return (
    <>
      <Transition appear show={modal} as={Fragment}>
        <Dialog as="div" className="relative z-10" onClose={closeModal}>
          <TransitionChild
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/70" />
          </TransitionChild>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <TransitionChild
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <DialogPanel className="relative transform overflow-hidden rounded-xl bg-white px-5 pt-5 pb-6 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-2xl sm:p-8">
                  <DialogTitle
                    as="h3"
                    className="text-slate-900 text-2xl sm:text-4xl font-extrabold mb-4 text-center"
                  >
                    {selectedRecipe.strDrink}
                  </DialogTitle>

                  <img
                    src={selectedRecipe.strDrinkThumb}
                    alt={`Image of ${selectedRecipe.strDrink}`}
                    className="mx-auto w-full max-w-sm rounded-lg object-cover shadow-sm"
                  />

                  <h4 className="text-slate-900 text-xl sm:text-2xl font-extrabold mt-6 mb-3">
                    Ingredients and Quantities
                  </h4>

                  <ul className="list-disc list-inside space-y-1 text-slate-700">
                    {renderIngredients()}
                  </ul>

                  <h4 className="text-slate-900 text-xl sm:text-2xl font-extrabold mt-6 mb-3">
                    Instructions
                  </h4>
                  <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                    {selectedRecipe.strInstructions}
                  </p>

                  <div className="mt-6 flex flex-col sm:flex-row justify-between gap-3 sm:gap-4">
                    <button
                      type="button"
                      className="w-full rounded-lg bg-pink-600 hover:bg-pink-700 transition-colors p-3 font-bold uppercase text-white shadow cursor-pointer"
                      onClick={() => handleClickFavorite(selectedRecipe)}
                    >
                      {favoriteExists(selectedRecipe.idDrink)
                        ? "Remove Favorite"
                        : "Add to Favorites"}
                    </button>
                    <button
                      type="button"
                      className="w-full rounded-lg bg-slate-600 hover:bg-slate-700 transition-colors p-3 font-bold uppercase text-white shadow cursor-pointer"
                      onClick={closeModal}
                    >
                      Close
                    </button>
                  </div>
                </DialogPanel>
              </TransitionChild>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}
