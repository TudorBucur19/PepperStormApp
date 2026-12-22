import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useNavigate } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import PsButton from "src/components/common/PsButton";
import {
  DeleteOutlinedIcon,
  EditNoteIcon,
  ShareIcon,
} from "src/components/icons";
import {
  RECIPES_PHOTOS_COLLECTION_NAME,
  QUERY_KEYS,
} from "src/constants/appConfigValues";
import useRecipesDatabase from "src/hooks/useRecipesDatabase";
import { IOwnerSection } from "src/types/components";
import { useAuthContext } from "src/hooks/AuthContext";
import { useStore } from "src/store/rootStore";
import DialogBox from "src/components/common/DialogBox";
import { URLS } from "src/constants/urls";
import useUploadFiles from "src/hooks/useUploadFiles";

import { ownerSectionStyles as styles } from "src/components/styles/recipeDetails.styles";

const OwnerSection = ({
  owner,
  documentId,
  imageURL,
  title,
}: IOwnerSection) => {
  const { removeRecipe } = useRecipesDatabase();
  const { deleteFileHandler } = useUploadFiles(RECIPES_PHOTOS_COLLECTION_NAME);
  const { checkOwnership } = useAuthContext();
  const setModalOpen = useStore((state) => state.setModalOpen);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const editRecipeHandler = () => {
    navigate(URLS.EDIT_RECIPE(documentId));
  };
  const shareRecipeHandler = async () => {
    const recipeUrl = window.location.href;
    let sharePromise: Promise<void> | undefined;
    let shareError: unknown;

    if (typeof navigator.share === "function") {
      try {
        sharePromise = navigator.share({ title, url: recipeUrl });
      } catch (error) {
        shareError = error;
      }
    }

    const copyPromise = navigator.clipboard
      ? navigator.clipboard.writeText(recipeUrl).then(
          () => true,
          (error: unknown) => {
            console.error("Error copying recipe URL:", error);
            return false;
          },
        )
      : Promise.resolve(false);

    if (!sharePromise) {
      const copied = await copyPromise;
      if (shareError) {
        console.error("Error sharing recipe:", shareError);
        toast.error(
          copied
            ? "Nu s-a putut deschide distribuirea nativă. Linkul a fost copiat."
            : "Nu s-a putut deschide distribuirea nativă sau copia linkul.",
        );
      } else {
        toast.error(
          copied
            ? "Distribuirea nativă nu este disponibilă. Linkul a fost copiat."
            : "Distribuirea nativă și copierea linkului nu sunt disponibile.",
        );
      }
      return;
    }

    try {
      await sharePromise;
      const copied = await copyPromise;
      toast.info(
        copied
          ? "Linkul rețetei a fost copiat."
          : "Meniul de distribuire s-a deschis, dar linkul nu a putut fi copiat.",
      );
    } catch (error) {
      const wasCancelled =
        error instanceof Error && error.name === "AbortError";
      if (!wasCancelled) {
        console.error("Error sharing recipe:", error);
      }
      const copied = await copyPromise;
      toast.error(
        copied
          ? wasCancelled
            ? "Distribuirea a fost anulată. Linkul a fost copiat."
            : "Nu s-a putut deschide distribuirea nativă. Linkul a fost copiat."
          : wasCancelled
            ? "Distribuirea a fost anulată, iar linkul nu a putut fi copiat."
            : "Nu s-a putut deschide distribuirea nativă sau copia linkul.",
      );
    }
  };
  const deleteRecipeHandler = async () => {
    try {
      await removeRecipe(documentId);
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.ALL_RECIPES_QUERY_KEY,
      });
      if (imageURL && imageURL.length > 0) {
        imageURL.forEach((image) => {
          deleteFileHandler(image.name);
        });
      }
      setModalOpen(false);
      navigate(URLS.HOME);
    } catch (error) {
      console.error("Error deleting recipe:", error);
      toast.error(
        "A apărut o eroare la ștergerea rețetei. Te rugăm să încerci din nou.",
      );
    }
  };
  const haveFullAccess = checkOwnership(owner.userID);

  return (
    <Box sx={styles.actionsContainer}>
      <Typography sx={styles.ownerLabel}>
        {`By ${owner.displayName}`}
      </Typography>
      {haveFullAccess && (
        <>
          <PsButton
            variant="outlined"
            color="transparent"
            ariaLabel="Modifică rețeta"
            onClick={editRecipeHandler}
          >
            <EditNoteIcon />
          </PsButton>
          <PsButton
            variant="contained"
            color="danger"
            ariaLabel="Șterge rețeta"
            onClick={() => setModalOpen(true)}
          >
            <DeleteOutlinedIcon />
          </PsButton>
        </>
      )}
      <Box display="flex" flexDirection="column" alignItems="center">
        <PsButton
          variant="outlined"
          color="transparent"
          ariaLabel="Distribuie rețeta"
          onClick={shareRecipeHandler}
        >
          <ShareIcon />
        </PsButton>
      </Box>
      <DialogBox
        title="Confirmare ștergere"
        confirmLabel="Șterge"
        cancelLabel="Anulează"
        confirmAction={deleteRecipeHandler}
      >
        Ești sigur că vrei să ștergi această rețetă?
      </DialogBox>
    </Box>
  );
};

export default OwnerSection;
