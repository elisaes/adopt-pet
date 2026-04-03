import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import type { SyntheticEvent } from "react";

interface AlertProps {
  open: boolean;
  autoHideDuration: number;
  onClose: () => void;
  message: string;
  severity: "success" | "error" | "warning" | "info";
}

export const CustomAlert = ({
  open,
  autoHideDuration,
  onClose,
  message,
  severity = "success",
}: AlertProps) => {
  const handleClose = (_event: SyntheticEvent | Event, reason?: string) => {
    if (reason === "clickaway") return; // don't close if user clicks away
    onClose();
  };

  return (
    <>
      <Snackbar
        open={open}
        autoHideDuration={autoHideDuration}
        onClose={onClose}
      >
        <Alert severity={severity} onClose={handleClose}>
          {message}
        </Alert>
      </Snackbar>
    </>
  );
};
