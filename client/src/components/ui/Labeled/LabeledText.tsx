import { FC } from "react";
import { Label } from "../label";
import { cn } from "cn";

interface Props {
  label: string;
  text: string;
  className?: string;
}

const LabeledText: FC<Props> = ({ label, text, className }) => {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <Label className="text-muted-foreground">{label}</Label>
      <span>{text}</span>
    </div>
  );
};

export default LabeledText;
