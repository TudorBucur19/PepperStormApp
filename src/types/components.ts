import { SxProps, Theme } from "@mui/material";

import { IDBRecipeIdea } from "src/types/ideas";
import {
  IDbRecipe,
  IIngredient,
  ImageURL,
  RecipeAuthor,
  RecipeComplexity,
} from "src/types/recipes";
import { IToDoListItem } from "src/types/storeSlices";

export interface ICatLogo {
  onClick?: () => void;
}

export interface IPreviewItem {
  recipe: IDbRecipe;
}

export interface IGenericContainer {
  children: JSX.Element;
  sx?: SxProps<Theme>;
}

export interface IIngredientsList {
  ingredients: IIngredient[];
}

export interface IRecipHeader {
  documentId: string;
  title: string;
  preparationTime: number | string;
  servings: number;
  category: string;
  specialTag: string[];
  owner: RecipeAuthor;
  complexity: RecipeComplexity;
  imageURL: ImageURL[];
}

export interface IRecipeMethod {
  prepSteps: string;
  spices: string;
}
export interface IIngredientItem {
  ingredient: IIngredient;
  isLast: boolean;
}

export interface IIngredientsForm {
  index: number;
  isEmptyForm: boolean;
  append: (value: IIngredient) => void;
  remove: (index: number) => void;
}

export type PsButtonVariant = "basic" | "text" | "contained" | "outlined";
export type PsButtonColor = "transparent" | "primary" | "secondary" | "danger";

export interface IPsButton {
  children?: string | React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  variant: PsButtonVariant;
  color?: PsButtonColor;
  fullWidth?: boolean;
  fitContentWidth?: boolean;
  disabled?: boolean;
  identifierId?: string;
  isLoading?: boolean;
  ariaLabel?: string;
  startIcon?: JSX.Element;
  endIcon?: JSX.Element;
  type?: "button" | "submit" | "reset";
  sx?: SxProps<Theme>;
  className?: string;
}

export interface IChipInfo {
  label: string | JSX.Element;
  variant: "filled" | "outlined";
  color: "primary" | "secondary" | "error" | "success" | "info" | "warning";
  useCase: "specialTag" | "category" | "cardTop";
}

export interface IIconTextProperty {
  icon: React.ReactNode;
  text: string;
  textStyle?: SxProps<Theme>;
}

export interface IImagePreview<T> {
  imageSrc: string;
  title: string;
  index: number;
  files: T;
  collectionName: string;
  fieldName?: string;
  showFavIcon?: boolean;
}

export interface IOwnerSection {
  owner: RecipeAuthor;
  documentId: string;
  imageURL: ImageURL[];
  title: string;
}

export interface IImageCarousel {
  images: ImageURL[];
}

export interface IErrorFallback {
  errorMessage?: string;
  title?: string;
}

export interface IDialogBox {
  title: string;
  children: string | JSX.Element;
  confirmLabel: string;
  cancelLabel: string;
  confirmAction?: () => void;
  open?: boolean;
  onClose?: () => void;
}

export interface IIdeaItem {
  ideaItem: IDBRecipeIdea;
}

export interface IIdeasList {
  ideas: IDBRecipeIdea[];
}

export interface IFileUploadField {
  fileCollectionName: string;
  formFieldName: string;
  allowMultiple?: boolean;
  onUploadingChange?: (isUploading: boolean) => void;
}

export interface IPageTitle {
  children: string;
  size?: "small" | "medium" | "large";
}

export interface IListItemForm {
  onAddItem: (item: string) => void;
}

export interface IListItem {
  item: string;
  isLast?: boolean;
  startIcon?: React.ReactNode;
  canDelete?: boolean;
  onDelete: (id: string) => void;
}

export interface IShareListForm {
  onShareList: (email: string) => Promise<void> | void;
}

export interface IItemsList {
  items: IToDoListItem[];
  onAddItem: (item: string) => void;
  onDeleteItem: (id: string) => void;
  onShareList: (email: string) => Promise<void> | void;
  startIcon?: React.ReactNode;
}

export interface RecipeFiltersState {
  category: string;
  authorId: string;
  specialTags: string[];
}

export interface IRecipeFilters {
  value: RecipeFiltersState;
  categories: string[];
  authors: { id: string; name: string }[];
  specialTags: string[];
  onApply: (filters: RecipeFiltersState) => void;
}
