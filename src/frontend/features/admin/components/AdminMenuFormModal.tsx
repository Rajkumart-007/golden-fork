"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { Button, Input, Modal, Toggle } from "@frontend/components/ui";
import type { AdminCategory } from "@frontend/types/admin";
import type { DietaryType, MenuItem } from "@frontend/types/menu";

export interface AdminMenuFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: MenuItem) => void;
  categories: ReadonlyArray<AdminCategory>;
  initialItem?: MenuItem | null;
}

function DishFormBody({
  initialItem,
  categories,
  onSave,
  onClose,
}: {
  initialItem?: MenuItem | null;
  categories: ReadonlyArray<AdminCategory>;
  onSave: (item: MenuItem) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState(initialItem?.name ?? "");
  const [description, setDescription] = useState(
    initialItem?.description ?? ""
  );
  const [priceInr, setPriceInr] = useState(
    initialItem ? String(initialItem.priceInr) : ""
  );
  const [category, setCategory] = useState(
    initialItem?.category ?? categories[0]?.id ?? "starters"
  );
  const [dietary, setDietary] = useState<DietaryType>(
    initialItem?.dietary ?? "veg"
  );
  const [image, setImage] = useState(
    initialItem?.image ?? "/images/food/truffle-paneer-tikka.jpg"
  );
  const [ingredientsText, setIngredientsText] = useState(
    initialItem?.ingredients.join(", ") ?? ""
  );
  const [allergensText, setAllergensText] = useState(
    initialItem?.allergens.join(", ") ?? ""
  );
  const [calories, setCalories] = useState(
    initialItem ? String(initialItem.nutrition.calories) : "420"
  );
  const [proteinG, setProteinG] = useState(
    initialItem ? String(initialItem.nutrition.proteinG) : "18"
  );
  const [carbsG, setCarbsG] = useState(
    initialItem ? String(initialItem.nutrition.carbsG) : "32"
  );
  const [fatG, setFatG] = useState(
    initialItem ? String(initialItem.nutrition.fatG) : "22"
  );
  const [prepTime, setPrepTime] = useState(initialItem?.prepTime ?? "15 mins");
  const [isPopular, setIsPopular] = useState(initialItem?.isPopular ?? false);
  const [isAvailable, setIsAvailable] = useState(
    initialItem?.isAvailable ?? true
  );
  const [glbPath, setGlbPath] = useState(initialItem?.models?.glb ?? "");
  const [usdzPath, setUsdzPath] = useState(initialItem?.models?.usdz ?? "");
  const [errorMessage, setErrorMessage] = useState("");

  const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");

    const parsedPrice = Number(priceInr);
    if (!name.trim() || !description.trim() || !prepTime.trim()) {
      setErrorMessage("Name, description, and preparation time are required.");
      return;
    }
    if (Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      setErrorMessage("Please enter a valid positive price in INR.");
      return;
    }
    if (!image.trim()) {
      setErrorMessage("Please provide an image path or upload a local preview.");
      return;
    }

    const parsedIngredients = ingredientsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (parsedIngredients.length === 0) {
      setErrorMessage("Please enter at least one ingredient.");
      return;
    }

    const parsedAllergens = allergensText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const nextItem: MenuItem = {
      id:
        initialItem?.id ??
        `${name
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString(36)}`,
      name: name.trim(),
      description: description.trim(),
      fullDescription: initialItem?.fullDescription ?? description.trim(),
      category,
      priceInr: Math.round(parsedPrice),
      dietary,
      isPopular,
      isAvailable,
      prepTime: prepTime.trim(),
      image: image.trim(),
      imageAlt: `${name.trim()} plated dish`,
      ingredients: parsedIngredients,
      allergens: parsedAllergens,
      nutrition: {
        calories: Math.max(0, Number(calories) || 0),
        proteinG: Math.max(0, Number(proteinG) || 0),
        carbsG: Math.max(0, Number(carbsG) || 0),
        fatG: Math.max(0, Number(fatG) || 0),
      },
      models:
        glbPath.trim() || usdzPath.trim()
          ? {
              glb: glbPath.trim() || undefined,
              usdz: usdzPath.trim() || undefined,
            }
          : undefined,
    };

    onSave(nextItem);
    onClose();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-h-[74dvh] space-y-4 overflow-y-auto pr-1"
      noValidate
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Food Name *"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Truffle Mushroom Risotto"
          required
        />
        <Input
          label="Price (INR) *"
          type="number"
          min={1}
          value={priceInr}
          onChange={(e) => setPriceInr(e.target.value)}
          placeholder="e.g., 1250"
          required
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="dish-description"
          className="text-xs font-medium tracking-wide text-text-secondary"
        >
          Description *
        </label>
        <textarea
          id="dish-description"
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Concise luxury menu description..."
          className="w-full rounded-md border border-border-default bg-bg-secondary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none"
          required
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-medium tracking-wide text-text-secondary">
            Category *
          </span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="h-11 rounded-md border border-border-default bg-bg-secondary px-3 text-sm text-text-primary focus:border-accent focus:outline-none"
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-medium tracking-wide text-text-secondary">
            Dietary Type *
          </span>
          <select
            value={dietary}
            onChange={(e) => setDietary(e.target.value as DietaryType)}
            className="h-11 rounded-md border border-border-default bg-bg-secondary px-3 text-sm text-text-primary focus:border-accent focus:outline-none"
          >
            <option value="veg">Veg</option>
            <option value="non-veg">Non-Veg</option>
          </select>
        </label>

        <Input
          label="Preparation Time *"
          value={prepTime}
          onChange={(e) => setPrepTime(e.target.value)}
          placeholder="e.g., 18 mins"
          required
        />
      </div>

      {/* Image Path + Local Browser Upload Preview */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Food Image URL / Path *"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="/images/food/..."
        />
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-medium tracking-wide text-text-secondary">
            Or Upload Local Image Preview
          </span>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="h-11 rounded-md border border-border-default bg-bg-secondary px-3 py-2 text-xs text-text-secondary file:mr-3 file:rounded file:border-0 file:bg-accent-subtle file:px-2.5 file:py-1 file:text-xs file:font-medium file:text-accent-hover"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Ingredients (comma-separated) *"
          value={ingredientsText}
          onChange={(e) => setIngredientsText(e.target.value)}
          placeholder="Paneer, Black Truffle, Mint"
        />
        <Input
          label="Allergens (comma-separated)"
          value={allergensText}
          onChange={(e) => setAllergensText(e.target.value)}
          placeholder="Dairy, Tree Nuts"
        />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Input
          label="Calories (kcal)"
          type="number"
          min={0}
          value={calories}
          onChange={(e) => setCalories(e.target.value)}
        />
        <Input
          label="Protein (g)"
          type="number"
          min={0}
          value={proteinG}
          onChange={(e) => setProteinG(e.target.value)}
        />
        <Input
          label="Carbs (g)"
          type="number"
          min={0}
          value={carbsG}
          onChange={(e) => setCarbsG(e.target.value)}
        />
        <Input
          label="Fat (g)"
          type="number"
          min={0}
          value={fatG}
          onChange={(e) => setFatG(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="GLB Model Path (Optional)"
          value={glbPath}
          onChange={(e) => setGlbPath(e.target.value)}
          placeholder="/models/dish.glb"
        />
        <Input
          label="USDZ Model Path (Optional)"
          value={usdzPath}
          onChange={(e) => setUsdzPath(e.target.value)}
          placeholder="/models/dish.usdz"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 rounded-lg border border-border-subtle bg-bg-secondary/60 p-3.5 sm:grid-cols-2">
        <Toggle
          checked={isPopular}
          onChange={setIsPopular}
          label="Bestseller"
          description="Highlight as popular dish"
        />
        <Toggle
          checked={isAvailable}
          onChange={setIsAvailable}
          label="Available"
          description="Allow ordering in customer menu"
        />
      </div>

      {errorMessage ? (
        <p
          role="alert"
          className="rounded-md border border-error/40 bg-error-subtle px-3 py-2 text-xs text-error"
        >
          {errorMessage}
        </p>
      ) : null}

      <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row sm:justify-end">
        <Button variant="ghost" size="sm" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" size="sm">
          {initialItem ? "Save Changes" : "Add Dish"}
        </Button>
      </div>
    </form>
  );
}

export function AdminMenuFormModal({
  isOpen,
  onClose,
  onSave,
  categories,
  initialItem,
}: AdminMenuFormModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialItem ? `Edit: ${initialItem.name}` : "Add New Dish"}
      size="lg"
    >
      {isOpen ? (
        <DishFormBody
          key={initialItem?.id ?? "new-dish"}
          initialItem={initialItem}
          categories={categories}
          onSave={onSave}
          onClose={onClose}
        />
      ) : null}
    </Modal>
  );
}
