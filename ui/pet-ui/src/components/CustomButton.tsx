import { Button } from "@mui/material";

type CustomButtonProps = {
  label: string;
  onClick: () => void;
};

export const CustomButton = ({ label, onClick }: CustomButtonProps) => {
  return (
    <Button
      onClick={onClick}
      sx={{
        background: "linear-gradient(135deg, #F620EE, #5F2E8A)",
        color: "white",
        borderRadius: 3,
        px: 3,
        py: 1,
        fontWeight: "bold",
        textTransform: "none",
        "&:hover": {
          background: "linear-gradient(135deg, #5F2E8A, #3FCACF)",
          boxShadow: "0 4px 15px rgba(246, 32, 238, 0.4)",
        },
      }}
    >
      {label}
    </Button>
  );
};
