import { FC } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../dialog";
import { cn } from "cn";

interface EasyDialogProps {
  title?: string;
  description?: string;
  children?: React.ReactNode;
  open: boolean;
  setOpen: (open: boolean) => void;
  className?: string;
}

const EasyDialog: FC<EasyDialogProps> = ({
  title,
  description,
  children,
  open,
  setOpen,
  className,
}) => {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className={cn("sm:max-w-4xl", className)}>
        <DialogHeader className="pr-8">
          {title && <DialogTitle className={"text-2xl"}>{title}</DialogTitle>}
          {description && (
            <DialogDescription className={"text-black"}>
              {description}
            </DialogDescription>
          )}
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
};

export default EasyDialog;
