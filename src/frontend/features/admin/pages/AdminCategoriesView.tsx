"use client";

import { useState, type FormEvent } from "react";
import {
  Badge,
  Button,
  Card,
  Input,
  Modal,
  Toggle,
} from "@frontend/components/ui";
import { useRestaurantDemo } from "@frontend/context/RestaurantDemoContext";
import { AdminConfirmModal } from "@frontend/features/admin/components/AdminConfirmModal";
import type { AdminCategory } from "@frontend/types/admin";

function CategoryFormModal({
  isOpen,
  onClose,
  onSave,
  initialCategory,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSave: (category: AdminCategory) => void;
  initialCategory: AdminCategory | null;
}) {
  const [label, setLabel] = useState(initialCategory?.label ?? "");
  const [description, setDescription] = useState(
    initialCategory?.description ?? ""
  );
  const [isEnabled, setIsEnabled] = useState(
    initialCategory?.isEnabled ?? true
  );
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!label.trim()) {
      setErrorMessage("Category name is required.");
      return;
    }

    onSave({
      id:
        initialCategory?.id ??
        label
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-"),
      label: label.trim(),
      description: description.trim() || `${label.trim()} selections.`,
      isEnabled,
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialCategory ? `Edit: ${initialCategory.label}` : "Add Category"}
      size="sm"
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <Input
          label="Category Name *"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="e.g., Chef Specials"
          required
        />
        <Input
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Short category summary"
        />
        <Toggle
          checked={isEnabled}
          onChange={setIsEnabled}
          label="Enabled"
          description="Show in customer menu navigation"
        />

        {errorMessage ? (
          <p className="text-xs text-error" role="alert">
            {errorMessage}
          </p>
        ) : null}

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="ghost" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm">
            {initialCategory ? "Save" : "Create"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export function AdminCategoriesView() {
  const {
    categories,
    menuItems,
    addCategory,
    updateCategory,
    deleteCategory,
    toggleCategoryEnabled,
  } = useRestaurantDemo();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<AdminCategory | null>(
    null
  );
  const [deletingCategory, setDeletingCategory] =
    useState<AdminCategory | null>(null);
  const [deleteWarning, setDeleteWarning] = useState("");

  const getDishCount = (categoryId: string) =>
    menuItems.filter((item) => item.category === categoryId).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <p className="text-label-uppercase text-accent">Organization</p>
          <h1 className="text-display-lg text-text-primary">Categories</h1>
          <p className="text-xs text-text-secondary sm:text-sm">
            Manage menu sections. Categories with assigned dishes cannot be
            deleted until dishes are reassigned.
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={() => {
            setEditingCategory(null);
            setIsFormOpen(true);
          }}
        >
          + Add Category
        </Button>
      </div>

      {deleteWarning ? (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 rounded-lg border border-error/40 bg-error-subtle px-4 py-3 text-xs text-error sm:text-sm"
        >
          <span>{deleteWarning}</span>
          <button
            type="button"
            onClick={() => setDeleteWarning("")}
            className="font-semibold underline"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => {
          const dishCount = getDishCount(category.id);
          return (
            <Card
              key={category.id}
              variant="default"
              padding="md"
              className="flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-text-primary">
                      {category.label}
                    </h2>
                    <p className="mt-0.5 text-xs text-text-secondary">
                      {category.description}
                    </p>
                  </div>
                  <Badge variant="accent" size="sm">
                    {dishCount} {dishCount === 1 ? "dish" : "dishes"}
                  </Badge>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-border-subtle pt-3">
                <Toggle
                  checked={category.isEnabled}
                  onChange={() => toggleCategoryEnabled(category.id)}
                  label={category.isEnabled ? "Enabled" : "Disabled"}
                />

                <div className="flex items-center gap-1.5">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setEditingCategory(category);
                      setIsFormOpen(true);
                    }}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => {
                      setDeleteWarning("");
                      if (dishCount > 0) {
                        setDeleteWarning(
                          `Cannot delete "${category.label}" while ${dishCount} dish(es) use it. Reassign those dishes first.`
                        );
                        return;
                      }
                      setDeletingCategory(category);
                    }}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {isFormOpen ? (
        <CategoryFormModal
          key={editingCategory?.id ?? "new-category"}
          isOpen={isFormOpen}
          onClose={() => setIsFormOpen(false)}
          onSave={(cat) => {
            if (editingCategory) {
              updateCategory(cat);
            } else {
              addCategory(cat);
            }
          }}
          initialCategory={editingCategory}
        />
      ) : null}

      <AdminConfirmModal
        isOpen={Boolean(deletingCategory)}
        onClose={() => setDeletingCategory(null)}
        onConfirm={() => {
          if (deletingCategory) {
            const ok = deleteCategory(deletingCategory.id);
            if (!ok) {
              setDeleteWarning(
                `Cannot delete "${deletingCategory.label}" because dishes are still assigned to it.`
              );
            }
          }
        }}
        title="Delete Category"
        description={`Are you sure you want to delete "${deletingCategory?.label ?? ""}"?`}
        confirmLabel="Delete Category"
      />
    </div>
  );
}
