import { cn } from "cn";
import { Input } from "../input";
import { Label } from "../label";

const LabeledInput = ({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) => {
  return (
    <div className="flex flex-col w-full gap-1">
      <Label htmlFor={props.id}>{label}</Label>
      <Input
        {...props}
        className={cn(
          "border border-gray-300 rounded-md px-2 py-1",
          props.className,
        )}
      />
    </div>
  );
};

export default LabeledInput;
